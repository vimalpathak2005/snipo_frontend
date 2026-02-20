// src/lib/config.ts
export const config = {
  api: {
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    timeout: 30000,
  },
  app: {
    name: import.meta.env.VITE_APP_NAME || 'SnipLink',
    version: '1.0.0',
    baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:5173',
    enableRealtime: import.meta.env.VITE_ENABLE_REALTIME === 'true',
  },
  services: {
    docservice: {
      url: import.meta.env.VITE_DOCSERVICE_API_URL,
      apiKey: import.meta.env.VITE_DOCSERVICE_API_KEY,
    },
  },
} as const;

// Type for environment variables
export type Config = typeof config;

// Helper to check if all required env vars are set
export function validateConfig(): boolean {
  const required = ['VITE_API_URL'];
  const missing = required.filter(key => !import.meta.env[key]);
  
  if (missing.length > 0) {
    console.error('Missing required environment variables:', missing);
    return false;
  }
  
  console.log('Configuration loaded:', {
    api: config.api.baseURL,
    app: config.app.name,
    services: config.services.docservice.url ? 'DocService configured' : 'DocService not configured',
  });
  
  return true;
}