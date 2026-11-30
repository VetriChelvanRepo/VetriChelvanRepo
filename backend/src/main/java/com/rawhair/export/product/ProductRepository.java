package com.rawhair.export.product;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByActiveTrueOrderBySortOrderAsc();

    List<Product> findByActiveTrueAndCategoryOrderBySortOrderAsc(ProductCategory category);

    Optional<Product> findBySlugAndActiveTrue(String slug);
}
