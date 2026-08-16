package com.empman.exception;

/**
 * Custom exception for Email already exists scenarios.
 */
public class EmailAlreadyExistsException extends RuntimeException {
    
    public EmailAlreadyExistsException(String message) {
        super(message);
    }

    public EmailAlreadyExistsException(String message, Throwable cause) {
        super(message, cause);
    }

    public static EmailAlreadyExistsException withEmail(String email) {
        return new EmailAlreadyExistsException("An employee with email '" + email + "' already exists");
    }
}
