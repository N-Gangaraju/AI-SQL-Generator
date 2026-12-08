package com.raju.aisqlgenerator.Entity;

import java.time.LocalDateTime;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class QueryHistory 
{
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long id;
	@Column(nullable = false,columnDefinition = "TEXT")
	private String question;
	
	private String schemaMode;
	
	@Column(nullable = false,columnDefinition = "LONGTEXT")
	private String generatedSql;
	
	private LocalDateTime createdAt;
	
	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name="user_id",nullable = false)
	private User user;

	public QueryHistory() {
		super();
		// TODO Auto-generated constructor stub
	}
	@PrePersist
	public void onCreate()
	{
		createdAt=LocalDateTime.now();
	}
	public long getId() {
		return id;
	}
	public void setId(long id) {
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
	public User getUser() {
		return user;
	}
	public void setUser(User user) {
		this.user = user;
	}
	
}
