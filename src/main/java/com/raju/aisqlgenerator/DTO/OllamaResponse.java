package com.raju.aisqlgenerator.DTO;

public class OllamaResponse 
{
	private String model;
	private String response;
	private boolean done;
	public OllamaResponse() {
		super();
		// TODO Auto-generated constructor stub
	}
	public OllamaResponse(String model, String response, boolean done) {
		super();
		this.model = model;
		this.response = response;
		this.done = done;
	}
	public String getModel() {
		return model;
	}
	public void setModel(String model) {
		this.model = model;
	}
	public String getResponse() {
		return response;
	}
	public void setResponse(String response) {
		this.response = response;
	}
	public boolean isDone() {
		return done;
	}
	public void setDone(boolean done) {
		this.done = done;
	}
	
	
}
