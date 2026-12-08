package com.raju.aisqlgenerator.DTO;

import java.time.LocalDateTime;

public class QueryHistoryResponse {

	private Long id;
	private String question;
	private String schemaMode;
	private  String generatedSql;
	private LocalDateTime createdAt;
	public QueryHistoryResponse() {
		super();
		// TODO Auto-generated constructor stub
	}
	public QueryHistoryResponse(Long id, String question, String schemaMode, String generatedSql,
			LocalDateTime createdAt) {
		super();
		this.id = id;
		this.question = question;
		this.schemaMode = schemaMode;
		this.generatedSql = generatedSql;
		this.createdAt = createdAt;
	}
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getQuestion() {
		return question;
	}
	public void setQuestion(String question) {
		this.question = question;
	}
	public String getSchemaMode() {
		return schemaMode;
	}
	public void setSchemaMode(String schemaMode) {
		this.schemaMode = schemaMode;
	}
	public String getGeneratedSql() {
		return generatedSql;
	}
	public void setGeneratedSql(String generatedSql) {
		this.generatedSql = generatedSql;
	}
	public LocalDateTime getCreatedAt() {
		return createdAt;
	}
	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}
	
	
}
