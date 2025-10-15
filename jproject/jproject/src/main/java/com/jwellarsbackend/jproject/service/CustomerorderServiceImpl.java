package com.jwellarsbackend.jproject.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.jwellarsbackend.jproject.exception.ResourceNotFoundException;
import com.jwellarsbackend.jproject.model.Customerorder;
import com.jwellarsbackend.jproject.repository.CustomerorderRepository;

@Service
public class CustomerorderServiceImpl implements CustomerorderService {
	@Autowired
    @Qualifier("CorderRepo")
    private CustomerorderRepository CorderRepo;
	@Override
	public Customerorder insert(Customerorder r) {
		// TODO Auto-generated method stub
		return CorderRepo.save(r);
	}

	@Override
	public void delete(int id) {
		Customerorder r=CorderRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		CorderRepo.deleteById(id);
		
	}

	@Override
	public Customerorder update(int id, Customerorder r) {
		Customerorder rold=CorderRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		rold.setAddress(r.getAddress());
		rold.setPrice(r.getPrice());
		rold.setQuantity(r.getQuantity());
		rold.setEmailid(r.getEmailid());
		rold.setPayment(r.getPayment());
		return CorderRepo.save(rold);
	}

	@Override
	public Customerorder search(int id) {
		Customerorder rold=CorderRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		return rold;
	}

	@Override
	public List<Customerorder> getAll() {
		// TODO Auto-generated method stub
		return CorderRepo.findAll();
	}

	@Override
	public List<Customerorder> findAllByEmailid(String emailid) {
		// TODO Auto-generated method stub
		return CorderRepo.findAllByEmailid(emailid);
	}

	
}
