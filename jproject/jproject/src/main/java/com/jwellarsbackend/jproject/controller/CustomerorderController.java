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

import com.jwellarsbackend.jproject.model.Customerorder;
import com.jwellarsbackend.jproject.service.CustomerorderService;

import jakarta.validation.Valid;
@RestController
@CrossOrigin(origins="http://localhost:4200")

@RequestMapping("/api/")
public class CustomerorderController {
	
		@Autowired
		private  CustomerorderService es;
		 @GetMapping("/Customerorder")
		    public List< Customerorder> getallemps() {
		        List< Customerorder> ls=es.getAll();
		        return ls;
		    }
		 @PostMapping("/Customerorder")
		    public ResponseEntity<Customerorder> addem(@Valid @RequestBody Customerorder e) {
			 Customerorder em=es.insert(e);
		        return new ResponseEntity<Customerorder>(em,HttpStatus.CREATED);
		    }   
		    @DeleteMapping("/Customerorder/{id}")
		    public ResponseEntity<Void> del(@PathVariable("id") int id){
		    	es.delete(id);
		        return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
		    }
		    @PutMapping("/Customerorder/{id}")
		    public ResponseEntity<Customerorder> update(@PathVariable("id") int id, @Valid @RequestBody Customerorder emp) {
		    	Customerorder em = es.update(id, emp);
		        return new ResponseEntity<Customerorder>(em, HttpStatus.OK);
		    }
		    @GetMapping("/ Customerorder/{id}")
		    public ResponseEntity<Customerorder> search(@PathVariable("id") int id) {
		    	 Customerorder em = es.search(id);
		        return new ResponseEntity< Customerorder>(em, HttpStatus.OK);
		    }
		    @GetMapping("/ Customerorder/{emailid}")
		    public ResponseEntity<List<Customerorder>> login(@PathVariable("id") String emailid, String password) {
		    	List< Customerorder> em = es.findAllByEmailid(emailid);
		        return new ResponseEntity<List< Customerorder>>(em, HttpStatus.OK);
		    }
}
