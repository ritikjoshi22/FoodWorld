package com.example.foodWorld.controller;

import com.example.foodWorld.dto.ReviewRequest;
import com.example.foodWorld.response.ApiResponse;
import com.example.foodWorld.response.ReviewResponse;
import com.example.foodWorld.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @PostMapping
    public ResponseEntity<ApiResponse<ReviewResponse>> createReview(
            Authentication authentication,
            @Valid @RequestBody ReviewRequest request) {
        ReviewResponse review = reviewService.createReview(authentication.getName(), request);
        return ResponseEntity.ok(ApiResponse.success("Review created successfully", review));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ReviewResponse>> updateReview(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody ReviewRequest request) {
        ReviewResponse review = reviewService.updateReview(authentication.getName(), id, request);
        return ResponseEntity.ok(ApiResponse.success("Review updated successfully", review));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Object>> deleteReview(
            Authentication authentication,
            @PathVariable Long id) {
        reviewService.deleteReview(authentication.getName(), id);
        return ResponseEntity.ok(ApiResponse.success("Review deleted successfully", null));
    }

    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<ApiResponse<List<ReviewResponse>>> getReviewsByRestaurant(
            @PathVariable Long restaurantId) {
        List<ReviewResponse> reviews = reviewService.getReviewsByRestaurant(restaurantId);
        return ResponseEntity.ok(ApiResponse.success(reviews));
    }

    @GetMapping("/menu-item/{menuItemId}")
    public ResponseEntity<ApiResponse<List<ReviewResponse>>> getReviewsByMenuItem(
            @PathVariable Long menuItemId) {
        List<ReviewResponse> reviews = reviewService.getReviewsByMenuItem(menuItemId);
        return ResponseEntity.ok(ApiResponse.success(reviews));
    }

    @GetMapping("/my-reviews")
    public ResponseEntity<ApiResponse<List<ReviewResponse>>> getUserReviews(Authentication authentication) {
        List<ReviewResponse> reviews = reviewService.getUserReviews(authentication.getName());
        return ResponseEntity.ok(ApiResponse.success(reviews));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ReviewResponse>> getReviewById(@PathVariable Long id) {
        ReviewResponse review = reviewService.getReviewById(id);
        return ResponseEntity.ok(ApiResponse.success(review));
    }
}
