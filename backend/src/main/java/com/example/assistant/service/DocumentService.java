package com.example.assistant.service;

import com.example.assistant.dto.UploadResponse;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class DocumentService {
	private static final int MAX_FILE_BYTES = 20 * 1024 * 1024;
	private static final int CHUNK_SIZE = 1200;
	private static final int CHUNK_OVERLAP = 180;
	private final VectorStore vectorStore;

	public DocumentService(VectorStore vectorStore) {
		this.vectorStore = vectorStore;
	}

	public UploadResponse indexPdf(MultipartFile file) throws IOException {
		if (file.isEmpty()) throw new IllegalArgumentException("Choose a PDF file to upload.");
		if (file.getSize() > MAX_FILE_BYTES) throw new IllegalArgumentException("PDF must be 20 MB or smaller.");
		String filename = file.getOriginalFilename() == null ? "document.pdf" : file.getOriginalFilename();
		if (!filename.toLowerCase().endsWith(".pdf")) throw new IllegalArgumentException("Only PDF files are supported.");

		UUID documentId = UUID.randomUUID();
		List<Document> chunks = new ArrayList<>();
		int pageCount;
		try (PDDocument pdf = Loader.loadPDF(file.getBytes())) {
			pageCount = pdf.getNumberOfPages();
			PDFTextStripper stripper = new PDFTextStripper();
			for (int page = 1; page <= pageCount; page++) {
				stripper.setStartPage(page);
				stripper.setEndPage(page);
				String text = stripper.getText(pdf).trim();
				for (int start = 0; start < text.length(); start += CHUNK_SIZE - CHUNK_OVERLAP) {
					String part = text.substring(start, Math.min(start + CHUNK_SIZE, text.length())).trim();
					if (part.isBlank()) continue;
					Map<String, Object> metadata = new HashMap<>();
					metadata.put("documentId", documentId.toString());
					metadata.put("filename", filename);
					metadata.put("page", page);
					chunks.add(new Document(part, metadata));
					if (start + CHUNK_SIZE >= text.length()) break;
				}
			}
		}
		if (chunks.isEmpty()) throw new IllegalArgumentException("No readable text was found. Scanned PDFs need OCR before upload.");
		vectorStore.add(chunks);
		return new UploadResponse(documentId, filename, pageCount, chunks.size(), "PDF indexed and ready for questions.");
	}
}
