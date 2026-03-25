import { useEffect, useState } from "react";
import { getTop10, getCategory } from "../services/api";
import MovieCard from "./MovieCard";
import "../styles/row.css";

export default function Row({ title, category }) {

  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (category === "top10") {
      getTop10().then(res => setMovies(res.data));
    } else {
      getCategory(category).then(res => setMovies(res.data));
    }
  }, [category]);

  return (
    <div className="row">
      <h2>{title}</h2>

      <div className="row-posters">
        {movies.map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
    </div>
  );
}