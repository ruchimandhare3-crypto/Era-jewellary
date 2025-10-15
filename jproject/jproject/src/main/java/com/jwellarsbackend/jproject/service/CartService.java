package com.jwellarsbackend.jproject.service;

import java.util.List;

import com.jwellarsbackend.jproject.model.Cart;



public interface CartService {
	Cart insert(Cart r);
	void delete(int id);
	Cart update(int id,Cart r);
	Cart search(int id);
	List<Cart> getAll();
	List<Cart> findAllByEmailid(String emailid);
}
