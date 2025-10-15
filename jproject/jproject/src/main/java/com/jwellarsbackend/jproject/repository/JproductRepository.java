package com.jwellarsbackend.jproject.repository;

import java.util.List;


import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.jwellarsbackend.jproject.model.Jproduct;

@Repository
@Qualifier("jproRepo")
public interface JproductRepository extends JpaRepository<Jproduct, Integer>{
	List<Jproduct>findAllBycategories(String categories);

}
