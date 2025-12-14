package com.example.foodWorld.config;

import com.example.foodWorld.model.Role;
import com.example.foodWorld.model.enums.UserRole;
import com.example.foodWorld.repo.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private RoleRepository roleRepository;

    @Override
    public void run(String... args) throws Exception {
        // Initialize roles if they don't exist
        if (roleRepository.findByName(UserRole.USER).isEmpty()) {
            Role userRole = new Role();
            userRole.setName(UserRole.USER);
            roleRepository.save(userRole);
        }

        if (roleRepository.findByName(UserRole.ADMIN).isEmpty()) {
            Role adminRole = new Role();
            adminRole.setName(UserRole.ADMIN);
            roleRepository.save(adminRole);
        }
    }
}

