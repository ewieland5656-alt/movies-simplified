const API_USER = `e2876a`;
const searchInput = document.querySelector(`#searchInput`);
const searchForm = document.querySelector(`#searchForm`);

document.addEventListener("submit", function (event) {
  event.preventDefault();
  const searchTerm = searchInput;
  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

async function fetchMovies(searchTerm) {
  const movies = await fetch(
    `https://www.omdbapi.com/?apikey=${API_USER}&s=${searchTerm}`
  ); 
  const moviesData = await movies.json();
}

const moviesGrid = document.querySelector(`#moviesGrid`);
moviesGrid.innerHTML = moviesData.Search.map(
  (movie) =>
    `<div class="movie-card">
          <img
            class="movie-card__img"
            src=${movie.Poster}
            alt=""
          />
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>`,
).join("");

fetchMovies(searchTerm);
