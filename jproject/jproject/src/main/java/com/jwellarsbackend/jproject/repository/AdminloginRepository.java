package com.jwellarsbackend.jproject.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.jwellarsbackend.jproject.model.Adminlogin;

import jakarta.persistence.Entity;

@Repository
@Qualifier("AddlRepo")
public interface AdminloginRepository extends JpaRepository<Adminlogin, Integer>  {
	List<Adminlogin>findAllByEmailidAndPassword(String emailid,String password);
}