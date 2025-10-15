package com.jwellarsbackend.jproject.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.jwellarsbackend.jproject.exception.ResourceNotFoundException;
import com.jwellarsbackend.jproject.model.Adminlogin;
import com.jwellarsbackend.jproject.model.Register;
import com.jwellarsbackend.jproject.repository.AdminloginRepository;
@Service
public class AdminloginServiceImpl implements AdminloginService {
	 @Autowired
	    @Qualifier("AddlRepo")
	    private AdminloginRepository AddlRepo;
	@Override
	public Adminlogin insert(Adminlogin r) {
		return  AddlRepo.save(r);
	}

	@Override
	public void delete(int id) {
		Adminlogin r=AddlRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		AddlRepo.deleteById(id);
	}

	@Override
	public Adminlogin update(int id, Adminlogin r) {
		Adminlogin rold=AddlRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		rold.setEmailid(r.getEmailid());
		rold.setPassword(r.getPassword());
		return AddlRepo.save(rold);
	}

	@Override
	public Adminlogin search(int id) {
		Adminlogin rold=AddlRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		return rold;
	}

	@Override
	public List<Adminlogin> getAll() {
		// TODO Auto-generated method stub
		return AddlRepo.findAll();
	}

	@Override
	public List<Adminlogin> login(String emailid, String password) {
		// TODO Auto-generated method stub
		return AddlRepo.findAllByEmailidAndPassword(emailid, password);
	}

		

}
