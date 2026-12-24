import type { EventView } from '../types/event';

export async function getEvent(
  id: number,
  signal?: AbortSignal
): Promise<EventView> {

  const response = await fetch(`/api/events/${id}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch event: ${response.status}`);
  }

  return response.json();
}