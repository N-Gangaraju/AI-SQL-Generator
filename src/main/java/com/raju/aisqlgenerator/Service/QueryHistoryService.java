package com.raju.aisqlgenerator.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.raju.aisqlgenerator.DTO.QueryHistoryResponse;
import com.raju.aisqlgenerator.Entity.QueryHistory;
import com.raju.aisqlgenerator.Entity.User;
import com.raju.aisqlgenerator.UserRepository.QueryHistoryRepository;
import com.raju.aisqlgenerator.UserRepository.UserRepo;

@Service
public class QueryHistoryService 
{
	private final QueryHistoryRepository historyRepository;
	private final UserRepo userRepo;
	
	public QueryHistoryService(QueryHistoryRepository historyRepository,UserRepo userRepo)
	{
		 	this.historyRepository = historyRepository;
		    this.userRepo = userRepo;
	}



		public QueryHistory saveHistory(
		        String question,
		        String schemaMode,
		        String generatedSql,
		        String email) 
		{
		
		    User user = userRepo.findByEmail(email);
		
		    if (user == null) {
		        throw new RuntimeException("User not found");
		    }
		
		    QueryHistory history = new QueryHistory();
		
		    history.setQuestion(question);
		    history.setSchemaMode(schemaMode);
		    history.setGeneratedSql(generatedSql);
		    history.setUser(user);
		
		    return historyRepository.save(history);
		}
		public List<QueryHistoryResponse> getUserHistory(String email) {

		    User user = userRepo.findByEmail(email);

		    if (user == null) {
		        throw new RuntimeException("User not found");
		    }

		    List<QueryHistory> historyList =
		            historyRepository.findByUserIdOrderByCreatedAtDesc(user.getId());

		    return historyList.stream()
		            .map(history -> new QueryHistoryResponse(
		                    history.getId(),
		                    history.getQuestion(),
		                    history.getSchemaMode(),
		                    history.getGeneratedSql(),
		                    history.getCreatedAt()
		            ))
		            .toList();
		}


}
