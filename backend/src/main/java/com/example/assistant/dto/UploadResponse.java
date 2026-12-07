package com.example.assistant.dto;

import java.util.UUID;

public record UploadResponse(UUID documentId, String filename, int pages, int chunks, String message) {}
