import type { EventView } from '../types/event';

export class NetworkError extends Error {}

export async function getEvent(
  id: number,
  signal?: AbortSignal
): Promise<EventView> {  //	Returns an event object if successful

  let response: Response

  try{
    response = await fetch(`/api/events/${id}`, {
      signal
    });
  } catch (err) {
    if(signal?.aborted) throw err;

    throw new NetworkError("Unable to connect to the server");
  }

  if (response.status === 400) {
    throw new Error("Event ID must be positive")
  }

  if (response.status === 404) {
    throw new Error("Event not found")
  }

  if (!response.ok) {
    throw new Error(`Server request failed: ${response.status}`)
  }

  return response.json();  // 	Reads and parses the JSON body into eventview object
}