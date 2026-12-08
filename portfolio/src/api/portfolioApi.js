const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api')
  .replace(/\/+$/, '');

async function request(path, options = {}, adminSecret) {
  const headers = { ...options.headers };
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  if (adminSecret) headers['x-admin-secret'] = adminSecret;

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const contentType = response.headers.get('content-type') || '';
  const body = response.status === 204 ? '' : await response.text();
  let result = null;

  if (body && contentType.includes('application/json')) {
    try {
      result = JSON.parse(body);
    } catch {
      throw new Error('The API returned malformed JSON.');
    }
  } else if (body && !response.ok) {
    throw new Error(
      `API request failed (${response.status}). The server returned a non-JSON response; check the API URL and restart the server to load its latest routes.`
    );
  } else if (body) {
    throw new Error('The API returned a non-JSON response.');
  }

  if (!response.ok) {
    throw new Error(result?.message || `Request failed (${response.status})`);
  }

  return result;
}

export const portfolioApi = {
  list: (collection) => request(`/${collection}`),
  verifyAdmin: (secret) =>
    request('/admin/verify', { method: 'POST' }, secret),
  create: (collection, data, secret) =>
    request(`/${collection}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }, secret),
  update: (collection, id, data, secret) =>
    request(`/${collection}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }, secret),
  remove: (collection, id, secret) =>
    request(`/${collection}/${id}`, { method: 'DELETE' }, secret),
  uploadImage: (file, secret) => {
    const formData = new FormData();
    formData.append('image', file);
    return request('/uploads/images', { method: 'POST', body: formData }, secret);
  },
  sendContact: (message) =>
    request('/contact', {
      method: 'POST',
      body: JSON.stringify(message),
    }),
};
