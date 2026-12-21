const API_KEY = `e2876a`;
// const searchForm = document.querySelector("#searchForm");
// // console.log(searchForm)
// const searchInput = document.querySelector(`#searchInput`);
// const moviesGrid = document.querySelector(`#moviesGrid`);

// let currentMovies = [];

// document.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const searchTerm = searchInput.value.trim();
//   // console.log(searchInput)
//   if (searchTerm) {
//     fetchMovies(searchTerm);
//   }
// });

// async function fetchMovies(searchTerm) {
//   const movies = await fetch(
//     `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`,
//   );
//   const moviesData = await movies.json();
//   if (moviesData.Response === "True") {
//     currentMovies = moviesData.Search;
//     displayMovies(currentMovies);
//   } else {
//     currentMovies = [];
//     moviesGrid.innerHTML = "<p> No movies found.</p>";
//   }
// }

// function displayMovies(movies) {
//   const movieResults = movies
//     .map((movie) => {
//       return `<div class="movie-card">
//           <img
//             class="movie-card__img"
//             src=${movie.Poster}
//             alt=""
//           />
//           <h2 class="movie-card__title">${movie.Title}</h2>
//           <p class="movie-card__year">${movie.Year}</p>
//         </div>`;
//     })
//     .join("");

//   moviesGrid.innerHTML = movieResults;
// }

// <div class="movie-card">
//           <img
//             class="movie-card__img"
//             src="https://m.media-amazon.com/images/M/MV5BNGE0YTVjNzUtNzJjOS00NGNlLTgxMzctZTY4YTE1Y2Y1ZTU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
//             alt=""
//           />
//           <h2 class="movie-card__title">The Avengers</h2>
//           <p class="movie-card__year">2012</p>
//         </div>


async function renderMovies(filter) {
  const moviesWrapper = document.querySelector('.movies');
const movies = await fetchMovies();

 
  if (filter === 'a-z'){
  movies.sort((a,b) => a.Title.localeCompare(b.Title))
  }
  if (filter === 'z-a'){
    movies.sort((a,b) => a.Title.localeCompare(b.Title))
    movies.reverse()
  }
  if (filter === 'newest') {
    movies.sort((a,b) => b.Year.localeCompare(a.Year))
  }
  if (filter === 'oldest') {
    movies.sort((a,b) => b.Year.localeCompare(a.Year))
    movies.reverse()
  }
  

const moviesHTML = movies
  .map((movie) => {
    return `<div class="movie-card">
      <img class="movie-card__img" src="${movie.Poster}" alt="" />
      <h2 class="movie-card__title">${movie.Title}</h2>
      <p class="movie-card__year">${movie.Year}</p>
    </div>`
  }).join("");

  console.log(movies)

moviesWrapper.innerHTML = moviesHTML;
}

function filterMovies(event) {
renderMovies(event.target.value)
}

setTimeout(() => {
  renderMovies();
});


async function fetchMovies() {
  const movies = await fetch(`https://www.omdbapi.com/?apikey=e2876a&s=marvel`,
  );
   const moviesData = await movies.json();
  return moviesData.Search || [];
}







