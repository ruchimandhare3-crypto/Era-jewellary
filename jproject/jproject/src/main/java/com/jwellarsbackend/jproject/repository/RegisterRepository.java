package com.jwellarsbackend.jproject.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.jwellarsbackend.jproject.model.Register;

@Repository
@Qualifier("regRepo")
public interface RegisterRepository extends JpaRepository<Register, Integer> {
List<Register>findAllByEmailidAndPassword(String emailid,String password);
Register findByEmailid(String emailid);
}
