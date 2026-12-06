package com.raju.aisqlgenerator.Service;

import java.util.Date;
import java.util.function.Function;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService 
{
	
	@Value("${jwt.secret}")
	private String secret;

	private SecretKey getSigningKey() {
	    byte[] keyBytes = Decoders.BASE64.decode(secret);
	    return Keys.hmacShaKeyFor(keyBytes);
	}
	
	public String generateToken(String email) {

	    return Jwts.builder()
	            .subject(email)
	            .issuedAt(new Date())
	            .expiration(new Date(System.currentTimeMillis() + 86400000))
	            .signWith(getSigningKey())
	            .compact();
	}
	public String extractEmail(String token) {

	    return Jwts.parser()
	            .verifyWith(getSigningKey())
	            .build()
	            .parseSignedClaims(token)
	            .getPayload()
	            .getSubject();
	}
	public boolean isTokenValid(String token,UserDetails userDetails)
	{
		String email=extractEmail(token);
		
		return email.equals(userDetails.getUsername()) && !isTokenExpired(token);
	}
	private boolean isTokenExpired(String token) {
	    return extractExpiration(token).before(new Date());
	}

	private Date extractExpiration(String token) {

	    return extractClaim(token, Claims::getExpiration);
	}
	private <T> T extractClaim(
	        String token,
	        Function<Claims, T> claimsResolver) {

	    Claims claims = Jwts.parser()
	            .verifyWith(getSigningKey())
	            .build()
	            .parseSignedClaims(token)
	            .getPayload();

	    return claimsResolver.apply(claims);
	}
}
