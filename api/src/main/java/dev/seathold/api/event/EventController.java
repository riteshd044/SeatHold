package dev.seathold.api.event;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

// Handles HTTP requests
@RestController
public class EventController {
    private final EventService eventService;

    public EventController(EventService eventService){
        this.eventService = eventService;
    }

    @GetMapping("/api/events/{id}")
    public ResponseEntity<EventView> getEvent(@PathVariable("id") long id){
        EventView event =  eventService.find(id);
        return ResponseEntity.ok(event);
    }
}
