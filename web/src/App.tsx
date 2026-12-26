import { useEffect, useState } from 'react';
import './App.css';
import type { EventView } from './types/event';
import { getEvent, NetworkError } from './services/eventService';

function App() {
  const [event, setEvent] = useState<EventView | null>(null);
  const [error, setError] = useState<string| null>(null);
  const [loading, setLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const [eventId, setEventId] = useState(1);
  const [canRetry, setCanRetry] = useState(false)

  useEffect(() => {
    const controller = new AbortController();  // Suppose a user opens the Event Details page and leaves before the API responds. should cancel the pending request because its result is no longer needed.

    async function loadEvent() {
      try {
        const data = await getEvent(eventId, controller.signal);
  
        if (!controller.signal.aborted) {
          setEvent(data);
        }
      } catch(err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "Failed to load event");
          setCanRetry(err instanceof NetworkError);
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
  }, [eventId, retryCount])

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setCanRetry(false);
    setRetryCount(prev => prev + 1);
  }

  const handleEventChange = (id: number) => {
    if(id === eventId) return;

    setLoading(true);
    setError(null);
    setEvent(null);
    setEventId(id);
  }
  
  return (
    <main>
      <h1>SeatHold</h1>
  
      <button onClick={() => handleEventChange(0)}>
        Event 0
      </button>
  
      <button onClick={() => handleEventChange(1)}>
        Event 1
      </button>
  
      <button onClick={() => handleEventChange(999)}>
        Event 999
      </button>
  
      <hr />
  
      {loading && <p>Loading event...</p>}
  
      {error && (
        <div>
          <p>{error}</p>
          {canRetry && (
            <button onClick={handleRetry}>
              Retry
            </button>
          )}
        </div>
      )}
  
      {!loading && !error && event && (
        <div>
          <h2>{event.title}</h2>
          <p>Capacity: {event.capacity}</p>
        </div>
      )}
    </main>
  )
}

export default App;