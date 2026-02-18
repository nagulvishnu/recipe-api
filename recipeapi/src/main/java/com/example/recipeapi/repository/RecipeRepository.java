package com.example.recipeapi.repository;

import com.example.recipeapi.model.Recipe;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RecipeRepository extends JpaRepository<Recipe, Long> {

	    @Query(
	        value = "SELECT * FROM ( " +
	                "  SELECT r.*, ROWNUM rn FROM (SELECT * FROM RECIPES ORDER BY RATING DESC) r " +
	                "  WHERE ROWNUM <= :endRow " +
	                ") WHERE rn >= :startRow",
	        nativeQuery = true
	    )
	    List<Recipe> findRecipesForPage(
	        @Param("startRow") int startRow,
	        @Param("endRow") int endRow
	    );
	}
