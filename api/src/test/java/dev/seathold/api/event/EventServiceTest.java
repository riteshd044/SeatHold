package dev.seathold.api.event;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class EventServiceTest {
    @Test
    void shouldReturnCapacityFiveWhenEventIdIsOne() {
        // Understand the AAA pattern
        // Production unit tests commonly follow the Arrange, Act, Assert pattern.

        // Arrange — Prepare the required objects
        EventService eventService = new EventService();

        // Act — Execute the method being tested
        EventView event = eventService.find(1L);

        // Assert — Verify the result
        assertEquals(5, event.capacity());
    }
}
