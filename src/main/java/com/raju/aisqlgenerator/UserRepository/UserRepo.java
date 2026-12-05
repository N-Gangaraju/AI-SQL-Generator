package com.raju.aisqlgenerator.UserRepository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raju.aisqlgenerator.Entity.User;

public interface UserRepo  extends JpaRepository<User, Long>
{
	User findByEmail(String email);
	
	boolean existsByEmail(String email);
}
