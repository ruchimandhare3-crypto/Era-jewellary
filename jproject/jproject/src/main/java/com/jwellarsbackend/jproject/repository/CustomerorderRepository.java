package com.jwellarsbackend.jproject.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.jwellarsbackend.jproject.model.Customerorder;

@Repository
@Qualifier("CorderRepo")
public interface CustomerorderRepository extends JpaRepository<Customerorder, Integer> {
	List<Customerorder>findAllByEmailid(String emailid);

}

