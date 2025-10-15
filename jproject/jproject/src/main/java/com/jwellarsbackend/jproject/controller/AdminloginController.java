package com.jwellarsbackend.jproject.controller;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jwellarsbackend.jproject.model.Adminlogin;
import com.jwellarsbackend.jproject.service.AdminloginService;

import jakarta.validation.Valid;

@RestController
@CrossOrigin(origins="http://localhost:4200")
@RequestMapping("/api/")
public class AdminloginController {
     
	@Autowired
		private AdminloginService es;
		 @GetMapping("/adminlogin")
		    public List<Adminlogin> getallemps() {
		        List<Adminlogin> ls=es.getAll();
		        return ls;
		    }
		    @PostMapping("/Adminlogin")
		    public ResponseEntity<Adminlogin> addem(@Valid @RequestBody Adminlogin e) {
		        Adminlogin em=es.insert(e);
		        return new ResponseEntity<Adminlogin>(em,HttpStatus.CREATED);
		    }   
		    @DeleteMapping("/Adminlogin/{id}")
		    public ResponseEntity<Void> del(@PathVariable("id") int id){
		    	es.delete(id);
		        return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
		    }
		    @PutMapping("/Adminlogin/{id}")
		    public ResponseEntity<Adminlogin> update(@PathVariable("id") int id, @Valid @RequestBody Adminlogin emp) {
		    	Adminlogin em = es.update(id, emp);
		        return new ResponseEntity<Adminlogin>(em, HttpStatus.OK);
		    }
		    @GetMapping("/Adminlogin/{id}")
		    public ResponseEntity<Adminlogin> search(@PathVariable("id") int id) {
		    	Adminlogin em = es.search(id);
		        return new ResponseEntity<Adminlogin>(em, HttpStatus.OK);
		    }
		    @GetMapping("/Adminlogin/{emailid}/{password}")
		    public ResponseEntity<List<Adminlogin>> login(@PathVariable("emailid") String emailid,  @PathVariable String password) {
		    	List<Adminlogin> em = es.login(emailid, password);
		        return new ResponseEntity<List<Adminlogin>>(em, HttpStatus.OK);
		    }
}