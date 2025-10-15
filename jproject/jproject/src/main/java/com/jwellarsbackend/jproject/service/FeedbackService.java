package com.jwellarsbackend.jproject.service;

import java.util.List;

import com.jwellarsbackend.jproject.model.Feedback;



public interface FeedbackService {
	Feedback insert(Feedback r);
	void delete(int id);
	Feedback update(int id,Feedback r);
	Feedback search(int id);
	List<Feedback> getAll();
		List<Feedback> findAllByEmailid(String emailid);
}
