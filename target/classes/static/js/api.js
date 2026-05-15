// api.js — central fetch helper with JWT injection
function getHeaders(json = true) {
  const h = {};
  if (json) h['Content-Type'] = 'application/json';
  const t = localStorage.getItem('token');
  if (t) h['Authorization'] = 'Bearer ' + t;
  return h;
}

async function handleRes(res) {
  if (res.status === 401) { localStorage.clear(); window.location.replace('/login.html'); return; }
  if (res.status === 403) throw new Error('Access denied');
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed (' + res.status + ')');
  return data;
}

const api = {
  get:    (url)       => fetch(url, { headers: getHeaders(false) }).then(handleRes),
  post:   (url, body) => fetch(url, { method:'POST',   headers: getHeaders(), body: JSON.stringify(body) }).then(handleRes),
  put:    (url, body) => fetch(url, { method:'PUT',    headers: getHeaders(), body: JSON.stringify(body) }).then(handleRes),
  delete: (url)       => fetch(url, { method:'DELETE', headers: getHeaders(false) }).then(handleRes),
};
