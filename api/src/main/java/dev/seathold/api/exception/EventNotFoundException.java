package dev.seathold.api.exception;

public class EventNotFoundException extends  RuntimeException{
    public EventNotFoundException(String message) {
        super(message);
    }
}
