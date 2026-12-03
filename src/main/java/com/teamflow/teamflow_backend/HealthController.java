
package com.teamflow.teamflow_backend;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    @GetMapping("/api/health")
    public Map<String, String> health() {
        return Map.of("message", "TeamFlow backend is running!");
    }

    @GetMapping("/api/protected")
    public Map<String, String> protectedEndpoint() {
        return Map.of(
          "message", "You have accessed a protected endpoint!",
          "status", "Authenticated"
    );
}

}
