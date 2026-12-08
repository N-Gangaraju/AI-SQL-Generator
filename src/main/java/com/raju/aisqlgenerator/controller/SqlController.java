package com.raju.aisqlgenerator.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.raju.aisqlgenerator.DTO.SqlRequest;
import com.raju.aisqlgenerator.DTO.SqlResponse;
import com.raju.aisqlgenerator.Service.OllamaService;
import com.raju.aisqlgenerator.Service.QueryHistoryService;
import com.raju.aisqlgenerator.Service.SchemaService;

@RestController
@RequestMapping("/api/sql")
public class SqlController 
{
	private final OllamaService ollamaService;
	private final SchemaService schemaService;
	private final QueryHistoryService queryHistoryService;
	
	
	public SqlController(OllamaService ollamaService, SchemaService schemaService,
			QueryHistoryService queryHistoryService) {
		
		this.ollamaService = ollamaService;
		this.schemaService = schemaService;
		this.queryHistoryService = queryHistoryService;
	}
	
	@PostMapping("/generate")
	public SqlResponse generateSql(
	        @RequestBody SqlRequest request,
	        Authentication authentication) {

	    String sql = ollamaService.generateSql(
	            request.getQuestion(),
	            request.getSchemaMode()
	    );

	    queryHistoryService.saveHistory(
	            request.getQuestion(),
	            request.getSchemaMode(),
	            sql,
	            authentication.getName()
	    );

	    return new SqlResponse(sql);
	}
	@GetMapping("/schema")
	public String getSchema()
	{
		return schemaService.getDatabaseSchema();
	}
}
