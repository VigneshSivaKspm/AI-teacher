import { useEffect, useState } from 'react';
import { aiService } from '../services/aiService';
import { useOnlineStatus } from './useOnlineStatus';

/** True when the device is online and the server has an AI key configured. */
export function useCloudAI() {
  const online = useOnlineStatus();
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    if (online) {
      aiService.checkCloud().then((ok) => active && setAvailable(ok));
    }
    return () => {
      active = false;
    };
  }, [online]);

  return Boolean(online) && available;
}
