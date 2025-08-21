package com.securin.recipeapi.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.databind.JsonNode;
import com.vladmihalcea.hibernate.type.json.JsonType;
import org.hibernate.annotations.Type;
import org.hibernate.annotations.TypeDef;

import javax.persistence.*;
import java.util.List;

@Entity
@Table(name = "recipes")
@TypeDef(name = "json", typeClass = JsonType.class)
@JsonIgnoreProperties(ignoreUnknown = true)
public class Recipe {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(length = 100)
    private String cuisine;
    
    @Column(length = 500)
    private String title;
    
    private Double rating;
    
    @Column(name = "prep_time")
    private Integer prepTime;
    
    @Column(name = "cook_time")
    private Integer cookTime;
    
    @Column(name = "total_time")
    private Integer totalTime;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @Type(type = "json")
    @Column(columnDefinition = "JSON")
    private JsonNode nutrients;
    
    @Column(length = 50)
    private String serves;
    
    @Type(type = "json")
    @Column(columnDefinition = "JSON")
    private List<String> ingredients;
    
    @Type(type = "json")
    @Column(columnDefinition = "JSON")
    private List<String> instructions;
    
    private String url;
    
    // Constructors
    public Recipe() {}
    
    public Recipe(String cuisine, String title, Double rating, Integer prepTime, 
                  Integer cookTime, Integer totalTime, String description, 
                  JsonNode nutrients, String serves, List<String> ingredients,
                  List<String> instructions, String url) {
        this.cuisine = cuisine;
        this.title = title;
        this.rating = rating;
        this.prepTime = prepTime;
        this.cookTime = cookTime;
        this.totalTime = totalTime;
        this.description = description;
        this.nutrients = nutrients;
        this.serves = serves;
        this.ingredients = ingredients;
        this.instructions = instructions;
        this.url = url;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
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
    
    public Double getRating() {
        return rating;
    }
    
    public void setRating(Double rating) {
        this.rating = rating;
    }
    
    public Integer getPrepTime() {
        return prepTime;
    }
    
    public void setPrepTime(Integer prepTime) {
        this.prepTime = prepTime;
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
    
    public JsonNode getNutrients() {
        return nutrients;
    }
    
    public void setNutrients(JsonNode nutrients) {
        this.nutrients = nutrients;
    }
    
    public String getServes() {
        return serves;
    }
    
    public void setServes(String serves) {
        this.serves = serves;
    }
    
    public List<String> getIngredients() {
        return ingredients;
    }
    
    public void setIngredients(List<String> ingredients) {
        this.ingredients = ingredients;
    }
    
    public List<String> getInstructions() {
        return instructions;
    }
    
    public void setInstructions(List<String> instructions) {
        this.instructions = instructions;
    }
    
    public String getUrl() {
        return url;
    }
    
    public void setUrl(String url) {
        this.url = url;
    }
}