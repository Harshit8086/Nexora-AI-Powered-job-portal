package com.harshit.job.config;

import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RestClientConfig {

    @Bean
    public OpenAIClient groqOpenAIClient(GroqProperties props) {
        return OpenAIOkHttpClient.builder()
                .apiKey(props.getKey())
                .baseUrl(props.getBaseUrl())
                .build();
    }
}
