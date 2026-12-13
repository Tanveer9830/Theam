<?php

namespace Atyro\Installer\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Pterodactyl\Models\Server;

final class CatalogController
{
    private const USER_AGENT = 'Tanveer9830/atyro-installer/1.0.0 (https://github.com/Tanveer9830/Theam)';

    public function search(Request $request, Server $server): JsonResponse
    {
        $this->authorizeInstall($request, $server);
        $query = $request->validate([
            'query' => ['required', 'string', 'min:2', 'max:80'],
        ])['query'];

        $response = Http::acceptJson()
            ->withUserAgent(self::USER_AGENT)
            ->timeout(12)
            ->get('https://api.modrinth.com/v2/search', [
                'query' => $query,
                'limit' => 12,
                'index' => 'downloads',
                'facets' => json_encode([['project_type:mod']], JSON_THROW_ON_ERROR),
            ]);

        if (!$response->successful()) {
            return new JsonResponse(['message' => 'Modrinth could not return search results right now. Try again shortly.'], 502);
        }

        $projects = collect($response->json('hits', []))
            ->filter(static fn (mixed $project): bool => is_array($project) && ($project['project_type'] ?? null) === 'mod')
            ->map(static fn (array $project): array => [
                'id' => (string) ($project['project_id'] ?? ''),
                'slug' => (string) ($project['slug'] ?? ''),
                'title' => (string) ($project['title'] ?? ''),
                'description' => (string) ($project['description'] ?? ''),
                'icon' => is_string($project['icon_url'] ?? null) ? $project['icon_url'] : null,
                'downloads' => max(0, (int) ($project['downloads'] ?? 0)),
                'categories' => array_values(array_filter(is_array($project['categories'] ?? null) ? $project['categories'] : [], 'is_string')),
                'source' => 'https://modrinth.com/plugin/'.rawurlencode((string) ($project['slug'] ?? '')),
            ])
            ->filter(static fn (array $project): bool => $project['id'] !== '' && $project['slug'] !== '' && $project['title'] !== '')
            ->values();

        return new JsonResponse(['projects' => $projects]);
    }

    public function versions(Request $request, Server $server, string $project): JsonResponse
    {
        $this->authorizeInstall($request, $server);
        $validated = $request->validate([
            'loader' => ['required', 'string', 'in:paper,purpur,spigot'],
            'game_version' => ['required', 'string', 'regex:/^\d{1,2}\.\d{1,2}(?:\.\d{1,3})?$/'],
        ]);

        $response = Http::acceptJson()
            ->withUserAgent(self::USER_AGENT)
            ->timeout(12)
            ->get('https://api.modrinth.com/v2/project/'.$project.'/version', [
                'loaders' => json_encode([$validated['loader']], JSON_THROW_ON_ERROR),
                'game_versions' => json_encode([$validated['game_version']], JSON_THROW_ON_ERROR),
            ]);

        if (!$response->successful()) {
            return new JsonResponse(['message' => 'Modrinth could not return compatible versions right now. Try again shortly.'], 502);
        }

        $versions = collect($response->json())
            ->filter(static fn (mixed $version): bool => is_array($version))
            ->map(static function (array $version): ?array {
                $files = collect($version['files'] ?? [])
                    ->filter(static fn (mixed $file): bool => is_array($file)
                        && is_string($file['filename'] ?? null)
                        && preg_match('/^[A-Za-z0-9][A-Za-z0-9._+-]{0,119}\.jar$/i', $file['filename']) === 1
                        && is_string($file['url'] ?? null)
                        && parse_url($file['url'], PHP_URL_SCHEME) === 'https'
                        && parse_url($file['url'], PHP_URL_HOST) === 'cdn.modrinth.com'
                        && is_string($file['hashes']['sha512'] ?? null)
                        && preg_match('/^[a-f0-9]{128}$/i', $file['hashes']['sha512']) === 1
                        && (int) ($file['size'] ?? 0) > 0
                        && (int) ($file['size'] ?? 0) <= 64 * 1024 * 1024)
                    ->map(static fn (array $file): array => [
                        'filename' => $file['filename'],
                        'url' => $file['url'],
                        'sha512' => strtolower($file['hashes']['sha512']),
                        'size' => (int) $file['size'],
                        'primary' => (bool) ($file['primary'] ?? false),
                    ])
                    ->values();

                if ($files->isEmpty()) {
                    return null;
                }

                return [
                    'id' => (string) ($version['id'] ?? ''),
                    'name' => (string) ($version['name'] ?? ''),
                    'number' => (string) ($version['version_number'] ?? ''),
                    'published' => (string) ($version['date_published'] ?? ''),
                    'dependencies' => array_values(array_filter($version['dependencies'] ?? [], static fn (mixed $dependency): bool => is_array($dependency))),
                    'files' => $files,
                ];
            })
            ->filter(static fn (?array $version): bool => $version !== null && $version['id'] !== '' && $version['number'] !== '')
            ->take(20)
            ->values();

        return new JsonResponse(['versions' => $versions]);
    }

    private function authorizeInstall(Request $request, Server $server): void
    {
        abort_unless($request->user()?->can('file.create', $server), 403, 'You need permission to add files to this server.');
    }
}
