package dev.seathold.api.event;

//  Defines response data
public record EventView(
        long id,
        String title,
        int capacity
) {
}
