package com.harshit.job.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Data
@Component
@ConfigurationProperties(prefix = "groq.api")
public class GroqProperties {

    private String key;
    private String model = "openai/gpt-oss-120b";
    private String fallbackModel = "llama-3.3-70b-versatile";
    private int maxOutputTokens = 2048;
    private double temperature = 0.7;
    private String baseUrl = "https://api.groq.com/openai/v1";
}

