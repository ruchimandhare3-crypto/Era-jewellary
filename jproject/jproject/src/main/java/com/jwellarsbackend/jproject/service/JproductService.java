package com.jwellarsbackend.jproject.service;

import java.util.List;

import com.jwellarsbackend.jproject.model.Jproduct;

public interface JproductService {
	

		Jproduct insert(Jproduct r);
		void delete(int id);
		Jproduct update(int id,Jproduct r);
		Jproduct search(int id);
		List<Jproduct> getAll();
			}


