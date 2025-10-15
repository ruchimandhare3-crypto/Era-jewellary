package com.jwellarsbackend.jproject.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;

@Entity
public class Jproduct {
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private int pid;

@NotBlank(message="Price cannot be blank")
private String price;


@NotBlank(message="Product name cannot be blank")
private String productname;
@NotBlank(message="Description cannot be blank")
private String description;


@NotBlank(message="photo cannot be blank")
private String photo;
private String categories;
public String getProductname() {
	return productname;
}
public void setProductname(String productname) {
	this.productname = productname;
}
public String getDescription() {
	return description;
}
public void setDescription(String description) {
	this.description = description;
}


public String getPrice() {
	return price;
}
public void setPrice(String price) {
	this.price = price;
}
public int getPid() {
	return pid;
}
public void setPid(int pid) {
	this.pid = pid;
}
public String getPhoto() {
	return photo;
}
public void setPhoto(String photo) {
	this.photo = photo;
}
public String getCategories() {
	return categories;
}
public void setCategories(String categories) {
	this.categories = categories;
}

}
