package com.raju.aisqlgenerator.Service;

import com.raju.aisqlgenerator.Service.SchemaService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.raju.aisqlgenerator.DTO.OllamaRequest;
import com.raju.aisqlgenerator.DTO.OllamaResponse;

@Service
public class OllamaService 
{
	private final WebClient webClient;
	private final SchemaService schemaService;
	
	@Value("${ollama.model}")
	private String model;
	
	
	 public OllamaService(WebClient webClient, SchemaService schemaService) {
		super();
		this.webClient = webClient;
		this.schemaService = schemaService;
	
	}
	 public String generateSql(String question, String schemaMode) {

		    String prompt;

		    if ("DATABASE".equalsIgnoreCase(schemaMode)) {

		        // Retrieve actual database schema
		        String databaseSchema = schemaService.getDatabaseSchema();

		        prompt = """
		                You are an expert MySQL developer.

		                Generate accurate MySQL queries using
		                the following actual database schema.

		                DATABASE SCHEMA:

		                %s

		               

		                RULES:

							1. Use only the provided tables and columns.
							2. Use primary and foreign key relationships when generating JOIN queries.
							3. Support JOINs, subqueries, CTEs and window functions.
							4. Never invent table or column names.
							5. Return ONLY the executable MySQL query.
							6. Do NOT provide explanations, descriptions, comments, or introductions.
							7. Do NOT use Markdown or code fences.
							8. Your response must start directly with an SQL keyword such as SELECT, WITH, INSERT, UPDATE, or DELETE.

		                USER QUESTION:

		                %s
		                """.formatted(databaseSchema, question);

		    } else if ("GENERAL".equalsIgnoreCase(schemaMode)) {

		        prompt = """
		                You are an expert MySQL developer.

		                Generate accurate MySQL queries based on
		                the user's requirements.

		                RULES:

							1. Generate SQL even for hypothetical tables.
							2. Use appropriate table and column names based on the user's question.
							3. Support JOINs, subqueries, CTEs and window functions.
							4. Use valid MySQL syntax.
							5. Return ONLY the executable MySQL query.
							6. Do NOT provide explanations, descriptions, comments, or introductions.
							7. Do NOT use Markdown or code fences.
							8. Your response must start directly with an SQL keyword such as SELECT, WITH, INSERT, UPDATE, or DELETE.

		                USER QUESTION:

		                %s
		                """.formatted(question);

		    } else {

		        throw new IllegalArgumentException(
		                "Invalid schema mode. Use DATABASE or GENERAL."
		        );
		    }

		    OllamaRequest request = new OllamaRequest(
		            model,
		            prompt,
		            false
		    );

		    OllamaResponse response = webClient.post()
		            .uri("/api/generate")
		            .bodyValue(request)
		            .retrieve()
		            .bodyToMono(OllamaResponse.class)
		            .block();

		    String sql = response.getResponse();

		    sql = sql.replace("```sql", "")
		             .replace("```", "")
		             .trim();

		    return sql;
		}
}
