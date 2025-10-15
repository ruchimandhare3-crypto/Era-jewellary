package com.jwellarsbackend.jproject.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.jwellarsbackend.jproject.exception.ResourceNotFoundException;
import com.jwellarsbackend.jproject.model.Feedback;
import com.jwellarsbackend.jproject.repository.FeedbackRepository;
@Service
public class FeedbackImpl implements FeedbackService {
	@Autowired
    @Qualifier("feedRepo")
    private FeedbackRepository feedRepo;
	@Override
	public Feedback insert(Feedback r) {
		return feedRepo.save(r);
		
	}

	@Override
	public void delete(int id) {
		Feedback r=feedRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		feedRepo.deleteById(id);
		
	}

	@Override
	public Feedback update(int id, Feedback r) {
		Feedback rold=feedRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		rold.setSuggesion(r.getSuggesion());
		rold.setEmailid(r.getEmailid());
		
		return feedRepo.save(rold);
	}

	@Override
	public Feedback search(int id) {
		Feedback rold=feedRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		return rold;
	}

	@Override
	public List<Feedback> getAll() {
		// TODO Auto-generated method stub
		return feedRepo.findAll();
	}

	@Override
	public List<Feedback> findAllByEmailid(String emailid) {
		// TODO Auto-generated method stub
		return feedRepo.findAllByEmailid(emailid);
	}

	}

	

