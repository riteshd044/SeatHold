import type { EventView } from '../types/event'

export async function getEvent(
  id: number,
  signal?: AbortSignal
): Promise<EventView> {  //	Returns an event object if successful

  const response = await fetch(`/api/events/${id}`, {
    signal
  })

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      error?.message ?? `Request failed: ${response.status}` /* ?? provides a fallback if the message is null or undefined. */
    )
  }

  return response.json();  // 	Reads and parses the JSON body into eventview object
}