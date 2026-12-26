package dev.seathold.api.event;

import dev.seathold.api.exception.EventNotFoundException;
import dev.seathold.api.exception.InvalidEventIdException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

// 	Handles business logic
@Service
public class EventService {
    public EventView find(long id){
        if(id <= 0){
            throw new InvalidEventIdException(
                    "Event ID must be positive"
            );
        }
        if(id != 1) {
            throw new EventNotFoundException(
                    "Event not Found"
            );
        }
        return new EventView(1L, "Java Lab", 5);
    }
}
