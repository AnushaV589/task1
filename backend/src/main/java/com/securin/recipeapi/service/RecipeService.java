package com.securin.recipeapi.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.securin.recipeapi.dto.RecipeResponse;
import com.securin.recipeapi.dto.SearchResponse;
import com.securin.recipeapi.entity.Recipe;
import com.securin.recipeapi.repository.RecipeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class RecipeService {

    @Autowired
    private RecipeRepository recipeRepository;

    private final ObjectMapper objectMapper = new ObjectMapper();

    public RecipeResponse getAllRecipes(int page, int limit) {
        Pageable pageable = PageRequest.of(page - 1, limit);
        Page<Recipe> recipePage = recipeRepository.findAllByOrderByRatingDesc(pageable);
        
        List<Object> recipeData = new ArrayList<>();
        for (Recipe recipe : recipePage.getContent()) {
            recipeData.add(recipe);
        }
        
        return new RecipeResponse(page, limit, recipePage.getTotalElements(), recipeData);
    }

    public SearchResponse searchRecipes(String calories, String title, String cuisine, 
                                      String totalTime, String rating) {
        
        Double minRating = null, maxRating = null;
        Integer minTotalTime = null, maxTotalTime = null;
        
        // Parse rating filter
        if (rating != null) {
            String[] ratingParams = parseNumericFilter(rating);
            if (ratingParams[0] != null) minRating = Double.parseDouble(ratingParams[0]);
            if (ratingParams[1] != null) maxRating = Double.parseDouble(ratingParams[1]);
        }
        
        // Parse total_time filter
        if (totalTime != null) {
            String[] timeParams = parseNumericFilter(totalTime);
            if (timeParams[0] != null) minTotalTime = Integer.parseInt(timeParams[0]);
            if (timeParams[1] != null) maxTotalTime = Integer.parseInt(timeParams[1]);
        }
        
        List<Recipe> recipes = recipeRepository.searchRecipes(title, cuisine, minRating, 
                                                            maxRating, minTotalTime, maxTotalTime);
        
        // Additional filtering for calories (JSON field)
        if (calories != null) {
            recipes = filterByCalories(recipes, calories);
        }
        
        List<Object> recipeData = new ArrayList<>();
        for (Recipe recipe : recipes) {
            recipeData.add(recipe);
        }
        
        return new SearchResponse(recipeData);
    }

    private String[] parseNumericFilter(String filter) {
        // Returns [min, max] values based on filter like ">=4.5", "<=400", "=300"
        String[] result = new String[2]; // [min, max]
        
        if (filter.startsWith(">=")) {
            result[0] = filter.substring(2);
        } else if (filter.startsWith("<=")) {
            result[1] = filter.substring(2);
        } else if (filter.startsWith("=")) {
            result[0] = result[1] = filter.substring(1);
        } else if (filter.startsWith(">")) {
            double value = Double.parseDouble(filter.substring(1));
            result[0] = String.valueOf(value + 0.01);
        } else if (filter.startsWith("<")) {
            double value = Double.parseDouble(filter.substring(1));
            result[1] = String.valueOf(value - 0.01);
        }
        
        return result;
    }

    private List<Recipe> filterByCalories(List<Recipe> recipes, String caloriesFilter) {
        List<Recipe> filtered = new ArrayList<>();
        String[] caloriesParams = parseNumericFilter(caloriesFilter);
        
        for (Recipe recipe : recipes) {
            if (recipe.getNutrients() != null) {
                JsonNode caloriesNode = recipe.getNutrients().get("calories");
                if (caloriesNode != null) {
                    String caloriesStr = caloriesNode.asText();
                    // Extract numeric value from "389 kcal"
                    Pattern pattern = Pattern.compile("(\\d+)");
                    Matcher matcher = pattern.matcher(caloriesStr);
                    if (matcher.find()) {
                        int calories = Integer.parseInt(matcher.group(1));
                        boolean matches = true;
                        
                        if (caloriesParams[0] != null) {
                            matches = calories >= Double.parseDouble(caloriesParams[0]);
                        }
                        if (caloriesParams[1] != null) {
                            matches = matches && calories <= Double.parseDouble(caloriesParams[1]);
                        }
                        
                        if (matches) {
                            filtered.add(recipe);
                        }
                    }
                }
            }
        }
        
        return filtered;
    }

    public void loadRecipesFromJson() throws IOException {
        try {
            // Try to load from classpath first
            ClassPathResource resource = new ClassPathResource("US_recipes.json");
            JsonNode rootNode = objectMapper.readTree(resource.getInputStream());
            processJsonData(rootNode);
        } catch (Exception e) {
            // If classpath loading fails, try from project root
            File jsonFile = new File("US_recipes.json");
            if (jsonFile.exists()) {
                JsonNode rootNode = objectMapper.readTree(jsonFile);
                processJsonData(rootNode);
            } else {
                throw new IOException("US_recipes.json file not found in classpath or project root");
            }
        }
    }

    private void processJsonData(JsonNode rootNode) {
        // Clear existing data
        recipeRepository.deleteAll();
        
        List<Recipe> recipes = new ArrayList<>();
        int batchSize = 100;
        int count = 0;

        if (rootNode.isObject()) {
            Iterator<Map.Entry<String, JsonNode>> fields = rootNode.fields();
            while (fields.hasNext()) {
                Map.Entry<String, JsonNode> entry = fields.next();
                JsonNode recipeNode = entry.getValue();
                
                Recipe recipe = parseRecipeFromJson(recipeNode);
                if (recipe != null) {
                    recipes.add(recipe);
                    count++;
                    
                    if (count % batchSize == 0) {
                        recipeRepository.saveAll(recipes);
                        recipes.clear();
                        System.out.println("Saved " + count + " recipes");
                    }
                }
            }
        }
        
        // Save remaining recipes
        if (!recipes.isEmpty()) {
            recipeRepository.saveAll(recipes);
        }
        
        System.out.println("Total recipes loaded: " + count);
    }

    private Recipe parseRecipeFromJson(JsonNode recipeNode) {
        try {
            Recipe recipe = new Recipe();
            
            // Set basic fields with null checks and NaN handling
            recipe.setCuisine(getStringValue(recipeNode, "cuisine"));
            recipe.setTitle(getStringValue(recipeNode, "title"));
            recipe.setRating(getDoubleValue(recipeNode, "rating"));
            recipe.setPrepTime(getIntegerValue(recipeNode, "prep_time"));
            recipe.setCookTime(getIntegerValue(recipeNode, "cook_time"));
            recipe.setTotalTime(getIntegerValue(recipeNode, "total_time"));
            recipe.setDescription(getStringValue(recipeNode, "description"));
            recipe.setServes(getStringValue(recipeNode, "serves"));
            recipe.setUrl(getStringValue(recipeNode, "URL"));
            
            // Handle nutrients JSON
            if (recipeNode.has("nutrients")) {
                recipe.setNutrients(recipeNode.get("nutrients"));
            }
            
            // Handle ingredients array
            if (recipeNode.has("ingredients") && recipeNode.get("ingredients").isArray()) {
                List<String> ingredients = new ArrayList<>();
                for (JsonNode ingredient : recipeNode.get("ingredients")) {
                    ingredients.add(ingredient.asText());
                }
                recipe.setIngredients(ingredients);
            }
            
            // Handle instructions array
            if (recipeNode.has("instructions") && recipeNode.get("instructions").isArray()) {
                List<String> instructions = new ArrayList<>();
                for (JsonNode instruction : recipeNode.get("instructions")) {
                    instructions.add(instruction.asText());
                }
                recipe.setInstructions(instructions);
            }
            
            return recipe;
        } catch (Exception e) {
            System.err.println("Error parsing recipe: " + e.getMessage());
            return null;
        }
    }

    private String getStringValue(JsonNode node, String fieldName) {
        if (node.has(fieldName) && !node.get(fieldName).isNull()) {
            return node.get(fieldName).asText();
        }
        return null;
    }

    private Double getDoubleValue(JsonNode node, String fieldName) {
        if (node.has(fieldName) && !node.get(fieldName).isNull()) {
            String value = node.get(fieldName).asText();
            if ("NaN".equals(value) || value.isEmpty()) {
                return null;
            }
            try {
                return Double.parseDouble(value);
            } catch (NumberFormatException e) {
                return null;
            }
        }
        return null;
    }

    private Integer getIntegerValue(JsonNode node, String fieldName) {
        if (node.has(fieldName) && !node.get(fieldName).isNull()) {
            String value = node.get(fieldName).asText();
            if ("NaN".equals(value) || value.isEmpty()) {
                return null;
            }
            try {
                return Integer.parseInt(value);
            } catch (NumberFormatException e) {
                return null;
            }
        }
        return null;
    }
}