const API_KEY = `e2876a`;
const searchForm = document.querySelector('#searchForm');
// console.log(searchForm) null
const searchInput = document.querySelector(`#searchInput`);
const moviesGrid = document.querySelector(`#moviesGrid`);

let currentMovies = [];


document.addEventListener('submit', (e) => {
  e.preventDefault();
  const searchTerm = searchInput.ariaValueMax.trim;
  // console.log(searchInput) null
  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

async function fetchMovies(searchTerm) {
  const movies = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`
  ); 
  const moviesData = await movies.json();
  if (DataTransfer.Response === 'True') {
    displayMovies(moviesData);
  }
  else{
    currentMovies = []
  }
}

function displayMovies(moviesData) {
  const movieResults = movies.map((movie) => {
    return 
    `<div class="movie-card">
          <img
            class="movie-card__img"
            src=${movie.Poster}
            alt=""
          />
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>`;
        })
        .join('');

moviesGrid.innerHTML = movieResults;
  }

