package com.raju.aisqlgenerator.UserRepository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raju.aisqlgenerator.Entity.QueryHistory;

public interface QueryHistoryRepository extends JpaRepository<QueryHistory,Long>
{
	List<QueryHistory>findByUserIdOrderByCreatedAtDesc(Long userId);
}
