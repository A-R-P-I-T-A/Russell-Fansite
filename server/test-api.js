import app from './app.js';
import http from 'http';

const server = http.createServer(app);
server.listen(0, async () => {
  const port = server.address().port;
  console.log(`Test server running on port ${port}`);
  
  try {
    const res = await fetch(`http://localhost:${port}/api/stats`);
    const json = await res.json();
    
    console.log('API Status Code:', res.status);
    console.log('API Success Field:', json.success);
    console.log('Driver Name:', json.data?.firstName, json.data?.lastName);
    console.log('Driver Team:', json.data?.team);
    console.log('Driver Position:', json.data?.position);
    console.log('Driver Points:', json.data?.points);
    console.log('Wins Total:', json.data?.wins);
    
    if (res.status === 200 && json.success === true && json.data?.driverId === 'russell') {
      console.log('✅ API Verification Passed!');
      process.exit(0);
    } else {
      console.error('❌ API Verification Failed!', json);
      process.exit(1);
    }
  } catch (err) {
    console.error('❌ Test failed with error:', err.message);
    process.exit(1);
  }
});
