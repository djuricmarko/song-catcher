import type { UpdateStatus } from '@song-catcher/shared';
import { autoUpdater } from 'electron-updater';

export function watchForUpdates(publish: (status: UpdateStatus) => void): void {
  let version: string | undefined;
  let ready = false;

  autoUpdater.on('update-available', (info) => {
    version = info.version;
    publish({ state: 'downloading', version, percent: 0 });
  });
  autoUpdater.on('download-progress', (progress) => {
    if (version && !ready) {
      publish({ state: 'downloading', version, percent: Math.round(progress.percent) });
    }
  });
  autoUpdater.on('update-downloaded', (info) => {
    ready = true;
    clearInterval(timer);
    publish({ state: 'ready', version: info.version });
  });
  autoUpdater.on('error', () => {
    if (!ready) {
      version = undefined;
      publish({ state: 'idle' });
    }
  });

  const check = () => {
    autoUpdater.checkForUpdates().catch(() => undefined);
  };
  const timer = setInterval(check, 4 * 60 * 60 * 1000);
  check();
}

export function installUpdate(): void {
  autoUpdater.quitAndInstall(true, true);
}
