package com.harshit.job.client;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.harshit.job.config.GroqProperties;
import com.harshit.job.exception.AiServiceException;
import com.openai.client.OpenAIClient;
import com.openai.models.chat.completions.ChatCompletion;
import com.openai.models.chat.completions.ChatCompletionCreateParams;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class GroqClient {

    private final OpenAIClient groqClient;
    private final GroqProperties props;
    private final ObjectMapper objectMapper;

    public String generateText(String systemInstruction, String prompt) {
        return callApi(systemInstruction, prompt, false, String.class);
    }

    public <T> T generateJson(String systemInstruction, String prompt, Class<T> responseType) {
        String jsonText = callApi(systemInstruction, prompt, true, String.class);
        try {
            return objectMapper.readValue(jsonText, responseType);
        } catch (Exception e) {
            log.error("Failed to parse Groq JSON response: {}", e.getMessage());
            throw new AiServiceException("AI returned invalid JSON. Please try again.");
        }
    }

    // ── private helpers ──────────────────────────────────────────────────────

    @SuppressWarnings("unchecked")
    private <T> T callApi(String systemInstruction, String prompt, boolean jsonMode, Class<T> returnType) {
        try {
            return (T) executeCompletion(props.getModel(), systemInstruction, prompt, jsonMode);
        } catch (Exception primaryEx) {
            String fallback = props.getFallbackModel();
            if (fallback != null && !fallback.isBlank() && !fallback.equalsIgnoreCase(props.getModel())) {
                log.warn("Primary AI model [{}] failed: {}. Retrying with fallback model [{}]...",
                        props.getModel(), primaryEx.getMessage(), fallback);
                try {
                    return (T) executeCompletion(fallback, systemInstruction, prompt, jsonMode);
                } catch (Exception fallbackEx) {
                    log.error("Fallback AI model [{}] also failed: {}", fallback, fallbackEx.getMessage());
                    throw new AiServiceException("Failed to get response from AI service: " + fallbackEx.getMessage());
                }
            }
            log.error("Error calling Groq API: {}", primaryEx.getMessage());
            throw new AiServiceException("Failed to get response from Groq: " + primaryEx.getMessage());
        }
    }

    private String executeCompletion(String modelName, String systemInstruction, String prompt, boolean jsonMode) {
        ChatCompletionCreateParams.Builder builder = ChatCompletionCreateParams.builder()
                .model(modelName)
                .maxCompletionTokens(props.getMaxOutputTokens())
                .temperature(props.getTemperature());

        if (systemInstruction != null && !systemInstruction.isBlank()) {
            builder.addSystemMessage(systemInstruction);
        }
        builder.addUserMessage(prompt);

        if (jsonMode) {
            builder.responseFormat(
                    com.openai.models.ResponseFormatJsonObject.builder().build()
            );
        }

        ChatCompletion completion = groqClient.chat().completions().create(builder.build());
        String text = completion.choices().get(0).message().content().orElse("");
        log.debug("Groq response received from model [{}], length: {}", modelName, text.length());
        return text;
    }
}

