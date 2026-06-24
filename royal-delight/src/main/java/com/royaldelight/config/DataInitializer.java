package com.royaldelight.config;

import com.royaldelight.model.Product;
import com.royaldelight.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final ProductRepository productRepository;
    
    @Override
    public void run(String... args) {
        if (productRepository.count() == 0) {
            productRepository.save(createProduct("Royal Biryani", "Aromatic basmati rice cooked with premium spices and tender meat", 
                new BigDecimal("299.00"), new BigDecimal("40.00"), "Main Course", "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400"));
            
            productRepository.save(createProduct("Butter Chicken", "Creamy tomato-based curry with tender chicken pieces", 
                new BigDecimal("349.00"), new BigDecimal("40.00"), "Main Course", "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400"));
            
            productRepository.save(createProduct("Paneer Tikka", "Grilled cottage cheese with spices and herbs", 
                new BigDecimal("249.00"), new BigDecimal("30.00"), "Starter", "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400"));
            
            productRepository.save(createProduct("Royal Thali", "Complete meal with 8 items including dessert", 
                new BigDecimal("499.00"), new BigDecimal("50.00"), "Combo", "https://images.unsplash.com/photo-1546833998-877b37c2e5c4?w=400"));
            
            productRepository.save(createProduct("Gulab Jamun", "Soft milk dumplings soaked in rose-flavored sugar syrup", 
                new BigDecimal("99.00"), new BigDecimal("20.00"), "Dessert", "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400"));
            
            productRepository.save(createProduct("Masala Dosa", "Crispy rice crepe filled with spiced potato masala", 
                new BigDecimal("149.00"), new BigDecimal("25.00"), "Breakfast", "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400"));
            
            productRepository.save(createProduct("Tandoori Platter", "Assorted tandoori items with mint chutney", 
                new BigDecimal("399.00"), new BigDecimal("40.00"), "Starter", "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400"));
            
            productRepository.save(createProduct("Chocolate Lava Cake", "Warm chocolate cake with molten center", 
                new BigDecimal("179.00"), new BigDecimal("25.00"), "Dessert", "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400"));
            
            productRepository.save(createProduct("Fresh Lime Soda", "Refreshing lime drink with mint", 
                new BigDecimal("79.00"), new BigDecimal("15.00"), "Beverage", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400"));
            
            productRepository.save(createProduct("Royal Falooda", "Premium falooda with rose syrup and ice cream", 
                new BigDecimal("129.00"), new BigDecimal("20.00"), "Beverage", "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400"));
            
            productRepository.save(createProduct("Dal Makhani", "Creamy black lentils slow-cooked overnight", 
                new BigDecimal("199.00"), new BigDecimal("30.00"), "Main Course", "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400"));
            
            productRepository.save(createProduct("Naan Basket", "Assorted naan breads - butter, garlic, cheese", 
                new BigDecimal("149.00"), new BigDecimal("25.00"), "Bread", "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400"));
        }
    }
    
    private Product createProduct(String name, String description, BigDecimal price, 
                                   BigDecimal deliveryPrice, String category, String imageUrl) {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setPrice(price);
        product.setDeliveryPrice(deliveryPrice);
        product.setCategory(category);
        product.setImageUrl(imageUrl);
        product.setIsAvailable(true);
        return product;
    }
}