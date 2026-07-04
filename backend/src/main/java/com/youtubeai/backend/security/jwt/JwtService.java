package com.youtubeai.backend.security.jwt;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.youtubeai.backend.security.user.CustomUserDetails;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class JwtService {

    private static final String HMAC_SHA256 = "HmacSHA256";
    private static final String TOKEN_TYPE = "JWT";
    private static final Base64.Encoder BASE64_URL_ENCODER = Base64.getUrlEncoder().withoutPadding();
    private static final Base64.Decoder BASE64_URL_DECODER = Base64.getUrlDecoder();
    private static final TypeReference<Map<String, Object>> CLAIMS_TYPE = new TypeReference<>() {
    };

    private final ObjectMapper objectMapper;
    private final byte[] signingKey;
    private final long expirationMillis;

    public JwtService(
            ObjectMapper objectMapper,
            @Value("${security.jwt.secret}") String secret,
            @Value("${security.jwt.expiration-ms}") long expirationMillis
    ) {
        this.objectMapper = objectMapper;
        this.signingKey = secret.getBytes(StandardCharsets.UTF_8);
        this.expirationMillis = expirationMillis;
    }

    public String generateToken(UserDetails userDetails) {
        Instant issuedAt = Instant.now();
        Instant expiration = issuedAt.plusMillis(expirationMillis);

        Map<String, Object> claims = new LinkedHashMap<>();
        claims.put("sub", userDetails.getUsername());
        claims.put("iat", issuedAt.getEpochSecond());
        claims.put("exp", expiration.getEpochSecond());
        claims.put("authorities", userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .toList());

        if (userDetails instanceof CustomUserDetails customUserDetails) {
            claims.put("userId", customUserDetails.getId().toString());
            claims.put("fullName", customUserDetails.getFullName());
        }

        return encodeToken(claims);
    }

    public boolean validateToken(String token) {
        try {
            Map<String, Object> claims = extractClaims(token);
            return !isTokenExpired(claims);
        } catch (RuntimeException exception) {
            return false;
        }
    }

    public boolean validateToken(String token, UserDetails userDetails) {
        String username = extractUsername(token);
        return username.equals(userDetails.getUsername()) && validateToken(token);
    }

    public String extractUsername(String token) {
        return String.valueOf(extractClaims(token).get("sub"));
    }

    public Instant extractExpiration(String token) {
        return Instant.ofEpochSecond(asLong(extractClaims(token).get("exp")));
    }

    private String encodeToken(Map<String, Object> claims) {
        try {
            Map<String, Object> header = Map.of(
                    "alg", "HS256",
                    "typ", TOKEN_TYPE
            );

            String encodedHeader = encodeJson(header);
            String encodedPayload = encodeJson(claims);
            String unsignedToken = encodedHeader + "." + encodedPayload;
            return unsignedToken + "." + sign(unsignedToken);
        } catch (Exception exception) {
            throw new IllegalStateException("Unable to generate JWT", exception);
        }
    }

    private Map<String, Object> extractClaims(String token) {
        String[] tokenParts = splitToken(token);
        verifySignature(tokenParts[0], tokenParts[1], tokenParts[2]);

        try {
            byte[] payload = BASE64_URL_DECODER.decode(tokenParts[1]);
            return objectMapper.readValue(payload, CLAIMS_TYPE);
        } catch (Exception exception) {
            throw new IllegalArgumentException("Invalid JWT payload", exception);
        }
    }

    private void verifySignature(String encodedHeader, String encodedPayload, String tokenSignature) {
        String unsignedToken = encodedHeader + "." + encodedPayload;
        String expectedSignature = sign(unsignedToken);

        if (!constantTimeEquals(expectedSignature, tokenSignature)) {
            throw new IllegalArgumentException("Invalid JWT signature");
        }
    }

    private String[] splitToken(String token) {
        if (token == null || token.isBlank()) {
            throw new IllegalArgumentException("JWT is missing");
        }

        String[] tokenParts = token.split("\\.");
        if (tokenParts.length != 3) {
            throw new IllegalArgumentException("JWT must contain header, payload, and signature");
        }
        return tokenParts;
    }

    private boolean isTokenExpired(Map<String, Object> claims) {
        return extractExpirationFromClaims(claims).isBefore(Instant.now());
    }

    private Instant extractExpirationFromClaims(Map<String, Object> claims) {
        return Instant.ofEpochSecond(asLong(claims.get("exp")));
    }

    private long asLong(Object value) {
        if (value instanceof Number number) {
            return number.longValue();
        }
        return Long.parseLong(String.valueOf(value));
    }

    private String encodeJson(Map<String, Object> value) throws Exception {
        return BASE64_URL_ENCODER.encodeToString(objectMapper.writeValueAsBytes(value));
    }

    private String sign(String value) {
        try {
            Mac mac = Mac.getInstance(HMAC_SHA256);
            mac.init(new SecretKeySpec(signingKey, HMAC_SHA256));
            return BASE64_URL_ENCODER.encodeToString(mac.doFinal(value.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception exception) {
            throw new IllegalStateException("Unable to sign JWT", exception);
        }
    }

    private boolean constantTimeEquals(String first, String second) {
        return MessageDigestSupport.constantTimeEquals(
                first.getBytes(StandardCharsets.UTF_8),
                second.getBytes(StandardCharsets.UTF_8)
        );
    }

    private static final class MessageDigestSupport {

        private MessageDigestSupport() {
        }

        private static boolean constantTimeEquals(byte[] first, byte[] second) {
            if (first.length != second.length) {
                return false;
            }

            int result = 0;
            for (int index = 0; index < first.length; index++) {
                result |= first[index] ^ second[index];
            }
            return result == 0;
        }
    }
}
