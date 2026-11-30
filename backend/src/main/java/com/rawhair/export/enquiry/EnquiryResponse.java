package com.rawhair.export.enquiry;

import java.time.OffsetDateTime;

public record EnquiryResponse(String reference, OffsetDateTime receivedAt) {
}
