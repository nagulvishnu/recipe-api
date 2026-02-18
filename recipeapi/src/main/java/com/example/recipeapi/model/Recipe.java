package com.example.recipeapi.model;

import jakarta.persistence.*;

@Entity
@Table(name = "RECIPES")
public class Recipe {

	@Id
	@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "recipe_seq")
	@SequenceGenerator(name = "recipe_seq", sequenceName = "recipes_seq", allocationSize = 1)
	private Long id;


    private String cuisine;
    private String title;
    private Float rating;

    @Column(name = "PREP_TIME")
    private Integer prepTime;

    @Column(name = "COOK_TIME")
    private Integer cookTime;

    @Column(name = "TOTAL_TIME")
    private Integer totalTime;

    @Column(columnDefinition = "CLOB")
    private String description;

    @Column(columnDefinition = "CLOB")
    private String nutrients;

    private String serves;

	public Long getId() {
		return id;
	}
	
	public void setId(Long id) {
		this.id=id;
	}
	
	public String getCuisine() {
		return cuisine;
	}
	
	public void setCuisine(String cuisine) {
		this.cuisine = cuisine;
	}
	
	public String getTitle() {
		return title;
	}
	
	public void setTitle(String title) {
		this.title = title;
	}
	
	public Float getRating() {
		return rating;
	}
	
	public void setRating(Float rating) {
		this.rating = rating;
	}
	
	public Integer getPrepTime() {
		return prepTime;
	}
	
	public void setPrepTime(Integer prepTime) {
		this.prepTime=prepTime;
	}
	
	public Integer getCookTime() {
		return cookTime;
	}
	
	public void setCookTime(Integer cookTime) {
		this.cookTime = cookTime;
	}
	
	public Integer getTotalTime() {
		return totalTime;
	}
	
	public void setTotalTime(Integer totalTime) {
		this.totalTime = totalTime;
	}
	
	public String getDescription() {
		return description;
	}
	
	public void setDescription(String description) {
		this.description = description;
	}
	
	public String getNutrients() {
		return nutrients;
	}
	
	public void setNutrients(String nutrients) {
		this.nutrients=nutrients;
	}
	
	public String getServes() {
		return serves;
	}
	
	public void setServes(String serves) {
		this.serves = serves;
	}
}


