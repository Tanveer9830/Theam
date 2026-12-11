<?php

declare(strict_types=1);

if ($argc < 2) {
    fwrite(STDERR, "Usage: php patch-views.php <blade-file> [<blade-file> ...]\n");
    exit(2);
}

$marker = '<!-- ATYRO CLOUD legacy theme stylesheet; managed by Tanveer installer -->';
$snippet = "        {$marker}\n" .
    "        <link rel=\"stylesheet\" href=\"{{ asset('atyro/legacy-v1.css') }}?v=1.1.2\">\n";

foreach (array_slice($argv, 1) as $file) {
    if (!is_file($file) || !is_readable($file) || !is_writable($file)) {
        fwrite(STDERR, "Cannot read/write Blade template: {$file}\n");
        exit(1);
    }

    $contents = file_get_contents($file);
    if ($contents === false) {
        fwrite(STDERR, "Unable to read Blade template: {$file}\n");
        exit(1);
    }

    if (strpos($contents, $marker) !== false) {
        echo "Already themed: {$file}\n";
        continue;
    }

    $position = stripos($contents, '</head>');
    if ($position === false) {
        fwrite(STDERR, "Could not find </head> in {$file}; refusing to patch it.\n");
        exit(1);
    }

    $updated = substr($contents, 0, $position) . $snippet . substr($contents, $position);
    $temporary = $file . '.atyro-tmp';
    if (file_put_contents($temporary, $updated, LOCK_EX) === false) {
        fwrite(STDERR, "Unable to write temporary template: {$temporary}\n");
        exit(1);
    }

    $permissions = fileperms($file);
    if ($permissions !== false) {
        chmod($temporary, $permissions & 0777);
    }

    if (!rename($temporary, $file)) {
        @unlink($temporary);
        fwrite(STDERR, "Unable to replace Blade template: {$file}\n");
        exit(1);
    }

    echo "Patched: {$file}\n";
}
