import http from 'k6/http';

export const options = {
  vus: 80,
  duration: '30s',
};

export default function () {
  const id = `${__VU}_${__ITER}_${Date.now()}`;
  const payload = JSON.stringify({
    username: `user_${id}`,
    email: `user_${id}@test.com`,
    full_name: 'Load Test User',
    password: '12345678',
  });
  http.post('http://localhost:8080/api/users/register', payload, {
    headers: { 'Content-Type': 'application/json' },
  });
}