package com.jwellarsbackend.jproject.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity
public class Customerorder {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int pid;
	

	
	@NotBlank(message="Address can not be blank")
	private String address;
	@NotBlank(message="price  cannot be blank")
		private String price;
	@NotBlank(message="quantity cannot be blank ")
	private String quantity;
	@NotBlank(message="emailid can not be blank")
	@Email(message="Invalid emailid")
	private String emailid;
	@NotBlank(message="payment can not be blank")
	private String payment;
	public String getAddress() {
		return address;
	}
	public void setAddress(String address) {
		this.address = address;
	}
	public int getPid() {
		return pid;
	}
	public void setPid(int pid) {
		this.pid = pid;
	}
	
	public String getPrice() {
		return price;
	}
	public void setPrice(String price) {
		this.price = price;
	}
	public String getQuantity() {
		return quantity;
	}
	public void setQuantity(String quantity) {
		this.quantity = quantity;
	}
	public String getEmailid() {
		return emailid;
	}
	public void setEmailid(String emailid) {
		this.emailid = emailid;
	}
	public String getPayment() {
		return payment;
	}
	public void setPayment(String payment) {
		this.payment = payment;
	}
	
	
}
