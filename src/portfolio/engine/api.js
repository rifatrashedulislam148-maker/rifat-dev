// Every call from the page to the server
import { leave } from './leave';

async function call(url, options = {}) {
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error('No connection. Please check your internet and try again.');
  }
  const data = await response.json().catch(() => ({}));
  if (response.ok) return data;
  if (response.status === 401 && url.startsWith('/api/admin')) leave('/admin/login');
  throw new Error(data.error || 'Something went wrong. Please try again.');
}

const send = (url, method, body) =>
  call(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

export const api = {
  contact: body => send('/api/contact', 'POST', body),
  chat: (question, history) => send('/api/chat', 'POST', { question, history }),
  // The owner only. The server checks the login on each of these
  save: (data, version) => send('/api/admin/content', 'PUT', { data, version }),
  upload: async file => {
    const headers = { 'Content-Type': 'application/octet-stream', 'x-file-name': encodeURIComponent(file.name || '') };
    return (await call('/api/admin/media', { method: 'POST', headers, body: file })).url;
  },
  messages: async () =>
    (await call('/api/admin/messages')).map(m => ({
      id: m.id,
      t: `${m.name}, about ${m.purpose}`,
      d: m.message,
      e: m.email,
      un: m.read ? 0 : 1,
      at: m.createdAt,
    })),
  readMessage: (id, read) => send(`/api/admin/messages/${id}`, 'PATCH', { read }),
  deleteMessage: id => call(`/api/admin/messages/${id}`, { method: 'DELETE' }),
  versions: () => call('/api/admin/history'),
  restore: id => send('/api/admin/history', 'POST', { id }),
  logout: async all => {
    await call(`/api/admin/session${all ? '?all=1' : ''}`, { method: 'DELETE' });
    leave('/admin/login');
  },
};
