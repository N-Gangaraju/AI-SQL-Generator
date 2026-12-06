package com.raju.aisqlgenerator.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.raju.aisqlgenerator.DTO.LoginRequest;
import com.raju.aisqlgenerator.DTO.LoginResponse;
import com.raju.aisqlgenerator.DTO.RegisterRequest;
import com.raju.aisqlgenerator.DTO.UserResponse;
import com.raju.aisqlgenerator.Service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController 
{
	private final UserService service;

	public AuthController(UserService service) {
		super();
		this.service = service;
	}
	
	@PostMapping("/register")
	public UserResponse registerUser(@Valid@RequestBody RegisterRequest request)
	{
		return service.registerUser(request);
	}
	
	@PostMapping("/login")
	public LoginResponse loginUser(@Valid@RequestBody LoginRequest request)
	{
		return service.loginUser(request);
	}
	@GetMapping("/profile")
	public String getProfile()
	{
		return "Welcome  you are successfully authnenticated";
	}
}
