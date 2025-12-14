package com.example.foodWorld.repo;

import com.example.foodWorld.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByRestaurantId(Long restaurantId);
    List<Review> findByMenuItemId(Long menuItemId);
    List<Review> findByUserId(Long userId);
    Optional<Review> findByUserIdAndRestaurantId(Long userId, Long restaurantId);
    Optional<Review> findByUserIdAndMenuItemId(Long userId, Long menuItemId);
}

