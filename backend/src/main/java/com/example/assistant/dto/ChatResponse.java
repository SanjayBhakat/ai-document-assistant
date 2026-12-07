package com.example.assistant.dto;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record ChatResponse(UUID conversationId, String answer, List<SourceReference> sources, Instant createdAt) {}
