package dev.seathold.api.exception;

public class InvalidEventIdException extends RuntimeException{
    public InvalidEventIdException(String message) {
        super(message);
    }
}
