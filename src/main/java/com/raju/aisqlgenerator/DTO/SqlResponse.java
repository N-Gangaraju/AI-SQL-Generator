package com.raju.aisqlgenerator.DTO;

public class SqlResponse {

	
	private String sql;

	public SqlResponse(String sql) {
		super();
		this.sql = sql;
	}

	public String getSql() {
		return sql;
	}

	public void setSql(String sql) {
		this.sql = sql;
	}
	
	
}
