package dev.seathold.api.exception;

public record ErrorResponse(
        String code,
        String message
) {
}
