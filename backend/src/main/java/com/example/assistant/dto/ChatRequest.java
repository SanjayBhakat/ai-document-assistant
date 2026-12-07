package com.example.assistant.dto;

import jakarta.validation.constraints.NotBlank;

public record ChatRequest(@NotBlank String question) {}
