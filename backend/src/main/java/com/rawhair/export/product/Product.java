package com.rawhair.export.product;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 120)
    private String slug;

    @Column(nullable = false, length = 160)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ProductCategory category;

    @Column(nullable = false, length = 120)
    private String texture;

    @Column(nullable = false, length = 160)
    private String origin;

    @Column(nullable = false, length = 60)
    private String lengths;

    @Column(nullable = false, length = 160)
    private String colors;

    @Column(name = "min_order", nullable = false, length = 60)
    private String minOrder;

    @Column(nullable = false, length = 2000)
    private String description;

    @Column(nullable = false)
    private String image;

    @Column(nullable = false)
    private boolean featured;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;

    @Column(nullable = false)
    private boolean active = true;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "product_highlights", joinColumns = @JoinColumn(name = "product_id"))
    @OrderColumn(name = "position")
    @Column(name = "highlight", nullable = false, length = 160)
    private List<String> highlights = new ArrayList<>();

    protected Product() {
    }

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public String getName() { return name; }
    public ProductCategory getCategory() { return category; }
    public String getTexture() { return texture; }
    public String getOrigin() { return origin; }
    public String getLengths() { return lengths; }
    public String getColors() { return colors; }
    public String getMinOrder() { return minOrder; }
    public String getDescription() { return description; }
    public String getImage() { return image; }
    public boolean isFeatured() { return featured; }
    public int getSortOrder() { return sortOrder; }
    public boolean isActive() { return active; }
    public List<String> getHighlights() { return highlights; }
}
