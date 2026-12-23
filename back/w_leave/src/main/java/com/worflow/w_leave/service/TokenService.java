package com.worflow.w_leave.service;

import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.stereotype.Service;
import java.time.*;

@Service
public class TokenService {
    private final JwtEncoder encoder;

    public TokenService(JwtEncoder encoder) {
        this.encoder = encoder;
    }

    public String create(String user, String role) {
        var claims = JwtClaimsSet.builder()
                .subject(user)
                .claim("role", role)
                .issuedAt(Instant.now())
                .expiresAt(Instant.now().plus(Duration.ofHours(8)))
                .build();
        var header = JwsHeader.with(MacAlgorithm.HS256).build();
        return encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
    }
}