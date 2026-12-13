import { useCurrentServerRequired, useServerPermission, http, httpErrorToHuman } from '@pterodactyl/sdk';
import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import installerIcon from '../../../icon.png?url';
import { ensureDirectory, hasDirectory, hasFile, listDirectory, uploadToPanel } from '../lib/panel-files';
import { inspectFiveMZip, type ZipInspection } from '../lib/inspect-fivem-zip';
import './GameInstaller.css';

type Game = 'minecraft' | 'fivem';
type Project = {
    id: string;
    slug: string;
    title: string;
    description: string;
    icon: string | null;
    downloads: number;
    categories: string[];
    source: string | null;
};
type PluginFile = { filename: string; url: string; sha512: string; size: number; primary: boolean };
type PluginVersion = {
    id: string;
    name: string;
    number: string;
    published: string;
    dependencies: Array<{ project_id?: string; version_id?: string; dependency_type?: string }>;
    files: PluginFile[];
};

const starterPlugins = [
    { slug: 'luckperms', name: 'LuckPerms', description: 'Permissions and groups for growing communities.' },
    { slug: 'essentialsx', name: 'EssentialsX', description: 'A familiar set of everyday server commands.' },
    { slug: 'viaversion', name: 'ViaVersion', description: 'Let newer clients join compatible older servers.' },
];

const extensionApi = (uuid: string, endpoint: string) =>
    `/api/client/servers/${encodeURIComponent(uuid)}/extensions/atyro-installer/${endpoint}`;
const humanError = (error: unknown) => {
    try {
        return httpErrorToHuman(error);
    } catch {
        return error instanceof Error ? error.message : 'The request could not be completed.';
    }
};
const formatBytes = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export default function GameInstaller() {
    const server = useCurrentServerRequired();
    const uuid = server.attributes.uuid;
    const canRead = useServerPermission('file.read');
    const canCreate = useServerPermission('file.create');
    const canArchive = useServerPermission('file.archive');
    const [game, setGame] = useState<Game>('minecraft');
    const [query, setQuery] = useState('');
    const [loader, setLoader] = useState('paper');
    const [gameVersion, setGameVersion] = useState('1.21.4');
    const [projects, setProjects] = useState<Project[]>([]);
    const [selected, setSelected] = useState<Project | null>(null);
    const [versions, setVersions] = useState<PluginVersion[]>([]);
    const [selectedVersion, setSelectedVersion] = useState<PluginVersion | null>(null);
    const [busy, setBusy] = useState(false);
    const [notice, setNotice] = useState<{ kind: 'error' | 'success' | 'info'; text: string } | null>(null);
    const [zip, setZip] = useState<File | null>(null);
    const [zipInfo, setZipInfo] = useState<ZipInspection | null>(null);

    const allowedToRead = canRead && canCreate;
    const chosenFile = useMemo(() => selectedVersion?.files.find((file) => file.primary) ?? selectedVersion?.files[0] ?? null, [selectedVersion]);

    async function searchPlugins(searchText: string) {
        const value = searchText.trim();
        if (value.length < 2) {
            setNotice({ kind: 'info', text: 'Enter at least two characters to search the Modrinth Paper plugin catalog.' });
            return;
        }
        setBusy(true);
        setNotice(null);
        setSelected(null);
        setVersions([]);
        setSelectedVersion(null);
        try {
            const response = await http.get<{ projects: Project[] }>(extensionApi(uuid, 'plugins'), { params: { query: value } });
            setProjects(response.data.projects ?? []);
            if (!response.data.projects?.length) setNotice({ kind: 'info', text: 'No Paper plugin projects matched that search.' });
        } catch (error) {
            setNotice({ kind: 'error', text: humanError(error) });
        } finally {
            setBusy(false);
        }
    }

    async function loadStarter(slug: string, name: string) {
        setQuery(name);
        setBusy(true);
        setNotice(null);
        setSelected(null);
        setVersions([]);
        setSelectedVersion(null);
        try {
            const response = await http.get<{ projects: Project[] }>(extensionApi(uuid, 'plugins'), { params: { query: name } });
            const results = response.data.projects ?? [];
            setProjects(results);
            const match = results.find((project) => project.slug.toLowerCase() === slug);
            if (match) await chooseProject(match);
            else if (!results.length) setNotice({ kind: 'info', text: `${name} was not found in the current Paper catalog.` });
            else setNotice({ kind: 'info', text: `Review the matching catalog results for ${name}.` });
        } catch (error) {
            setNotice({ kind: 'error', text: humanError(error) });
        } finally {
            setBusy(false);
        }
    }

    async function chooseProject(project: Project) {
        setSelected(project);
        setSelectedVersion(null);
        setVersions([]);
        setBusy(true);
        setNotice(null);
        try {
            const response = await http.get<{ versions: PluginVersion[] }>(
                extensionApi(uuid, `plugins/${encodeURIComponent(project.id)}/versions`),
                { params: { loader, game_version: gameVersion } },
            );
            setVersions(response.data.versions ?? []);
            if (!response.data.versions?.length) setNotice({ kind: 'info', text: 'No compatible version was published for this loader and Minecraft version.' });
        } catch (error) {
            setNotice({ kind: 'error', text: humanError(error) });
        } finally {
            setBusy(false);
        }
    }

    async function installPlugin() {
        if (!selected || !selectedVersion || !chosenFile) return;
        if (!allowedToRead) {
            setNotice({ kind: 'error', text: 'This server account needs both file read and file create permission.' });
            return;
        }
        if (!window.confirm(`Install ${selected.title} ${selectedVersion.number} as ${chosenFile.filename} into this server’s /plugins folder? The server may need a restart.`)) return;

        setBusy(true);
        setNotice({ kind: 'info', text: 'Checking the server folder and downloading the selected release…' });
        try {
            const base = await listDirectory(uuid, '/');
            if (!hasDirectory(base, 'plugins')) await ensureDirectory(uuid, '/', 'plugins');
            const current = await listDirectory(uuid, '/plugins');
            if (current.some((entry) => entry.attributes?.name?.toLowerCase() === chosenFile.filename.toLowerCase())) {
                throw new Error(`${chosenFile.filename} already exists in /plugins. Remove or rename it in Files before installing; ATYRO will not overwrite it.`);
            }

            const downloadUrl = new URL(chosenFile.url);
            if (downloadUrl.protocol !== 'https:' || downloadUrl.hostname !== 'cdn.modrinth.com') throw new Error('This release did not use the expected Modrinth download host.');
            const download = await fetch(downloadUrl.toString(), { mode: 'cors', credentials: 'omit' });
            if (!download.ok) throw new Error(`Modrinth download failed (${download.status}).`);
            const bytes = await download.arrayBuffer();
            if (bytes.byteLength !== chosenFile.size || bytes.byteLength > 64 * 1024 * 1024) throw new Error('The download size did not match the catalog entry.');
            const digest = await crypto.subtle.digest('SHA-512', bytes);
            const actualHash = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
            if (actualHash !== chosenFile.sha512.toLowerCase()) throw new Error('The SHA-512 check failed. The file was not uploaded.');

            const plugin = new File([bytes], chosenFile.filename, { type: 'application/java-archive' });
            await uploadToPanel(uuid, '/plugins', plugin);
            const after = await listDirectory(uuid, '/plugins');
            if (!hasFile(after, chosenFile.filename)) throw new Error('The upload was sent, but the Panel could not verify the plugin in /plugins. Check the Files page before retrying.');
            setNotice({ kind: 'success', text: `${chosenFile.filename} is in /plugins. Review the project’s notes and restart the server when ready. Dependencies are not installed automatically.` });
        } catch (error) {
            setNotice({ kind: 'error', text: humanError(error) });
        } finally {
            setBusy(false);
        }
    }

    async function selectZip(event: ChangeEvent<HTMLInputElement>) {
        const file = event.currentTarget.files?.[0] ?? null;
        setZip(file);
        setZipInfo(null);
        setNotice(null);
        if (!file) return;
        try {
            setZipInfo(await inspectFiveMZip(file));
        } catch (error) {
            setZip(null);
            event.currentTarget.value = '';
            setNotice({ kind: 'error', text: error instanceof Error ? error.message : 'The ZIP could not be inspected.' });
        }
    }

    async function importFiveM() {
        if (!zip || !zipInfo) return;
        if (!allowedToRead || !canArchive) {
            setNotice({ kind: 'error', text: 'This server account needs file read, file create, and file archive permission.' });
            return;
        }
        const target = '/resources/[atyro]';
        const manifestPath = `${target}/${zipInfo.resourceName}/${zipInfo.manifest}`;
        const ensureLine = `ensure ${zipInfo.resourceName}`;
        if (!window.confirm(`Import ${zipInfo.resourceName} from this ZIP into ${target}? The archive will remain for review, and server.cfg will not be changed. Add “${ensureLine}” only after you inspect the resource.`)) return;

        setBusy(true);
        setNotice({ kind: 'info', text: 'Checking the resource folder and preparing the server upload…' });
        try {
            const rootEntries = await listDirectory(uuid, '/');
            if (!hasDirectory(rootEntries, 'resources')) await ensureDirectory(uuid, '/', 'resources');
            const resourceRoots = await listDirectory(uuid, '/resources');
            if (!hasDirectory(resourceRoots, '[atyro]')) await ensureDirectory(uuid, '/resources', '[atyro]');
            const targetEntries = await listDirectory(uuid, target);
            if (targetEntries.some((entry) => entry.attributes?.name === zipInfo.resourceName)) {
                throw new Error(`A file or folder named ${zipInfo.resourceName} already exists in ${target}. Rename or remove it in Files before importing.`);
            }

            const archiveName = `atyro-${zipInfo.resourceName}-${Date.now()}.zip`;
            await uploadToPanel(uuid, target, new File([zip], archiveName, { type: 'application/zip' }));
            await http.post(`/api/client/servers/${encodeURIComponent(uuid)}/files/decompress`, { root: target, file: archiveName });

            const after = await listDirectory(uuid, target);
            if (!hasDirectory(after, zipInfo.resourceName)) {
                throw new Error(`The archive was uploaded but ${zipInfo.resourceName} was not visible after extraction. Check ${target} in Files before retrying.`);
            }
            setNotice({ kind: 'success', text: `Resource imported. Review ${manifestPath} in Files. If it is trusted and compatible, add “${ensureLine}” to server.cfg yourself, then restart. The uploaded ZIP remains in ${target}.` });
        } catch (error) {
            setNotice({ kind: 'error', text: humanError(error) });
        } finally {
            setBusy(false);
        }
    }

    function onSearchSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        void searchPlugins(query);
    }

    const selectedVersionDependencyNote = selectedVersion?.dependencies.length
        ? 'This release lists dependencies. ATYRO will not install them automatically; review the upstream instructions first.'
        : 'Review the upstream project notes and confirm compatibility before a restart.';

    return (
        <div className="atyro-installer">
            <header className="atyro-installer__heading">
                <div className="atyro-installer__title-row">
                    <img className="atyro-installer__brand-icon" src={installerIcon} alt="" />
                    <div>
                        <p className="atyro-installer__eyebrow">ATYRO CLOUD <span aria-hidden="true">/</span> SERVER TOOLS</p>
                        <h1>Game add-ons</h1>
                        <p className="atyro-installer__intro">A considered way to add Paper plugins and trusted FiveM resources.</p>
                    </div>
                </div>
                <div className="atyro-installer__server"><span aria-hidden="true">●</span>{server.attributes.name}</div>
            </header>

            <div className="atyro-installer__notice">
                <strong>Review before you restart.</strong> Installing a plugin or resource adds code to this server. Check its publisher, license, and compatibility first. ATYRO does not change startup commands or server.cfg.
            </div>

            <div className="atyro-installer__tabs" role="tablist" aria-label="Game add-on type">
                <button type="button" role="tab" aria-selected={game === 'minecraft'} className={game === 'minecraft' ? 'is-active' : ''} onClick={() => { setGame('minecraft'); setNotice(null); }}>Minecraft plugins</button>
                <button type="button" role="tab" aria-selected={game === 'fivem'} className={game === 'fivem' ? 'is-active' : ''} onClick={() => { setGame('fivem'); setNotice(null); }}>FiveM resources</button>
            </div>

            {notice && <div className={`atyro-installer__message is-${notice.kind}`} role="status">{notice.text}</div>}

            {game === 'minecraft' ? (
                <section className="atyro-installer__body" aria-label="Minecraft plugin installer">
                    <div className="atyro-installer__section-heading">
                        <div><span className="atyro-installer__eyebrow">MODRINTH CATALOG</span><h2>Find a Paper plugin</h2></div>
                        <a href="https://modrinth.com" target="_blank" rel="noreferrer">Browse Modrinth ↗</a>
                    </div>
                    <p className="atyro-installer__muted">We verify the selected JAR against Modrinth’s published SHA-512 before it reaches the server.</p>

                    <div className="atyro-installer__starters">
                        <span>Good first picks</span>
                        {starterPlugins.map((item) => (
                            <button type="button" key={item.slug} onClick={() => void loadStarter(item.slug, item.name)} disabled={busy} title={item.description}>{item.name}<span aria-hidden="true">↗</span></button>
                        ))}
                    </div>

                    <form className="atyro-installer__search" onSubmit={onSearchSubmit}>
                        <label htmlFor="atyro-plugin-search">Search Paper plugins</label>
                        <div><input id="atyro-plugin-search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Try LuckPerms or a plugin name" maxLength={80} /><button type="submit" disabled={busy || !allowedToRead || !canCreate}>{busy ? 'Loading…' : 'Search catalog'}</button></div>
                    </form>

                    <div className="atyro-installer__filters">
                        <label>Server software<select value={loader} onChange={(event) => { setLoader(event.currentTarget.value); setVersions([]); setSelectedVersion(null); }}><option value="paper">Paper</option><option value="purpur">Purpur</option><option value="spigot">Spigot</option></select></label>
                        <label>Minecraft version<input value={gameVersion} onChange={(event) => { setGameVersion(event.currentTarget.value); setVersions([]); setSelectedVersion(null); }} inputMode="decimal" pattern="\d{1,2}\.\d{1,2}(?:\.\d{1,3})?" maxLength={12} /></label>
                        <span className="atyro-installer__path">Install folder <code>/plugins</code></span>
                    </div>

                    {!allowedToRead && <p className="atyro-installer__permission">This account needs file read and file create permission to safely check and install plugins.</p>}
                    <div className="atyro-installer__catalog">
                        {projects.map((project) => <button type="button" className={`atyro-project ${selected?.id === project.id ? 'is-selected' : ''}`} key={project.id} onClick={() => void chooseProject(project)} disabled={busy}>
                            {project.icon ? <img src={project.icon} alt="" loading="lazy" /> : <span className="atyro-project__mark">A</span>}
                            <span className="atyro-project__content"><strong>{project.title}</strong><span>{project.description}</span><small>{new Intl.NumberFormat().format(project.downloads)} downloads · {project.categories.slice(0, 3).join(' · ') || 'Paper plugin'}</small></span>
                            <span className="atyro-project__arrow" aria-hidden="true">→</span>
                        </button>)}
                    </div>

                    {selected && <div className="atyro-installer__versions">
                        <div className="atyro-installer__section-heading"><div><span className="atyro-installer__eyebrow">{selected.title}</span><h2>Compatible releases</h2></div>{selected.source && <a href={selected.source} target="_blank" rel="noreferrer">Project page ↗</a>}</div>
                        {busy && <p className="atyro-installer__muted">Checking catalog versions…</p>}
                        {!busy && !versions.length && <p className="atyro-installer__muted">No matching releases yet. Check the server software and Minecraft version above.</p>}
                        {versions.map((version) => {
                            const file = version.files.find((item) => item.primary) ?? version.files[0];
                            return <article className={`atyro-version ${selectedVersion?.id === version.id ? 'is-selected' : ''}`} key={version.id}>
                                <div><strong>{version.name || version.number}</strong><span>Version {version.number}{file ? ` · ${file.filename} · ${formatBytes(file.size)}` : ''}</span><small>{version.published ? new Date(version.published).toLocaleDateString() : 'Release date not provided'}</small></div>
                                <button type="button" onClick={() => setSelectedVersion(version)} aria-pressed={selectedVersion?.id === version.id}>Choose release</button>
                            </article>;
                        })}
                        {selectedVersion && <div className="atyro-installer__install-review"><div><strong>{selected.title} {selectedVersion.number}</strong><p>{selectedVersionDependencyNote}</p></div><button type="button" className="atyro-installer__primary" onClick={() => void installPlugin()} disabled={busy || !allowedToRead || !chosenFile}>{busy ? 'Working…' : 'Verify and install JAR'}</button></div>}
                    </div>}
                </section>
            ) : (
                <section className="atyro-installer__body" aria-label="FiveM resource importer">
                    <div className="atyro-installer__section-heading"><div><span className="atyro-installer__eyebrow">TRUSTED RESOURCE ZIP</span><h2>Import a FiveM resource</h2></div><span className="atyro-installer__file-size">ZIP · up to 50 MB</span></div>
                    <p className="atyro-installer__muted">Choose a ZIP from the resource creator. Import one resource folder at a time; the archive is inspected before upload.</p>

                    <label className="atyro-dropzone" htmlFor="atyro-fivem-zip">
                        <span className="atyro-dropzone__icon" aria-hidden="true">↑</span>
                        <strong>{zip ? zip.name : 'Choose a resource ZIP'}</strong>
                        <span>{zip ? `${formatBytes(zip.size)} · inspected in your browser` : 'Select the package you downloaded from a creator you trust.'}</span>
                        <input id="atyro-fivem-zip" type="file" accept=".zip,application/zip" onChange={(event) => void selectZip(event)} disabled={busy} />
                    </label>

                    {zipInfo && <div className="atyro-zip-summary"><div><span className="atyro-installer__eyebrow">READY TO IMPORT</span><strong>{zipInfo.resourceName}</strong><span>{zipInfo.manifest} · {zipInfo.files} entries · {formatBytes(zipInfo.expandedBytes)} expanded</span></div><code>/resources/[atyro]/{zipInfo.resourceName}</code></div>}
                    {!allowedToRead && <p className="atyro-installer__permission">This account needs file read and file create permission to import resources.</p>}
                    {allowedToRead && !canArchive && <p className="atyro-installer__permission">This account also needs file archive permission so the Panel can unpack the ZIP.</p>}

                    <div className="atyro-installer__fivem-notes"><h3>Before you import</h3><ul><li>Use the author’s official download and check the license, dependencies, and escrow terms.</li><li>The ZIP must contain one folder with <code>fxmanifest.lua</code> or <code>__resource.lua</code> at its top level.</li><li>Review the resource files before adding <code>ensure {zipInfo?.resourceName ?? 'resource-name'}</code> to <code>server.cfg</code>. ATYRO leaves that change to you.</li><li>The uploaded archive stays in <code>/resources/[atyro]</code> so you can inspect or remove it in Files.</li></ul></div>
                    <button type="button" className="atyro-installer__primary atyro-installer__import" onClick={() => void importFiveM()} disabled={busy || !zipInfo || !allowedToRead || !canArchive}>{busy ? 'Importing…' : 'Inspect and import resource'}</button>
                </section>
            )}

            <footer className="atyro-installer__footer">Installs use the Panel’s signed file upload and permission checks. Minecraft catalog metadata comes from <a href="https://modrinth.com" target="_blank" rel="noreferrer">Modrinth</a>; FiveM ZIP files are supplied by you.</footer>
        </div>
    );
}
