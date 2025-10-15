package com.jwellarsbackend.jproject.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.jwellarsbackend.jproject.exception.ResourceNotFoundException;
import com.jwellarsbackend.jproject.model.Jproduct;

import com.jwellarsbackend.jproject.repository.JproductRepository;
@Service
public class JproductServiceImpl implements JproductService {
	@Autowired
    @Qualifier("jproRepo")
    private JproductRepository jproRepo;
    
	@Override
	public Jproduct insert(Jproduct r) {
		// TODO Auto-generated method stub
		return jproRepo.save(r);
	}

	@Override
	public void delete(int id) {
		Jproduct r=jproRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		jproRepo.deleteById(id);
		
	}

	@Override
	public Jproduct update(int id, Jproduct r) {
		Jproduct rold=jproRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		rold.setProductname(r.getProductname());
		rold.setPhoto(r.getPhoto());
		rold.setDescription(r.getDescription());
		rold.setPrice(r.getPrice());
		rold.setCategories(r.getCategories());
		return jproRepo.save(rold);
	}

	@Override
	public Jproduct search(int id) {
		Jproduct rold=jproRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found"+id));
		return rold;
	}

	@Override
	public List<Jproduct> getAll() {
		// TODO Auto-generated method stub
		return jproRepo.findAll();
	}

	
	
}
