package com.jwellarsbackend.jproject.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity
public class Feedback {
		@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
		private int fid;

	
private String suggesion;
@NotBlank(message="emailid can not be blank")
@Email(message="Invalid emailid")
private String emailid;

public String getSuggesion() {
	return suggesion;
}

public void setSuggesion(String suggesion) {
	this.suggesion = suggesion;
}

public String getEmailid() {
	return emailid;
}

public void setEmailid(String emailid) {
	this.emailid = emailid;
}

public int getFid() {
	return fid;
}

public void setFid(int fid) {
	this.fid = fid;
}



}
