// src/__mocks__/vite-env.ts
export const mockEnv = {
  VITE_API_URL: 'http://localhost:5000'
};

// This mocks import.meta.env
global.import = {
  meta: {
    env: mockEnv
  }
} as any;