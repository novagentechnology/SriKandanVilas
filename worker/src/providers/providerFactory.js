import { MockSmsProvider } from './mockSmsProvider.js';
import { NotifySmsProvider } from './notifySmsProvider.js';

export function createSmsProvider(env = {}) {
  const isLive = env.SMS_LIVE_ENABLED === 'true' && env.DATA_MODE === 'production' && env.SMS_PROVIDER === 'notify';
  if (isLive) {
    return new NotifySmsProvider(env);
  }
  return new MockSmsProvider(env);
}
