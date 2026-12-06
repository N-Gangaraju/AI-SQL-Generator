package com.raju.aisqlgenerator.DTO;

public class SqlRequest {

    private String question;

    // DATABASE or GENERAL
    private String schemaMode = "DATABASE";

    public SqlRequest() {
    }

    public SqlRequest(String question) {
        this.question = question;
    }

    public SqlRequest(String question, String schemaMode) {
        this.question = question;
        this.schemaMode = schemaMode;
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
}