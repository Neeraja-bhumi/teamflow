
package com.teamflow.teamflow_backend.controller;

import java.util.Map;

import com.teamflow.teamflow_backend.security.JwtService;
import com.teamflow.teamflow_backend.dto.RegisterRequest;
import com.teamflow.teamflow_backend.dto.LoginRequest;
import com.teamflow.teamflow_backend.entity.User;
import com.teamflow.teamflow_backend.service.UserService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final JwtService jwtService;

    public UserController(UserService userService, JwtService jwtService) {
        this.userService = userService;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> registerUser(
            @Valid @RequestBody RegisterRequest registerRequest) {

        User user = new User();
        user.setFullName(registerRequest.getFullName());
        user.setEmail(registerRequest.getEmail());
        user.setPasswordHash(registerRequest.getPassword());

        User registeredUser = userService.registerUser(user);

        Map<String, String> response = Map.of(
                "message", "User registered successfully!",
                "email", registeredUser.getEmail()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> loginUser(
            @Valid @RequestBody LoginRequest loginRequest) {

        User user = userService.loginUser(
                loginRequest.getEmail(),
                loginRequest.getPassword()
        );

        String token = jwtService.generateToken(user.getEmail());

        Map<String, String> response = Map.of(
                "message", "Login successful!",
                "email", user.getEmail(),
                "role", user.getRole(),
                "token", token
        );

        return ResponseEntity.ok(response);
    }

    @GetMapping("/search")
    public ResponseEntity<Map<String, Object>> searchUser(
            @RequestParam String email) {

        User user = userService.findUserByEmail(email);

        Map<String, Object> response = Map.of(
                "userId", user.getId(),
                "fullName", user.getFullName(),
                "email", user.getEmail()
        );

        return ResponseEntity.ok(response);
    }
}
