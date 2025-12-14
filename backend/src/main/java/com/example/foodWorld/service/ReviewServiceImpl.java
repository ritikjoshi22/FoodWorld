package com.example.foodWorld.service;

import com.example.foodWorld.dto.ReviewRequest;
import com.example.foodWorld.exception.BadRequestException;
import com.example.foodWorld.exception.ResourceNotFoundException;
import com.example.foodWorld.model.MenuItem;
import com.example.foodWorld.model.Restaurant;
import com.example.foodWorld.model.Review;
import com.example.foodWorld.model.User;
import com.example.foodWorld.repo.MenuItemRepository;
import com.example.foodWorld.repo.RestaurantRepository;
import com.example.foodWorld.repo.ReviewRepository;
import com.example.foodWorld.repo.UserRepository;
import com.example.foodWorld.response.ReviewResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReviewServiceImpl implements ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Override
    @Transactional
    public ReviewResponse createReview(String userEmail, ReviewRequest request) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Restaurant restaurant = restaurantRepository.findById(request.getRestaurantId())
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found"));

        // Check if user already reviewed this restaurant
        if (request.getMenuItemId() == null) {
            if (reviewRepository.findByUserIdAndRestaurantId(user.getId(), request.getRestaurantId()).isPresent()) {
                throw new BadRequestException("You have already reviewed this restaurant");
            }
        } else {
            MenuItem menuItem = menuItemRepository.findById(request.getMenuItemId())
                    .orElseThrow(() -> new ResourceNotFoundException("Menu item not found"));

            if (!menuItem.getRestaurant().getId().equals(request.getRestaurantId())) {
                throw new BadRequestException("Menu item does not belong to this restaurant");
            }

            if (reviewRepository.findByUserIdAndMenuItemId(user.getId(), request.getMenuItemId()).isPresent()) {
                throw new BadRequestException("You have already reviewed this menu item");
            }
        }

        Review review = new Review();
        review.setUser(user);
        review.setRestaurant(restaurant);
        review.setRating(request.getRating());
        review.setComment(request.getComment());

        if (request.getMenuItemId() != null) {
            MenuItem menuItem = menuItemRepository.findById(request.getMenuItemId())
                    .orElseThrow(() -> new ResourceNotFoundException("Menu item not found"));
            review.setMenuItem(menuItem);
        }

        review = reviewRepository.save(review);
        return ReviewResponse.from(review);
    }

    @Override
    @Transactional
    public ReviewResponse updateReview(String userEmail, Long reviewId, ReviewRequest request) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

        if (!review.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("You can only update your own reviews");
        }

        review.setRating(request.getRating());
        review.setComment(request.getComment());

        review = reviewRepository.save(review);
        return ReviewResponse.from(review);
    }

    @Override
    @Transactional
    public void deleteReview(String userEmail, Long reviewId) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

        if (!review.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("You can only delete your own reviews");
        }

        reviewRepository.delete(review);
    }

    @Override
    public List<ReviewResponse> getReviewsByRestaurant(Long restaurantId) {
        restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found"));

        return reviewRepository.findByRestaurantId(restaurantId).stream()
                .map(ReviewResponse::from)
                .collect(Collectors.toList());
    }

    @Override
    public List<ReviewResponse> getReviewsByMenuItem(Long menuItemId) {
        menuItemRepository.findById(menuItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Menu item not found"));

        return reviewRepository.findByMenuItemId(menuItemId).stream()
                .map(ReviewResponse::from)
                .collect(Collectors.toList());
    }

    @Override
    public List<ReviewResponse> getUserReviews(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return reviewRepository.findByUserId(user.getId()).stream()
                .map(ReviewResponse::from)
                .collect(Collectors.toList());
    }

    @Override
    public ReviewResponse getReviewById(Long reviewId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));
        return ReviewResponse.from(review);
    }
}

