package com.raju.aisqlgenerator.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.raju.aisqlgenerator.DTO.QueryHistoryResponse;
import com.raju.aisqlgenerator.Service.QueryHistoryService;

@RestController
@RequestMapping("/api/history")
public class QueryHistoryController {
	
	private final QueryHistoryService queryHistoryService;

	public QueryHistoryController(QueryHistoryService queryHistoryService) {
		
		this.queryHistoryService = queryHistoryService;
	}
	@GetMapping
	public List<QueryHistoryResponse>getUserHistory(Authentication authentication)
	{
		String email=authentication.getName();
		return queryHistoryService.getUserHistory(email);
	}
	
	

}
