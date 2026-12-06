	package com.raju.aisqlgenerator.Service;

	import org.springframework.security.core.userdetails.UserDetails;
	import org.springframework.security.core.userdetails.UserDetailsService;
	import org.springframework.security.core.userdetails.UsernameNotFoundException;
	import org.springframework.stereotype.Service;

	import com.raju.aisqlgenerator.Entity.User;
	import com.raju.aisqlgenerator.UserRepository.UserRepo;

	@Service
	public class CustomUserDetailsService implements UserDetailsService {

	    private final UserRepo userRepository;

	    public CustomUserDetailsService(UserRepo userRepository) {
	        this.userRepository = userRepository;
	    }

	    @Override
	    public UserDetails loadUserByUsername(String email)
	            throws UsernameNotFoundException {

	        User user = userRepository.findByEmail(email);

	        if (user == null) {
	            throw new UsernameNotFoundException("User not found");
	        }

	        return org.springframework.security.core.userdetails.User
	                .withUsername(user.getEmail())
	                .password(user.getPassword())
	                .roles("USER")
	                .build();
	    }
	}

