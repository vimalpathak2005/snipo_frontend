// test_frontend_api.mjs - ES Module version
import axios from 'axios';

// Configuration - USE YOUR FRONTEND'S ACTUAL CONFIGURATION
const BASE_URL = 'http://localhost:5000';
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTY4YTY5YTdlZWYwZjk1YzJjODU0NTEiLCJpYXQiOjE3Njg1NzUxMTIsImV4cCI6MTc2OTE3OTkxMn0.-jVTcpdgiyaGsDTziGICL5gHrnBr4ziN8zoMGFKkU3E';

// First, let's test what YOUR frontend is actually sending
async function testFrontendConfiguration() {
  console.log('🔍 Testing Frontend API Configuration\n');
  console.log('📊 Using configuration:');
  console.log(`   Base URL: ${BASE_URL}`);
  console.log(`   Token: ${TOKEN.substring(0, 30)}...\n`);

  const tests = [
    // Test 1: Direct backend call (should work)
    {
      name: 'Direct Backend Call',
      method: 'GET',
      url: `${BASE_URL}/api/url/dashboard/stats`,
      headers: { Authorization: `Bearer ${TOKEN}` }
    },
    // Test 2: Your frontend's actual API call pattern
    {
      name: 'Frontend Pattern',
      method: 'GET',
      url: `${BASE_URL}/api/url/user/urls`,
      headers: { Authorization: `Bearer ${TOKEN}` },
      params: { page: 1, limit: 10, sortBy: 'createdAt', sortOrder: 'desc' }
    }
  ];

  for (const test of tests) {
    try {
      console.log(`\n🔍 ${test.name}:`);
      console.log(`   URL: ${test.method} ${test.url}`);
      console.log(`   Headers:`, test.headers);
      if (test.params) console.log(`   Params:`, test.params);

      const response = await axios({
        method: test.method,
        url: test.url,
        headers: test.headers,
        params: test.params
      });

      console.log(`   ✅ SUCCESS (${response.status})`);
      console.log(`   Response has success: ${response.data.success}`);
      
      if (response.data.data) {
        if (response.data.data.urls) {
          console.log(`   Found ${response.data.data.urls.length} URLs`);
          console.log(`   Short codes:`, response.data.data.urls.map(u => u.shortCode));
        }
        if (response.data.data.summary) {
          console.log(`   Summary:`, response.data.data.summary);
        }
      }

    } catch (error) {
      console.log(`   ❌ FAILED: ${error.response?.status || error.code}`);
      console.log(`   Error: ${error.response?.data?.error || error.message}`);
      
      // Debug headers
      if (error.response?.config?.headers) {
        console.log(`   Sent Headers:`, error.response.config.headers);
      }
    }
  }
}

// Test your specific endpoints
async function testAllEndpoints() {
  console.log('\n' + '='.repeat(60));
  console.log('📋 COMPREHENSIVE ENDPOINT TEST');
  console.log('='.repeat(60));

  const endpoints = [
    // Core endpoints your frontend uses
    {
      name: 'Dashboard Stats',
      method: 'GET',
      path: '/api/url/dashboard/stats',
      auth: true
    },
    {
      name: 'User URLs',
      method: 'GET', 
      path: '/api/url/user/urls',
      auth: true,
      params: { page: 1, limit: 10 }
    },
    {
      name: 'URL Analytics',
      method: 'GET',
      path: '/api/url/analytics/2clybv',
      auth: true
    },
    {
      name: 'Create URL',
      method: 'POST',
      path: '/api/url/create',
      auth: true,
      data: { originalUrl: 'https://test.com', title: 'Test' }
    },
    // Check if these match your frontend's actual API calls
    {
      name: 'Public Stats (no auth)',
      method: 'GET',
      path: '/api/url/stats/public/2clybv',
      auth: false
    }
  ];

  for (const endpoint of endpoints) {
    try {
      const config = {
        method: endpoint.method,
        url: BASE_URL + endpoint.path,
        headers: {}
      };

      if (endpoint.auth) {
        config.headers.Authorization = `Bearer ${TOKEN}`;
      }

      if (endpoint.data) {
        config.data = endpoint.data;
        config.headers['Content-Type'] = 'application/json';
      }

      if (endpoint.params) {
        config.params = endpoint.params;
      }

      console.log(`\n🔍 ${endpoint.name}:`);
      console.log(`   ${endpoint.method} ${endpoint.path}`);
      
      const response = await axios(config);
      
      if (response.data.success) {
        console.log(`   ✅ WORKING`);
        console.log(`   Status: ${response.status}`);
        
        // Check data structure
        if (response.data.data) {
          const keys = Object.keys(response.data.data);
          console.log(`   Data keys: ${keys.join(', ')}`);
        }
      } else {
        console.log(`   ⚠️  API returned success: false`);
        console.log(`   Error: ${response.data.error}`);
      }

    } catch (error) {
      console.log(`   ❌ ERROR: ${error.response?.status || 'No response'}`);
      console.log(`   Message: ${error.response?.data?.error || error.message}`);
      
      // Check if it's a 404 - might be wrong path
      if (error.response?.status === 404) {
        console.log(`   🔍 404 means path doesn't exist. Check if your frontend is using a different path.`);
      }
    }
  }
}

// Main function
async function main() {
  console.log('🚀 Frontend API Diagnostic Tool\n');
  
  // Test 1: Backend is working
  console.log('🔧 TEST 1: Checking backend health...');
  try {
    const health = await axios.get(`${BASE_URL}/health`);
    console.log(`   ✅ Backend health: ${health.data.success ? 'OK' : 'Not OK'}`);
    console.log(`   Message: ${health.data.message}`);
  } catch (error) {
    console.log(`   ❌ Cannot reach backend at ${BASE_URL}`);
    console.log(`   Error: ${error.message}`);
    return;
  }

  // Test 2: Check authentication
  console.log('\n🔧 TEST 2: Checking authentication...');
  try {
    const authTest = await axios.get(`${BASE_URL}/api/url/test/auth`, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    console.log(`   ✅ Authentication works: ${authTest.data.success}`);
    console.log(`   User: ${authTest.data.user?.email || 'No user data'}`);
  } catch (error) {
    console.log(`   ❌ Authentication failed`);
    console.log(`   Status: ${error.response?.status}`);
    console.log(`   Error: ${error.response?.data?.error || error.message}`);
  }

  // Run comprehensive tests
  await testFrontendConfiguration();
  await testAllEndpoints();

  console.log('\n' + '='.repeat(60));
  console.log('🎯 RECOMMENDATIONS:');
  console.log('='.repeat(60));
  console.log('1. Check your frontend api.ts file for base URL configuration');
  console.log('2. Ensure tokens are sent in Authorization header (not query params)');
  console.log('3. Verify API paths match your frontend\'s actual calls');
  console.log('4. Check browser DevTools Network tab for actual request URLs');
}

// Run the test
main().catch(console.error);