package com.streamflix.backend.repository;

import com.streamflix.backend.model.Movie;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MovieRepository extends JpaRepository<Movie, Long> {

    List<Movie> findByCategory(String category);

    List<Movie> findByFeaturedTrue();
}