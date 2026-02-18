package com.example.recipeapi.loader;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import com.example.recipeapi.model.Recipe;
import com.example.recipeapi.repository.RecipeRepository;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

@Component
public class RecipeDataLoader implements CommandLineRunner {

    @Autowired
    private RecipeRepository repo;

    @Override
    public void run(String... args) throws Exception {
        // Only load data if the repository is empty
        if (repo.count() > 0) {
            System.out.println("Database already contains " + repo.count() + " recipes. Skipping data loading.");
            return;
        }
        
        System.out.println("Loading recipes from JSON file...");
        
        ObjectMapper mapper = new ObjectMapper();
        InputStream is = new ClassPathResource("recipes.json").getInputStream();
        JsonNode root = mapper.readTree(is);

        List<Recipe> recipes = new ArrayList<>();
        int batchSize = 100;
        int totalRecipes = 0;

        for (JsonNode n : root) {
            Recipe r = new Recipe();
            r.setTitle(getText(n, "title"));
            r.setCuisine(getText(n, "cuisine"));
            r.setRating(parseFloat(getText(n, "rating")));
            r.setPrepTime(parseInt(getText(n, "prep_time")));
            r.setCookTime(parseInt(getText(n, "cook_time")));
            r.setTotalTime(parseInt(getText(n, "total_time")));
            r.setDescription(getText(n, "description"));
            r.setNutrients(n.has("nutrients") ? n.get("nutrients").toString() : null);
            r.setServes(getText(n, "serves"));
            recipes.add(r);
            
            // Save in batches
            if (recipes.size() >= batchSize) {
                repo.saveAll(recipes);
                totalRecipes += recipes.size();
                System.out.println("Loaded " + totalRecipes + " recipes...");
                recipes.clear();
            }
        }
            
        // Save remaining recipes
        if (!recipes.isEmpty()) {
            repo.saveAll(recipes);
            totalRecipes += recipes.size();
        }
        
        System.out.println("Successfully loaded " + totalRecipes + " recipes into the database.");
    }

    // Null-safe getter for JSON text
    private String getText(JsonNode node, String field) {
        if (node.has(field) && !node.get(field).isNull()) {
            return node.get(field).asText();
        }
        return null;
    }

    // Null-safe Integer parser
    private Integer parseInt(String value) {
        if (value == null || value.equalsIgnoreCase("null") || value.isEmpty() || value.equalsIgnoreCase("NaN")) {
            return null;
        }
        return Integer.parseInt(value);
    }

    // Null-safe Float parser
    private Float parseFloat(String value) {
        if (value == null || value.equalsIgnoreCase("null") || value.isEmpty() || value.equalsIgnoreCase("NaN")) {
            return null;
        }
        return Float.parseFloat(value);
    }

    // Special parser for "serves" (like "4 servings")
    @SuppressWarnings("unused")
	private Integer parseServes(String value) {
        if (value == null || value.equalsIgnoreCase("null") || value.isEmpty()) return null;
        String digits = value.replaceAll("\\D+", ""); // remove non-digit characters
        return digits.isEmpty() ? null : Integer.parseInt(digits);
    }
}
