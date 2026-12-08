package com.raju.aisqlgenerator.exception;

import java.util.HashMap;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

@RestControllerAdvice
public class GlobalExceptionHandler 
{
	private static final Logger log =
	        LoggerFactory.getLogger(GlobalExceptionHandler.class); 
	
	@ExceptionHandler(EmailAlreadyExistsException.class)
	 public ResponseEntity<Map<String, Object>> handleEmailAlreadyExists(
	            EmailAlreadyExistsException ex) {

	        Map<String, Object> response = Map.of(
	                "message", ex.getMessage(),
	                "status", 409
	        );

	        return new ResponseEntity<>(response, HttpStatus.CONFLICT);
	    }
	
	@ExceptionHandler(IllegalArgumentException.class)
	public ResponseEntity<Map<String, Object>> handleIllegalArgument(
	        IllegalArgumentException ex) {

	    Map<String, Object> response = new HashMap<>();

	    response.put("message", ex.getMessage());
	    response.put("status", 400);

	    return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
	}
	@ExceptionHandler(ResponseStatusException.class)
	public ResponseEntity<Map<String, Object>> handleResponseStatusException(
	        ResponseStatusException ex) {

	    Map<String, Object> response = Map.of(
	        "message", ex.getReason(),
	        "status", ex.getStatusCode().value()
	    );

	    return new ResponseEntity<>(response, ex.getStatusCode());
	}
	
	@ExceptionHandler(Exception.class)
	public ResponseEntity<Map<String, Object>> handleGeneralException(Exception ex) {

	    log.error("Unexpected error occurred:", ex);

	    Map<String, Object> response = Map.of(
	            "message", "Something went wrong. Please try again.",
	            "status", 500
	    );

	    return new ResponseEntity<>(
	            response,
	            HttpStatus.INTERNAL_SERVER_ERROR
	    );
	}
	
	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<Map<String, Object>> handleValidationException(
	        MethodArgumentNotValidException ex) {

	    String message = ex.getBindingResult()
	            .getFieldErrors()
	            .get(0)
	            .getDefaultMessage();

	    Map<String, Object> response = Map.of(
	            "message", message,
	            "status", 400
	    );

	    return new ResponseEntity<>(
	            response,
	            HttpStatus.BAD_REQUEST
	    );
	}
}
