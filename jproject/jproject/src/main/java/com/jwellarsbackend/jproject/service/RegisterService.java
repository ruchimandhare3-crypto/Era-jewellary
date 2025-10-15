package com.jwellarsbackend.jproject.service;

import java.util.List;

import com.jwellarsbackend.jproject.model.Register;

public interface RegisterService {
Register insert(Register r);
void delete(int id);
Register update(int id,Register r);
Register search(int id);
List<Register> getAll();
List<Register> login(String emailid,String password);
Register searchbyemailid(String emailid);
}
