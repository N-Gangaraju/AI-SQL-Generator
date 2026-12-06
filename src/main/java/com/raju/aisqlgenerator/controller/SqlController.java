package com.raju.aisqlgenerator.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.raju.aisqlgenerator.DTO.SqlRequest;
import com.raju.aisqlgenerator.DTO.SqlResponse;
import com.raju.aisqlgenerator.Service.OllamaService;
import com.raju.aisqlgenerator.Service.SchemaService;

@RestController
@RequestMapping("/api/sql")
public class SqlController 
{
	private final OllamaService ollamaService;
	private final SchemaService schemaService;
	
	
	public SqlController(OllamaService ollamaService, SchemaService schemaService) {
		super();
		this.ollamaService = ollamaService;
		this.schemaService = schemaService;
	}


	@PostMapping("/generate")
	public SqlResponse generateSql(@RequestBody SqlRequest request)
	{
		String sql=ollamaService.generateSql(request.getQuestion(),request.getSchemaMode());
		return new SqlResponse(sql);
	}
	@GetMapping("/schema")
	public String getSchema()
	{
		return schemaService.getDatabaseSchema();
	}
}
