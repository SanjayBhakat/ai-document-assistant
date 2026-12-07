package com.example.assistant.controller;

import com.example.assistant.dto.ChatRequest;
import com.example.assistant.dto.ChatResponse;
import com.example.assistant.service.ChatService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/chat")
public class ChatController {
	private final ChatService chatService;
	public ChatController(ChatService chatService) { this.chatService = chatService; }

	@PostMapping
	public ChatResponse ask(@Valid @RequestBody ChatRequest request) {
		return chatService.ask(request.question().trim());
	}
}
