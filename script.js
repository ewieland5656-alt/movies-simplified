const API_KEY = `e2876a`;
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector(`#searchInput`);
const moviesGrid = document.querySelector(`#moviesGrid`);

let currentMovies = [];

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const searchTerm = searchInput.value.trim();
  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

async function fetchMovies(searchTerm) {
  const movies = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`,
  );
  const moviesData = await movies.json();
  if (moviesData.Response === "True") {
    currentMovies = moviesData.Search;
    displayMovies(currentMovies);
  } else {
    currentMovies = [];
    moviesGrid.innerHTML = "<p> No movies found.</p>";
  }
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

async function renderMovies(filter) {
  const moviesWrapper = document.querySelector(".movies");
  const sortedMovies = [...currentMovies];

  console.log(renderMovies(filter))


  if (filter === "a-z") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  }
  if (filter === "z-a") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
    sortedMovies.reverse();
  }
  if (filter === "newest") {
    sortedMovies.sort((a, b) => b.Year.localeCompare(a.Year));
  }
  if (filter === "oldest") {
    sortedMovies.sort((a, b) => b.Year.localeCompare(a.Year));
    sortedMovies.reverse();
  }

  displayMovies(sortedMovies);
}

function filterMovies(event) {
  renderMovies(event.target.value);
}

function getMovies() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(renderMovies(filter));
    }, 1000);
  });
}

