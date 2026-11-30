package com.rawhair.export.enquiry;

import java.security.SecureRandom;
import java.time.Clock;
import java.time.OffsetDateTime;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EnquiryService {

    private static final Logger log = LoggerFactory.getLogger(EnquiryService.class);
    private static final char[] ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".toCharArray();

    private final EnquiryRepository repository;
    private final Clock clock;
    private final SecureRandom random = new SecureRandom();

    public EnquiryService(EnquiryRepository repository, Clock clock) {
        this.repository = repository;
        this.clock = clock;
    }

    @Transactional
    public EnquiryResponse submit(EnquiryRequest request) {
        OffsetDateTime now = OffsetDateTime.now(clock);
        String reference = newReference();
        if (request.website() != null && !request.website().isBlank()) {
            log.info("Discarded enquiry flagged by honeypot");
            return new EnquiryResponse(reference, now);
        }
        Enquiry saved = repository.save(new Enquiry(reference, request.name().trim(), request.email().trim(),
                blankToNull(request.phone()), blankToNull(request.company()), request.country().trim(),
                blankToNull(request.productInterest()), blankToNull(request.quantity()), request.message().trim(),
                now));
        log.info("New enquiry {} from {}", saved.getReference(), saved.getCountry());
        return new EnquiryResponse(saved.getReference(), saved.getCreatedAt());
    }

    private String newReference() {
        StringBuilder sb = new StringBuilder("ENQ-");
        for (int i = 0; i < 8; i++) {
            sb.append(ALPHABET[random.nextInt(ALPHABET.length)]);
        }
        return sb.toString();
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
