package com.raju.aisqlgenerator.Service;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.raju.aisqlgenerator.DTO.LoginRequest;
import com.raju.aisqlgenerator.DTO.LoginResponse;
import com.raju.aisqlgenerator.DTO.RegisterRequest;
import com.raju.aisqlgenerator.DTO.UserResponse;
import com.raju.aisqlgenerator.Entity.User;
import com.raju.aisqlgenerator.UserRepository.UserRepo;
import com.raju.aisqlgenerator.exception.EmailAlreadyExistsException;

@Service
public class UserService 
{
	private final UserRepo userrepo;
	private  final PasswordEncoder passwordEncoder;
	private final JwtService jwtService;
	
	public UserService(UserRepo userrepo, PasswordEncoder passwordEncoder, JwtService jwtService) {
		super();
		this.userrepo = userrepo;
		this.passwordEncoder = passwordEncoder;
		this.jwtService = jwtService;
	}
	public UserResponse registerUser(RegisterRequest request)
	{
		if(userrepo.existsByEmail(request.getEmail()))
		{
			throw new EmailAlreadyExistsException("Email already registered");
		}
		User user =new User();
		
		user.setName(request.getName());
		user.setEmail(request.getEmail());
		
		user.setPassword(passwordEncoder.encode(request.getPassword()));
		User savedUser= userrepo.save(user);
		
		UserResponse response=new UserResponse(savedUser.getId(),
				savedUser.getName(),
				savedUser.getEmail()
				);
		
		return response;
	}
	public LoginResponse loginUser(LoginRequest request)
	{
		User user=userrepo.findByEmail(request.getEmail());
		
		if(user==null)
		{
			throw new ResponseStatusException(
				    HttpStatus.UNAUTHORIZED,
				    "Invalid email or password"
				);
			
		}
		boolean passwordMatches=passwordEncoder.matches(
				request.getPassword(),
				user.getPassword()
				);
		
		if(passwordMatches!=true)
		{
			throw new ResponseStatusException(
				    HttpStatus.UNAUTHORIZED,
				    "Invalid email or password"
				);
		}
		String token=jwtService.generateToken(user.getEmail());
		return  new LoginResponse(user.getId(),
				user.getName(),
				user.getEmail(),
				token);
	}
	
	
	
}
