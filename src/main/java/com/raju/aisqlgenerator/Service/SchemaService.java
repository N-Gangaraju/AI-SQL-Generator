package com.raju.aisqlgenerator.Service;

import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.ResultSet;
import java.sql.SQLException;

import javax.sql.DataSource;

import org.springframework.stereotype.Service;

@Service
public class SchemaService 
{
	private final DataSource dataSource;

	public SchemaService(DataSource dataSource) {
		super();
		this.dataSource = dataSource;
	}
	
	public String getDatabaseSchema()
	{
		StringBuilder schema = new StringBuilder();

        try (Connection connection = dataSource.getConnection()) 
        {

            DatabaseMetaData metaData = connection.getMetaData();

            String catalog = connection.getCatalog();

            ResultSet tables = metaData.getTables(
                    catalog,
                    null,
                    "%",
                    new String[]{"TABLE"}
            );

            while (tables.next()) 
            {

                String tableName = tables.getString("TABLE_NAME");

                schema.append("\nTable: ").append(tableName).append("\n");

                ResultSet columns = metaData.getColumns(
                        catalog,
                        null,
                        tableName,
                        "%"
                );

                while (columns.next()) 
                {

                    String columnName = columns.getString("COLUMN_NAME");
                    String columnType = columns.getString("TYPE_NAME");

                    schema.append("- ")
                            .append(columnName)
                            .append(" ")
                            .append(columnType)
                            .append("\n");
                }

                columns.close();
             // Retrieve primary keys
                ResultSet primaryKeys = metaData.getPrimaryKeys(
                        catalog,
                        null,
                        tableName
                );

                while (primaryKeys.next()) {

                    String primaryKeyColumn = primaryKeys.getString("COLUMN_NAME");

                    schema.append("PRIMARY KEY: ")
                            .append(primaryKeyColumn)
                            .append("\n");
                }

                primaryKeys.close();
             // Retrieve foreign keys
                ResultSet foreignKeys = metaData.getImportedKeys(
                        catalog,
                        null,
                        tableName
                );

                while (foreignKeys.next()) {

                    String foreignKeyColumn =
                            foreignKeys.getString("FKCOLUMN_NAME");

                    String referencedTable =
                            foreignKeys.getString("PKTABLE_NAME");

                    String referencedColumn =
                            foreignKeys.getString("PKCOLUMN_NAME");

                    schema.append("FOREIGN KEY: ")
                            .append(foreignKeyColumn)
                            .append(" REFERENCES ")
                            .append(referencedTable)
                            .append("(")
                            .append(referencedColumn)
                            .append(")\n");
                }

                foreignKeys.close();
            }

            tables.close();

        } 
        catch (SQLException e) 
        {

            throw new RuntimeException(
                    "Unable to retrieve database schema", e
            );
        }

        return schema.toString();
	}
}
