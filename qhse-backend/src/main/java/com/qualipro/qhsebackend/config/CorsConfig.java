package com.qualipro.qhsebackend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.List;

/**
 * CORS (Cross-Origin Resource Sharing) configuration.
 * Allows the React Native app (and any other client) to call the backend
 * from different origins during development.
 *
 * In production, restrict allowedOrigins to your real domain(s).
 */
@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration config = new CorsConfiguration();

        // Allow all origins (development convenience)
        // Production: config.setAllowedOrigins(List.of("https://app.qualipro.com"));
        config.setAllowedOriginPatterns(List.of("*"));

        // Allow standard HTTP methods
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        // Allow all common headers
        config.setAllowedHeaders(List.of("*"));

        // Allow cookies / Authorization headers to be sent
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);  // Apply to all endpoints

        return new CorsFilter(source);
    }
}
