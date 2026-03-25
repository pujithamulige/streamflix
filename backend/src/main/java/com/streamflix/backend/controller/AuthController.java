package com.streamflix.backend.controller;

import com.streamflix.backend.model.User;
import com.streamflix.backend.repository.UserRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // Manual constructor instead of @RequiredArgsConstructor
    public AuthController(UserRepository userRepository,
                          PasswordEncoder passwordEncoder) {
        this.userRepository  = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // ── REGISTER ──────────────────────────────────────────────
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req,
                                      HttpSession session) {

        if (userRepository.existsByUsername(req.getUsername())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Username already taken"));
        }

        if (userRepository.existsByEmail(req.getEmail())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Email already registered"));
        }

        User user = new User();
        user.setName(req.getName());
        user.setUsername(req.getUsername().toLowerCase().trim());
        user.setEmail(req.getEmail().toLowerCase().trim());
        user.setPassword(passwordEncoder.encode(req.getPassword()));
        user.setRole(User.Role.USER);
        userRepository.save(user);

        session.setAttribute("userId",   user.getId());
        session.setAttribute("username", user.getUsername());
        session.setAttribute("name",     user.getName());
        session.setAttribute("email",    user.getEmail());
        session.setAttribute("role",     user.getRole().name());

        return ResponseEntity.ok(new AuthResponse(
            user.getRole().name(),
            user.getName(),
            user.getUsername(),
            user.getEmail()
        ));
    }

    // ── LOGIN ──────────────────────────────────────────────────
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req,
                                   HttpSession session) {

        User user = userRepository
                .findByUsernameOrEmail(req.getIdentifier().toLowerCase().trim())
                .orElse(null);

        if (user == null || !passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            return ResponseEntity.status(401)
                    .body(Map.of("error", "Invalid username/email or password"));
        }

        session.setAttribute("userId",   user.getId());
        session.setAttribute("username", user.getUsername());
        session.setAttribute("name",     user.getName());
        session.setAttribute("email",    user.getEmail());
        session.setAttribute("role",     user.getRole().name());

        return ResponseEntity.ok(new AuthResponse(
            user.getRole().name(),
            user.getName(),
            user.getUsername(),
            user.getEmail()
        ));
    }

    // ── LOGOUT ────────────────────────────────────────────────
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(Map.of("message", "Logged out"));
    }

    // ── ME (check session on app load) ────────────────────────
    @GetMapping("/me")
    public ResponseEntity<?> me(HttpSession session) {
        String role = (String) session.getAttribute("role");
        if (role == null) {
            return ResponseEntity.status(401).body(Map.of("error", "Not logged in"));
        }
        return ResponseEntity.ok(new AuthResponse(
            role,
            (String) session.getAttribute("name"),
            (String) session.getAttribute("username"),
            (String) session.getAttribute("email")
        ));
    }
    // TEMPORARY — delete after first run
@GetMapping("/setup")
public ResponseEntity<?> setup() {
    // Delete existing admin if any
    userRepository.findByUsername("admin").ifPresent(userRepository::delete);
    userRepository.findByUsername("user").ifPresent(userRepository::delete);

    // Create admin with freshly encoded password
    User admin = new User();
    admin.setName("Admin");
    admin.setUsername("admin");
    admin.setEmail("admin@streamflix.com");
    admin.setPassword(passwordEncoder.encode("admin123"));
    admin.setRole(User.Role.ADMIN);
    userRepository.save(admin);

    // Create test user
    User user = new User();
    user.setName("Test User");
    user.setUsername("user");
    user.setEmail("user@streamflix.com");
    user.setPassword(passwordEncoder.encode("user123"));
    user.setRole(User.Role.USER);
    userRepository.save(user);

    return ResponseEntity.ok(Map.of("message", "Admin and user created successfully"));
}

    // ── DTOs — plain Java, no Lombok ─────────────────────────

    static class RegisterRequest {
        private String name;
        private String username;
        private String email;
        private String password;

        public String getName()     { return name; }
        public String getUsername() { return username; }
        public String getEmail()    { return email; }
        public String getPassword() { return password; }
    }

    static class LoginRequest {
        private String identifier;
        private String password;

        public String getIdentifier() { return identifier; }
        public String getPassword()   { return password; }
    }

    static class AuthResponse {
        private final String role;
        private final String name;
        private final String username;
        private final String email;

        public AuthResponse(String role, String name, String username, String email) {
            this.role     = role;
            this.name     = name;
            this.username = username;
            this.email    = email;
        }

        public String getRole()     { return role; }
        public String getName()     { return name; }
        public String getUsername() { return username; }
        public String getEmail()    { return email; }
    }
}