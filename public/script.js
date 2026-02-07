
const movieList = document.getElementById('movieList')
const searchInput = document.getElementById('searchInput')

async function loadPopularMovies() {
    try {
        const response = await fetch('/api/movies/popular')
        const movies = await response.json()
        renderMovies(movies)
    } catch (error) {
        movieList.innerHTML = `<p>Gagal memuat data film.</p>`
    }
}

async function searchMovie() {
    const keyword = searchInput.value.trim()

    if (keyword === '') {
        loadPopularMovies()
        return
    }

    try {
        const response = await fetch(`/api/movies/search?keyword=${keyword}`)
        const movies = await response.json()
        renderMovies(movies)
    } catch (error) {
        movieList.innerHTML = `<p>Gagal melakukan pencarian.</p>`
    }
}

function renderMovies(movies) {
    movieList.innerHTML = ''

    if (movies.length === 0) {
        movieList.innerHTML = `<p>Tidak ada film ditemukan.</p>`
        return
    }

    movies.forEach(movie => {
        const poster = movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : 'https://via.placeholder.com/300x450?text=No+Image'

        movieList.innerHTML += `
            <div class="movie-card">
                <img src="${poster}" alt="${movie.title}">
                <div class="movie-content">
                    <div class="movie-title">${movie.title}</div>
                    <div class="movie-overview">
                        ${movie.overview || 'Deskripsi tidak tersedia.'}
                    </div>
                </div>
            </div>
        `
    })
}

// auto load saat halaman dibuka
document.addEventListener('DOMContentLoaded', loadPopularMovies)
