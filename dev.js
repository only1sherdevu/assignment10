const movieInput = document.getElementById("textarea");
const addMovieBtn = document.getElementById("addMovieBtn");
const clearListBtn = document.getElementById("clearListBtn");
const movieList = document.getElementById("movielist");
const movieCount = document.getElementById("moviecount");
let movies=[];

// Function to update displayed list
function updateMovieList() {
  movieList.innerHTML = "";

  movies.forEach((movie, index) => {
    const li = document.createElement("li");
    li.textContent = movie;

    // Remove movie on click
    li.addEventListener("click", () => {
      movies.splice(index, 1);
      updateMovieList();
    });

    movieList.appendChild(li);
  });

  movieCount.textContent = `Total Movies: ${movies.length}`;
}

// Add movie when button clicked
addMovieBtn.addEventListener("click", () => {
  const movieName = movieInput.value.trim();

  if (movieName === "") {
    alert("Please enter a movie name!");
    return;
  }

  movies.push(movieName);
  movieInput.value = "";
  updateMovieList();
});

// Clear entire list
clearListBtn.addEventListener("click", () => {
  if (movies.length === 0) return;
  if (confirm("Are you sure you want to clear the list?")) {
    movies = [];
    updateMovieList();
  }
});

// Allow pressing "Enter" to add movie
movieInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addMovieBtn.click();
  }
});