import { PanelLink, type SdkServer } from '@pterodactyl/sdk';

export default function ConsoleAddons({ data: server }: { data: SdkServer }) {
    const id = server.attributes.identifier;
    return (
        <section className="atyro-console-addons" aria-labelledby="atyro-console-addons-title">
            <div>
                <span className="atyro-console-addons__eyebrow">ATYRO ADD-ONS</span>
                <h2 id="atyro-console-addons-title">Add something new to this server</h2>
                <p>Browse Paper plugins or import a trusted FiveM resource. The installer follows this server’s file permissions.</p>
            </div>
            <PanelLink destination={{ extension: 'atyro-installer', screen: 'game-installer', params: { id } }}>
                Open installer <span aria-hidden="true">→</span>
            </PanelLink>
        </section>
    );
}
