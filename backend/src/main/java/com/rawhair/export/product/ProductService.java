package com.rawhair.export.product;

import com.rawhair.export.web.NotFoundException;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ProductService {

    private final ProductRepository repository;

    public ProductService(ProductRepository repository) {
        this.repository = repository;
    }

    public List<ProductResponse> list(ProductCategory category) {
        List<Product> products = category == null
                ? repository.findByActiveTrueOrderBySortOrderAsc()
                : repository.findByActiveTrueAndCategoryOrderBySortOrderAsc(category);
        return products.stream().map(ProductResponse::from).toList();
    }

    public ProductResponse get(String slug) {
        return repository.findBySlugAndActiveTrue(slug)
                .map(ProductResponse::from)
                .orElseThrow(() -> new NotFoundException("Product not found: " + slug));
    }
}
