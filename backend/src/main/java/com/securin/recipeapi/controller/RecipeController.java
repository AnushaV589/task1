package com.securin.recipeapi.controller;

import com.securin.recipeapi.dto.RecipeResponse;
import com.securin.recipeapi.dto.SearchResponse;
import com.securin.recipeapi.service.RecipeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class RecipeController {

    @Autowired
    private RecipeService recipeService;

    @GetMapping("/recipes")
    public ResponseEntity<RecipeResponse> getAllRecipes(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int limit) {
        
        RecipeResponse response = recipeService.getAllRecipes(page, limit);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/recipes/search")
    public ResponseEntity<SearchResponse> searchRecipes(
            @RequestParam(required = false) String calories,
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String cuisine,
            @RequestParam(required = false) String total_time,
            @RequestParam(required = false) String rating) {
        
        SearchResponse response = recipeService.searchRecipes(calories, title, cuisine, total_time, rating);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/recipes/load")
    public ResponseEntity<String> loadRecipes() {
        try {
            recipeService.loadRecipesFromJson();
            return ResponseEntity.ok("Recipes loaded successfully!");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error loading recipes: " + e.getMessage());
        }
    }
}