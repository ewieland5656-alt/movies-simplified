const API_KEY = `e2876a`;
const searchForm = document.querySelector("#searchForm");
// console.log(searchForm)
const searchInput = document.querySelector(`#searchInput`);
const moviesGrid = document.querySelector(`#moviesGrid`);

let currentMovies = [];

document.addEventListener("submit", (e) => {
  e.preventDefault();
  const searchTerm = searchInput.value.trim;
  // console.log(searchInput)
  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

async function fetchMovies(searchTerm) {
  const movies = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`,
  );
  const moviesData = await movies.json();
  if (moviesData.Response === 'True') {
    currentMovies = moviesData.Search;
    displayMovies(currentMovies);
  } 
  // else {
  //   currentMovies = [];
  //   moviesGrid.innerHTML = "<p>No movies found.</p>";
  // }
}

function displayMovies(movies) {
  const movieResults = movies
    .map((movie) => {
      return `<div class="movie-card">
          <img
            class="movie-card__img"
            src=${movie.Poster}
            alt=""
          />
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>`;
    })
    .join("");

  moviesGrid.innerHTML = movieResults;
}