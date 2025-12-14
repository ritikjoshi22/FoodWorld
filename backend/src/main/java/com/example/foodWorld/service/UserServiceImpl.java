package com.example.foodWorld.service;

import com.example.foodWorld.dto.LoginRequest;
import com.example.foodWorld.dto.RegisterRequest;
import com.example.foodWorld.exception.BadRequestException;
import com.example.foodWorld.exception.UnauthorizedException;
import com.example.foodWorld.model.Cart;
import com.example.foodWorld.model.Role;
import com.example.foodWorld.model.User;
import com.example.foodWorld.model.enums.UserRole;
import com.example.foodWorld.repo.RoleRepository;
import com.example.foodWorld.repo.UserRepository;
import com.example.foodWorld.response.AuthResponse;
import com.example.foodWorld.response.UserResponse;
import com.example.foodWorld.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Set;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already exists");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setPhoneNumber(request.getPhoneNumber());

        Set<Role> roles = new HashSet<>();
        Role userRole = roleRepository.findByName(UserRole.USER)
                .orElseThrow(() -> new BadRequestException("User role not found"));
        roles.add(userRole);
        user.setRoles(roles);

        // Create cart for user
        Cart cart = new Cart();
        cart.setUser(user);
        user.setCart(cart);

        user = userRepository.save(user);

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        String token = tokenProvider.generateToken(authentication);
        String role = user.getRoles().stream()
                .findFirst()
                .map(r -> r.getName().name())
                .orElse("USER");

        return new AuthResponse(token, "Bearer", user.getId(), user.getEmail(),
                user.getFirstName(), user.getLastName(), role);
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

            SecurityContextHolder.getContext().setAuthentication(authentication);
            String token = tokenProvider.generateToken(authentication);

            User user = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new UnauthorizedException("User not found"));

            String role = user.getRoles().stream()
                    .findFirst()
                    .map(r -> r.getName().name())
                    .orElse("USER");

            return new AuthResponse(token, "Bearer", user.getId(), user.getEmail(),
                    user.getFirstName(), user.getLastName(), role);
        } catch (Exception e) {
            throw new UnauthorizedException("Invalid email or password");
        }
    }

    @Override
    public UserResponse getCurrentUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User not found"));
        return UserResponse.from(user);
    }
}

