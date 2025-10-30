const axios = require('axios');
const url = 'https://gitrepoa-1.onrender.com/api/v1/health';
const interval = 40 * 1000; // 40 seconds

async function ping() {
  try {
    const start = Date.now();
    const res = await axios.get(url);
    console.log(`${new Date().toISOString()} - ${res.status} (${Date.now() - start}ms)`);
  } catch (err) {
    console.error(`${new Date().toISOString()} - ERROR`, err.message);
  }
}

(async function main() {
  console.log(`Pinging ${url} every 40 seconds...`);
  ping();
  setInterval(ping, interval);
})();
