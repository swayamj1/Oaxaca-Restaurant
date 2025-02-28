package com.example.arms.config;

import javax.sql.DataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.datasource.init.DataSourceInitializer;
import org.springframework.jdbc.datasource.init.ResourceDatabasePopulator;

@Configuration
public class DatabaseInitializer {

    @Autowired
    private DataSource dataSource;

    @Bean
    public DataSourceInitializer dataSourceInitializer() {
        ResourceDatabasePopulator resourceDatabasePopulator = new ResourceDatabasePopulator();
        
        // Add the schema script first (only if tables don't exist)
        resourceDatabasePopulator.addScript(new ClassPathResource("db/OaxacaRestaurantDBschema.sql"));
        
        // Then add the sample data - REMOVED: Now using Java-based initialization via MenuDataInitializer
        // resourceDatabasePopulator.addScript(new ClassPathResource("db/OaxacaRestaurantDBsampledata.sql"));
        
        // Add migrations if needed
        // resourceDatabasePopulator.addScript(new ClassPathResource("db/Migrations.sql"));
        
        // Set continue on error to true to avoid issues if tables already exist
        resourceDatabasePopulator.setContinueOnError(true);
        
        // Ensure scripts are executed immediately
        resourceDatabasePopulator.setIgnoreFailedDrops(true);
        
        DataSourceInitializer dataSourceInitializer = new DataSourceInitializer();
        dataSourceInitializer.setDataSource(dataSource);
        dataSourceInitializer.setDatabasePopulator(resourceDatabasePopulator);
        
        // Enable database initialization
        dataSourceInitializer.setEnabled(true);
        
        System.out.println("SQL Schema initialization configured - menu data will be loaded via Java");
        
        return dataSourceInitializer;
    }
} 