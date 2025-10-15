package com.jwellarsbackend.jproject.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.jwellarsbackend.jproject.model.Cart;

	@Repository
	@Qualifier("cartRepo")
	public interface CartRepository extends JpaRepository<Cart, Integer> {
		List<Cart>findAllByEmailid(String emailid);

	}

