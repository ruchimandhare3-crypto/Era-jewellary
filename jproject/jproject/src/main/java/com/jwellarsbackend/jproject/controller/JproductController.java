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

import com.jwellarsbackend.jproject.model.Jproduct;
import com.jwellarsbackend.jproject.service.JproductService;

import jakarta.validation.Valid;

@RestController
@CrossOrigin(origins="http://localhost:4200")

@RequestMapping("/api/")
public class JproductController {
	
	@Autowired
	private JproductService es;
	 @GetMapping("/jproduct")
	    public List<Jproduct> getallemps() {
	        List<Jproduct> ls=es.getAll();
	        return ls;
	    }
	    @PostMapping("/jproduct")
	    public ResponseEntity<Jproduct> addem(@Valid @RequestBody Jproduct e) {
	    	Jproduct em=es.insert(e);
	        return new ResponseEntity<Jproduct>(em,HttpStatus.CREATED);
	    }   
	    @DeleteMapping("/jproduct/{id}")
	    public ResponseEntity<Void> del(@PathVariable("id") int id){
	    	es.delete(id);
	        return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
	    }
	    @PutMapping("/jproduct/{id}")
	    public ResponseEntity<Jproduct> update(@PathVariable("id") int id, @Valid @RequestBody Jproduct emp) {
	    	Jproduct em = es.update(id, emp);
	        return new ResponseEntity<Jproduct>(em, HttpStatus.OK);
	    }
	    @GetMapping("/jproduct/{id}")
	    public ResponseEntity<Jproduct> search(@PathVariable("id") int id) {
	    	Jproduct em = es.search(id);
	        return new ResponseEntity<Jproduct>(em, HttpStatus.OK);
	    }
}