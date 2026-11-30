package com.rawhair.export;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.matchesPattern;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.rawhair.export.enquiry.EnquiryRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

@SpringBootTest
@ActiveProfiles("local")
class ApiIntegrationTests {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private EnquiryRepository enquiries;

    private MockMvc mvc;

    @BeforeEach
    void setUp() {
        mvc = MockMvcBuilders.webAppContextSetup(context).build();
        enquiries.deleteAll();
    }

    @Test
    void listsSeededProductsInOrder() throws Exception {
        mvc.perform(get("/api/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(9)))
                .andExpect(jsonPath("$[0].slug").value("raw-temple-straight"))
                .andExpect(jsonPath("$[0].highlights", hasSize(3)))
                .andExpect(jsonPath("$[0].featured").value(true));
    }

    @Test
    void filtersProductsByCategory() throws Exception {
        mvc.perform(get("/api/products").param("category", "WEFT"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)))
                .andExpect(jsonPath("$[*].category").value(org.hamcrest.Matchers.everyItem(
                        org.hamcrest.Matchers.is("WEFT"))));
    }

    @Test
    void returnsSingleProductOr404() throws Exception {
        mvc.perform(get("/api/products/hd-lace-frontal"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.category").value("FRONTAL"));
        mvc.perform(get("/api/products/unknown"))
                .andExpect(status().isNotFound());
    }

    @Test
    void storesValidEnquiry() throws Exception {
        String body = """
                {"name":"Amara Obi","email":"amara@example.com","country":"United Kingdom",
                 "productInterest":"Double Drawn Machine Weft","quantity":"50 bundles",
                 "message":"Please share your wholesale price list for 18-24 inch wefts."}
                """;
        mvc.perform(post("/api/enquiries").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.reference").value(matchesPattern("ENQ-[A-Z0-9]{8}")))
                .andExpect(jsonPath("$.receivedAt").exists());
        assertThat(enquiries.findAll()).singleElement()
                .satisfies(e -> assertThat(e.getEmail()).isEqualTo("amara@example.com"));
    }

    @Test
    void rejectsInvalidEnquiry() throws Exception {
        String body = """
                {"name":"","email":"not-an-email","country":"","message":"short"}
                """;
        mvc.perform(post("/api/enquiries").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.name").exists())
                .andExpect(jsonPath("$.errors.email").exists())
                .andExpect(jsonPath("$.errors.country").exists())
                .andExpect(jsonPath("$.errors.message").exists());
        assertThat(enquiries.count()).isZero();
    }

    @Test
    void rejectsMessageThatOnlyMeetsMinimumThroughPadding() throws Exception {
        String body = """
                {"name":"Amara","email":"amara@example.com","country":"UK","message":"   hi there    "}
                """;
        mvc.perform(post("/api/enquiries").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.message").exists());
        assertThat(enquiries.count()).isZero();
    }

    @Test
    void silentlyDropsHoneypotSubmissions() throws Exception {
        String body = """
                {"name":"Bot","email":"bot@example.com","country":"Nowhere",
                 "message":"Buy cheap things now at my site","website":"http://spam.example"}
                """;
        mvc.perform(post("/api/enquiries").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated());
        assertThat(enquiries.count()).isZero();
    }

    @Test
    void allowsConfiguredCorsOrigin() throws Exception {
        mvc.perform(options("/api/products")
                        .header("Origin", "http://localhost:4200")
                        .header("Access-Control-Request-Method", "GET"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:4200"));
    }
}
