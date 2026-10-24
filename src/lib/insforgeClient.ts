import { createClient } from '@insforge/sdk';

const rawBaseUrl = import.meta.env.VITE_INSFORGE_URL;
const baseUrl = typeof rawBaseUrl === 'string' ? rawBaseUrl.trim().replace(/\/+$/, '') : undefined;
const rawAnonKey = import.meta.env.VITE_INSFORGE_ANON_KEY;
const anonKey = typeof rawAnonKey === 'string' ? rawAnonKey.trim() : undefined;

export const isInsForgeConfigured = Boolean(baseUrl && anonKey);

export const insforge = isInsForgeConfigured
  ? createClient({
      baseUrl: baseUrl!,
      anonKey: anonKey!,
    })
  : null;
