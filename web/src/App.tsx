import { useEffect, useState } from 'react';
import './App.css';
import type { EventView } from './types/event';
import { getEvent } from './services/eventService';

function App() {
  const [event, setEvent] = useState<EventView | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string| null>(null);

  useEffect(() => {
    const controller = new AbortController();  // Suppose a user opens the Event Details page and leaves before the API responds. should cancel the pending request because its result is no longer needed.

    async function loadEvent() {
      try {
        const data = await getEvent(1, controller.signal);
  
        if (!controller.signal.aborted) {
          setEvent(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Failed to load event");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
  
    loadEvent();
  
    return () => {
      controller.abort();
    }
  }, [])

  if (loading) {
    return <p>Loading event...</p>
  }
  
  if (error) {
    return <p>{error}</p>
  }
  
  if (!event) {
    return <p>Event not found</p>
  }
  
  return (
    <main>
      <h1>{event.title}</h1>
      <p>Capacity: {event.capacity}</p>
    </main>
  )
}

export default App;