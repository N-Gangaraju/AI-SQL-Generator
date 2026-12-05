package com.raju.aisqlgenerator;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AiSqlGeneratorApplication 
{

	public static void main(String[] args) 
	{
		SpringApplication.run(AiSqlGeneratorApplication.class, args);
		System.out.println("Java Runtime Version: " + System.getProperty("java.version"));
	}

}
