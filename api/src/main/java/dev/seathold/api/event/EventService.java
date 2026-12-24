package dev.seathold.api.event;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

// 	Handles business logic
@Service
public class EventService {
    public EventView find(long id){
        if(id == 1){
            return new EventView(1L, "Java Lab", 5);
        }

        throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Event not found"
        );
    }
}
