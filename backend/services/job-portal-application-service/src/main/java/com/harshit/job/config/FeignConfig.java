package com.harshit.job.config;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.harshit.job.common.exception.ApplicationException;
import com.harshit.job.common.exception.ResourceNotFoundException;
import feign.codec.ErrorDecoder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;

@Configuration
public class FeignConfig {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Bean
    public ErrorDecoder errorDecoder() {
        return (methodKey, response) -> {
            String message = "Service error";
            try {
                if (response.body() != null) {
                    InputStream inputStream = response.body().asInputStream();
                    String body = new String(inputStream.readAllBytes(), StandardCharsets.UTF_8);
                    try {
                        JsonNode node = objectMapper.readTree(body);
                        if (node.has("message")) {
                            message = node.get("message").asText();
                        } else {
                            message = body;
                        }
                    } catch (Exception e) {
                        message = body;
                    }
                }
            } catch (Exception ignored) {
            }

            if (response.status() == 404) {
                return new ResourceNotFoundException(message);
            } else if (response.status() == 400) {
                return new ApplicationException(message);
            }
            return new ApplicationException("Downstream service error (" + response.status() + "): " + message);
        };
    }
}

