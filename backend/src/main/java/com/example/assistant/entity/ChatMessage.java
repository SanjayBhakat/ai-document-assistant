package com.example.assistant.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "chat_messages")
public class ChatMessage {
	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private UUID id;

	@Column(nullable = false, length = 4000)
	private String question;

	@Column(nullable = false, columnDefinition = "text")
	private String answer;

	@Column(nullable = false)
	private Instant createdAt;

	protected ChatMessage() {}

	public ChatMessage(String question, String answer) {
		this.question = question;
		this.answer = answer;
		this.createdAt = Instant.now();
	}

	public UUID getId() { return id; }
	public String getQuestion() { return question; }
	public String getAnswer() { return answer; }
	public Instant getCreatedAt() { return createdAt; }
}
