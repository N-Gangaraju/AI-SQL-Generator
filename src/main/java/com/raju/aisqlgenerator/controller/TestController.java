package com.raju.aisqlgenerator.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController 
{
	@GetMapping("/api/test")
	public String test()
	{
		return"Welcome to AI SQL Generator! Your Springboot Application is working";
	}
}
