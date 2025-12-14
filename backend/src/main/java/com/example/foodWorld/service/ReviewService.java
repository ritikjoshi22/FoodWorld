package com.example.foodWorld.service;

import com.example.foodWorld.dto.ReviewRequest;
import com.example.foodWorld.response.ReviewResponse;

import java.util.List;

public interface ReviewService {
    ReviewResponse createReview(String userEmail, ReviewRequest request);
    ReviewResponse updateReview(String userEmail, Long reviewId, ReviewRequest request);
    void deleteReview(String userEmail, Long reviewId);
    List<ReviewResponse> getReviewsByRestaurant(Long restaurantId);
    List<ReviewResponse> getReviewsByMenuItem(Long menuItemId);
    List<ReviewResponse> getUserReviews(String userEmail);
    ReviewResponse getReviewById(Long reviewId);
}

