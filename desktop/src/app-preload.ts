import type { UpdateBridge, UpdateStatus } from '@song-catcher/shared';
import { contextBridge, ipcRenderer, type IpcRendererEvent } from 'electron';

import type { AppBridge } from './bridge.js';
import { settingsIpc } from './settings-ipc.js';

const openSettingsListeners = new Set<() => void>();
let openSettingsPending = false;

// The main process can ask for the settings before the page has subscribed, so the request waits for it.
ipcRenderer.on('app:open-settings', () => {
  openSettingsPending = openSettingsListeners.size === 0;
  openSettingsListeners.forEach((listener) => {
    listener();
  });
});

const updates: UpdateBridge = {
  onStatus: (listener) => {
    const forward = (_event: IpcRendererEvent, status: UpdateStatus) => {
      listener(status);
    };
    ipcRenderer.on('app:update-status', forward);
    void ipcRenderer.invoke('app:update-status').then((status: UpdateStatus | undefined) => {
      if (status) {
        listener(status);
      }
    });
    return () => {
      ipcRenderer.off('app:update-status', forward);
    };
  },
  install: () => {
    ipcRenderer.send('app:install-update');
  },
};

const bridge: AppBridge = {
  platform: process.platform,
  settings: settingsIpc,
  onOpenSettings: (listener) => {
    openSettingsListeners.add(listener);
    if (openSettingsPending) {
      openSettingsPending = false;
      listener();
    }
    return () => {
      openSettingsListeners.delete(listener);
    };
  },
  ...(process.platform === 'win32' ? { updates } : {}),
  ...(process.platform === 'darwin'
    ? {}
    : {
        showMenu: (x: number, y: number) => {
          ipcRenderer.send('app:show-menu', x, y);
        },
      }),
};

contextBridge.exposeInMainWorld('songCatcherApp', bridge);
