package com.rawhair.export.product;

import java.util.List;

public record ProductResponse(
        String slug,
        String name,
        ProductCategory category,
        String texture,
        String origin,
        String lengths,
        String colors,
        String minOrder,
        String description,
        String image,
        boolean featured,
        List<String> highlights) {

    static ProductResponse from(Product p) {
        return new ProductResponse(p.getSlug(), p.getName(), p.getCategory(), p.getTexture(), p.getOrigin(),
                p.getLengths(), p.getColors(), p.getMinOrder(), p.getDescription(), p.getImage(), p.isFeatured(),
                List.copyOf(p.getHighlights()));
    }
}
