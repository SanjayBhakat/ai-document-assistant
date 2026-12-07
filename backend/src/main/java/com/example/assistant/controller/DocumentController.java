package com.example.assistant.controller;

import com.example.assistant.dto.UploadResponse;
import com.example.assistant.service.DocumentService;
import java.io.IOException;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {
	private final DocumentService documentService;
	public DocumentController(DocumentService documentService) { this.documentService = documentService; }

	@PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public UploadResponse upload(@RequestPart("file") MultipartFile file) throws IOException {
		return documentService.indexPdf(file);
	}
}
