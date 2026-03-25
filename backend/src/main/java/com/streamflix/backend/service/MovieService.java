package com.streamflix.backend.service;

import com.streamflix.backend.model.Movie;
import com.streamflix.backend.repository.MovieRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MovieService {

    private final MovieRepository movieRepository;

    public MovieService(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }

    public List<Movie> getAll() {
        return movieRepository.findAll();
    }

    public List<Movie> getFeatured() {
        return movieRepository.findByFeaturedTrue();
    }

    public List<Movie> getTop10() {
        return movieRepository.findByCategory("top10");
    }

    public List<Movie> getByCategory(String category) {
        return movieRepository.findByCategory(category);
    }

    public Movie save(Movie movie) {
        return movieRepository.save(movie);
    }

    public void delete(Long id) {
        movieRepository.deleteById(id);
    }
}