package com.jwellarsbackend.jproject.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
@Entity
public class Register {
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private int reqid;

@NotBlank(message="Name can not be blank")
@Pattern(regexp="^[a-zA-Z\s]+$",message="Name can contain only alphabets")
private String name;
@NotBlank(message="Address can not be blank")
private String address;
@NotBlank(message="city can not be blank")
private String city;
@NotBlank(message="gender can not be blank")
private String gender;
@NotBlank(message="mobile can not be blank")
@Pattern(regexp="^[6-9][0-9]{9}$",message="Invalid mobile no")
private String mobile;
@NotBlank(message="emailid can not be blank")
@Email(message="Invalid emailid")
private String emailid;
@NotBlank(message="password can not be blank")
@Pattern (regexp="^[a-zA-Z0-9!@#$%]{8,15}$",message="enter strong password")
private String password;
public int getReqid() {
	return reqid;
}
public void setReqid(int reqid) {
	this.reqid = reqid;
}
public String getName() {
	return name;
}
public void setName(String name) {
	this.name = name;
}
public String getAddress() {
	return address;
}
public void setAddress(String address) {
	this.address = address;
}
public String getCity() {
	return city;
}
public void setCity(String city) {
	this.city = city;
}
public String getGender() {
	return gender;
}
public void setGender(String gender) {
	this.gender = gender;
}
public String getMobile() {
	return mobile;
}
public void setMobile(String mobile) {
	this.mobile = mobile;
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
