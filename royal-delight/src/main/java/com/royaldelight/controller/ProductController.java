package com.royaldelight.controller;

import com.royaldelight.model.ApiResponseDTO;
import com.royaldelight.model.Product;
import com.royaldelight.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ProductController {
    
    private final ProductService productService;
    
    @GetMapping
    public ResponseEntity<ApiResponseDTO<List<Product>>> getAllProducts() {
        List<Product> products = productService.getAvailableProducts();
        return ResponseEntity.ok(ApiResponseDTO.success("Products retrieved successfully", products));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponseDTO<Product>> getProductById(@PathVariable Long id) {
        Product product = productService.getProductById(id);
        return ResponseEntity.ok(ApiResponseDTO.success("Product retrieved successfully", product));
    }
    
    @GetMapping("/search")
    public ResponseEntity<ApiResponseDTO<List<Product>>> searchProducts(@RequestParam String keyword) {
        List<Product> products = productService.searchProducts(keyword);
        return ResponseEntity.ok(ApiResponseDTO.success("Search results", products));
    }
    
    @PostMapping
    public ResponseEntity<ApiResponseDTO<Product>> createProduct(@RequestBody Product product) {
        Product created = productService.createProduct(product);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponseDTO.success("Product created successfully", created));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponseDTO<Product>> updateProduct(
            @PathVariable Long id, @RequestBody Product product) {
        Product updated = productService.updateProduct(id, product);
        return ResponseEntity.ok(ApiResponseDTO.success("Product updated successfully", updated));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponseDTO<Void>> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok(ApiResponseDTO.success("Product deleted successfully", null));
    }
}