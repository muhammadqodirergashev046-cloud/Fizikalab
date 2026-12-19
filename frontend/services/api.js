const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

async function request(path, init) {
  const res = await fetch(`${BASE}${path}`, { cache: 'no-store', ...init });
  if (!res.ok) {
    const err = new Error(`API xatosi: ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export const getTopics = ({ grade, chapter, search } = {}) => {
  const q = new URLSearchParams();
  if (grade) q.set('grade', grade);
  if (chapter) q.set('chapter', chapter);
  if (search) q.set('search', search);
  const s = q.toString();
  return request(`/topics${s ? `?${s}` : ''}`);
};

export const fetchTopics = getTopics;
export const getFilters = () => request('/topics/filters');
export const getTopic = (slug) => request(`/topics/${encodeURIComponent(slug)}`);

export const saveTopicProgress = (slug, payload) =>
  request(`/topics/${encodeURIComponent(slug)}/progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

export const getTopicQuiz = (slug) =>
  request(`/topics/${encodeURIComponent(slug)}/quiz`);
