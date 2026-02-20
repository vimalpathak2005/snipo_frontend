// src/lib/api/index.ts
// Re-export all your existing APIs
export * from '../api'; // This exports all from your existing api.ts

// Export the new pages API
export { pagesAPI } from './pages';

// You can also export as a single object
export default {
  // Your existing exports
  authAPI: require('../api').authAPI,
  urlAPI: require('../api').urlAPI,
  analyticsAPI: require('../api').analyticsAPI,
  publicAPI: require('../api').publicAPI,
  adminAPI: require('../api').adminAPI,
  
  // New pages API
  pagesAPI: require('./pages').pagesAPI,
};