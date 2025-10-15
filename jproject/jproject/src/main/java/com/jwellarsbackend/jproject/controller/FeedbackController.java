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

import com.jwellarsbackend.jproject.model.Feedback;
import com.jwellarsbackend.jproject.service.FeedbackService;

import jakarta.validation.Valid;

@RestController
@CrossOrigin(origins="http://localhost:4200")

@RequestMapping("/api/")
public class FeedbackController {
		
		@Autowired
		private FeedbackService es;
		 @GetMapping("/feedback")
		    public List<Feedback> getallemps() {
		        List<Feedback> ls=es.getAll();
		        return ls;
		    }
		    @PostMapping("/feedback")
		    public ResponseEntity<Feedback> addem(@Valid @RequestBody Feedback e) {
		        Feedback em=es.insert(e);
		        return new ResponseEntity<Feedback>(em,HttpStatus.CREATED);
		    }   
		    @DeleteMapping("/feedback/{id}")
		    public ResponseEntity<Void> del(@PathVariable("id") int id){
		    	es.delete(id);
		        return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
		    }
		    @PutMapping("/feedback/{id}")
		    public ResponseEntity<Feedback> update(@PathVariable("id") int id, @Valid @RequestBody Feedback emp) {
		    	Feedback em = es.update(id, emp);
		        return new ResponseEntity<Feedback>(em, HttpStatus.OK);
		    }
		    @GetMapping("/feedback/{id}")
		    public ResponseEntity<Feedback> search(@PathVariable("id") int id) {
		    	Feedback em = es.search(id);
		        return new ResponseEntity<Feedback>(em, HttpStatus.OK);
		    }
		    @GetMapping("/feedback/{emailid}")
		    public ResponseEntity<List<Feedback>> login(@PathVariable("emailid") String emailid) {
		    	List<Feedback> em = es.findAllByEmailid(emailid);
		        return new ResponseEntity<List<Feedback>>(em, HttpStatus.OK);
		    }
}