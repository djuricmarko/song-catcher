import { useEffect, useState } from 'react';

import type { UpdateStatus } from '@song-catcher/shared';

import { desktopApp } from '../lib/desktop';

export function useUpdateStatus(): UpdateStatus {
  const [status, setStatus] = useState<UpdateStatus>({ state: 'idle' });
  useEffect(() => desktopApp()?.updates?.onStatus(setStatus), []);
  return status;
}
