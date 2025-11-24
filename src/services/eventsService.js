// API base URL. Use `10.0.2.2` for Android emulator to reach host machine localhost.
// Cambia esta constante según tu entorno (emulador/dispositivo físico).
const API_BASE = 'http://localhost:3000';

// fetch with timeout to avoid hanging when network is unreachable
async function fetchJson(url, timeout = 7000) {
  console.log('[eventsService] fetchJson start', url);
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(id);
    if (!res.ok) throw new Error('Network response was not ok: ' + res.status);
    const json = await res.json();
    console.log('[eventsService] fetchJson success', url);
    return json;
  } catch (err) {
    clearTimeout(id);
    console.warn('[eventsService] fetchJson error', err && err.message);
    throw err;
  }
}

export async function loadEvents() {
  console.log('[eventsService] loadEvents: trying API', API_BASE);
  try {
    const data = await fetchJson(`${API_BASE}/events`);
    // json-server returns array directly for /events
    return data || [];
  } catch (error) {
    console.warn('[eventsService] Failed to load events from API, falling back to local file', error && error.message);
    // fallback to local data
    // require is used to avoid bundling the json as the primary source
    const local = require('../data/events.json');
    return local.events || [];
  }
}

export async function getEventById(id) {
  try {
    const data = await fetchJson(`${API_BASE}/events/${id}`);
    return data;
  } catch (error) {
    const local = require('../data/events.json');
    return (local.events || []).find((e) => String(e.id) === String(id));
  }
}
