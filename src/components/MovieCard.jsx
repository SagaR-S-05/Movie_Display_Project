import "../css/MovieCard.css"
import { useMovieContext } from "../contexts/MovieContext"
import { useState,useEffect } from "react";
function MovieCard({movie})
{
    const {isFav, addToFavs, removeFromFavs} = useMovieContext();
     const [favorite, setFavorite] = useState(isFav(movie.id));

    useEffect(() => {
        setFavorite(isFav(movie.id)); // sync with context when favorites change
    }, [isFav, movie.id]);

    function onClickFav(e)
    {
        e.preventDefault()
        if(favorite) 
        {
            removeFromFavs(movie.id)
            setFavorite(false)
        }
        else 
        {
            addToFavs(movie)
            setFavorite(true)
        }

    }
    return <div className="movie-card">
        <div className="movie-poster">
            <img src = {`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
            <div className="movie-overlay">
                <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onClickFav}>🤍</button>
            </div>
        </div>
        <div className="movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.release_date?.split("-")[0]}</p>
        </div>

    </div>
}

export default MovieCard