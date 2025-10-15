package com.jwellarsbackend.jproject.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

@Entity
public class Adminlogin {
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private int aid;

	
	@NotBlank(message="emailid can not be blank")
	@Email(message="Invalid emailid")
	private String emailid;
	@NotBlank(message="password can not be blank")
	@Pattern (regexp="^[a-zA-Z0-9!@#$%]{8,15}$",message="enter strong password")
	private String password;
	public int getAid() {
		return aid;
	}
	public void setAid(int aid) {
		this.aid = aid;
	}
	public String getEmailid() {
		return emailid;
	}
	public void setEmailid(String emailid) {
		this.emailid = emailid;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	
}
