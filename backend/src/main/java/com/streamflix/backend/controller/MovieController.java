package com.streamflix.backend.controller;

import com.streamflix.backend.model.Movie;
import com.streamflix.backend.service.MovieService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/movies")
public class MovieController {

    private final MovieService service;

    // Manual constructor — fixes "variable service not initialized" error
    public MovieController(MovieService service) {
        this.service = service;
    }

    @GetMapping
    public List<Movie> getAll() {
        return service.getAll();
    }

    @GetMapping("/featured")
    public List<Movie> getFeatured() {
        return service.getFeatured();
    }

    @GetMapping("/top10")
    public List<Movie> getTop10() {
        return service.getTop10();
    }

    @GetMapping("/category/{category}")
    public List<Movie> getByCategory(@PathVariable String category) {
        return service.getByCategory(category);
    }

    @PostMapping
    public Movie create(@RequestBody Movie movie) {
        return service.save(movie);
    }

    @PutMapping("/{id}")
    public Movie update(@PathVariable Long id, @RequestBody Movie movie) {
        movie.setId(id);
        return service.save(movie);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}