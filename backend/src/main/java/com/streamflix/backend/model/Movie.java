package com.streamflix.backend.model;

import jakarta.persistence.*;

@Entity
public class Movie {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String image;
    private String description;
    private String duration;
    private int matchPercentage;
    private String category;
    private String trailerUrl;
    private boolean featured;

    // ── Constructors ──
    public Movie() {}

    // ── Getters ──
    public Long getId()              { return id; }
    public String getTitle()         { return title; }
    public String getImage()         { return image; }
    public String getDescription()   { return description; }
    public String getDuration()      { return duration; }
    public int getMatchPercentage()  { return matchPercentage; }
    public String getCategory()      { return category; }
    public String getTrailerUrl()    { return trailerUrl; }
    public boolean isFeatured()      { return featured; }

    // ── Setters ──
    public void setId(Long id)                    { this.id = id; }
    public void setTitle(String title)            { this.title = title; }
    public void setImage(String image)            { this.image = image; }
    public void setDescription(String desc)       { this.description = desc; }
    public void setDuration(String duration)      { this.duration = duration; }
    public void setMatchPercentage(int mp)        { this.matchPercentage = mp; }
    public void setCategory(String category)      { this.category = category; }
    public void setTrailerUrl(String trailerUrl)  { this.trailerUrl = trailerUrl; }
    public void setFeatured(boolean featured)     { this.featured = featured; }
}