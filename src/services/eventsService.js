import eventsData from '../data/events.json';

export async function loadEvents() {
  // simulate network/API call
  return new Promise((resolve) => {
    setTimeout(() => resolve(eventsData.events || []), 150);
  });
}

export function getEventById(id) {
  return (eventsData.events || []).find((e) => String(e.id) === String(id));
}
