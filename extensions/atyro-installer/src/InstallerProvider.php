<?php

namespace Atyro\Installer;

use Pterodactyl\Extensions\ExtensionProvider;

final class InstallerProvider extends ExtensionProvider
{
    public function boot(): void
    {
        $this->registerApiRoutes();
    }
}
