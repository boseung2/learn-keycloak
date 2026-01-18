package com.example.keycloak.web;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ApiController {

    @GetMapping("/")
    public Map<String, Object> home() {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", "ok");
        body.put("message", "public endpoint");
        return body;
    }

    @GetMapping("/api/secure")
    public Map<String, Object> secure(Authentication authentication) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", "ok");
        body.put("message", "secure endpoint");
        body.put("principal", authentication.getName());
        return body;
    }

    @GetMapping("/api/user")
    public Map<String, Object> user(Authentication authentication) {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", "ok");
        body.put("name", authentication.getName());

        Object principal = authentication.getPrincipal();
        if (principal instanceof OidcUser oidcUser) {
            body.put("type", "oidc");
            body.put("claims", oidcUser.getClaims());
        } else if (principal instanceof Jwt jwt) {
            body.put("type", "jwt");
            body.put("claims", jwt.getClaims());
        } else {
            body.put("type", principal.getClass().getSimpleName());
        }

        return body;
    }
}
