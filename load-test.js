import http from 'k6/http';
import { check, sleep } from 'k6';

// Test Configuration
export const options = {
  // Define stages for ramping up and down virtual users (VUs)
  stages: [
    { duration: '10s', target: 500 },  // Ramp up to 50 users over 10 seconds
    { duration: '30s', target: 500 },  // Stay at 50 users for 30 seconds
    { duration: '10s', target: 0 },   // Ramp down to 0 users over 10 seconds
  ],
  thresholds: {
    // 95% of requests must complete within 500ms
    http_req_duration: ['p(95)<500'],
    // Less than 1% of requests can fail
    http_req_failed: ['rate<0.01'],
  },
};

// Target URL - this is your local Vite server port. 
// Change the port if your Vite server is running on a different one (e.g., 5173, 5174)
const BASE_URL = 'http://localhost:5173';

export default function () {
  // 1. Test the main landing page
  const res = http.get(BASE_URL);
  
  // 2. Validate the response
  check(res, {
    'is status 200': (r) => r.status === 200,
    'loads fast enough (< 500ms)': (r) => r.timings.duration < 500,
  });

  // 3. Simulate real user thinking/wait time
  sleep(1);
}
