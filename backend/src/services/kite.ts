import { KiteConnect } from 'kiteconnect';

let kiteInstance: KiteConnect | null = null;

export function getKiteClient(): KiteConnect {
  if (!kiteInstance) {
    kiteInstance = new KiteConnect({ api_key: process.env.KITE_API_KEY! });
  }
  return kiteInstance;
}

export function setAccessToken(token: string): void {
  const kite = getKiteClient();
  kite.setAccessToken(token);
}
