package dev.seathold.api.event;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

// Handles HTTP requests
@RestController
public class EventController {
    private final EventService eventService;

    public EventController(EventService eventService){
        System.out.println("Event Controller Constructor is called so Event Service obj is also created with Dependency Injection");
        this.eventService = eventService;
    }

    @GetMapping("/api/events/{id}")
    public EventView getEvent(@PathVariable("id") long id){
        return eventService.find(id);
    }
}
