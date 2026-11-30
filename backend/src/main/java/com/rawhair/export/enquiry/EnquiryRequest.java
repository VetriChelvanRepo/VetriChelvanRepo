package com.rawhair.export.enquiry;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record EnquiryRequest(
        @NotBlank @Size(max = 120) String name,
        @NotBlank @Email @Size(max = 160) String email,
        @Size(max = 40) String phone,
        @Size(max = 160) String company,
        @NotBlank @Size(max = 80) String country,
        @Size(max = 160) String productInterest,
        @Size(max = 80) String quantity,
        @NotBlank @Size(min = 10, max = 4000) String message,
        /* Honeypot field: humans never see it, so any value marks the submission as spam. */
        String website) {

    /* Trim before validation so padding can't satisfy the length limits. */
    public EnquiryRequest {
        name = strip(name);
        email = strip(email);
        phone = strip(phone);
        company = strip(company);
        country = strip(country);
        productInterest = strip(productInterest);
        quantity = strip(quantity);
        message = strip(message);
    }

    private static String strip(String value) {
        return value == null ? null : value.strip();
    }
}
