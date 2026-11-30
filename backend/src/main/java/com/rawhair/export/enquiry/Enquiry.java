package com.rawhair.export.enquiry;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.OffsetDateTime;

@Entity
@Table(name = "enquiries")
public class Enquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String reference;

    @Column(nullable = false, length = 120)
    private String name;

    @Column(nullable = false, length = 160)
    private String email;

    @Column(length = 40)
    private String phone;

    @Column(length = 160)
    private String company;

    @Column(nullable = false, length = 80)
    private String country;

    @Column(name = "product_interest", length = 160)
    private String productInterest;

    @Column(length = 80)
    private String quantity;

    @Column(nullable = false, length = 4000)
    private String message;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private EnquiryStatus status = EnquiryStatus.NEW;

    @Column(name = "created_at", nullable = false)
    private OffsetDateTime createdAt;

    protected Enquiry() {
    }

    public Enquiry(String reference, String name, String email, String phone, String company, String country,
            String productInterest, String quantity, String message, OffsetDateTime createdAt) {
        this.reference = reference;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.company = company;
        this.country = country;
        this.productInterest = productInterest;
        this.quantity = quantity;
        this.message = message;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public String getReference() { return reference; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public String getCompany() { return company; }
    public String getCountry() { return country; }
    public String getProductInterest() { return productInterest; }
    public String getQuantity() { return quantity; }
    public String getMessage() { return message; }
    public EnquiryStatus getStatus() { return status; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
}
