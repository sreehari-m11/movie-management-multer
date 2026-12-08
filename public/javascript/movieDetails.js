const description = document.getElementById('movieDescription');
const director = document.getElementById('directorName');
const actors = document.getElementById('actorsNames');
const rating = document.getElementById('ratingNum');
const genre = document.getElementById('genreName');
const year = document.getElementById('releaseYear');
const poster = document.getElementById('moviePoster');

const editForm = document.getElementById('editForm');

const message = document.getElementById('successMessage');
const successMsgSection = document.getElementById('successMsgSection');
const closeMsgBtn = document.getElementById("closeMsgBtn");
const deleteBtn = document.getElementById('deleteBtn');
const confirmDialog = document.getElementById('deleteConfirm');
const cancelDeleteBtn = document.getElementById('cancelBtn');
const confirmDeleteBtn = document.getElementById('confirmBtn');

const editDialog = document.getElementById('edit-dialog');

const openEditForm = document.getElementById('openEditForm');

openEditForm.addEventListener('click', () => {
    editDialog.showModal();
})

document.getElementById('closeEdit').addEventListener('click', () => {
    editDialog.close()
})

deleteBtn.addEventListener('click', () => {
    confirmDialog.showModal();
})

cancelDeleteBtn.addEventListener('click', () => {
    confirmDialog.close();
})


closeMsgBtn.addEventListener('click', () => {
    successMsgSection.style.display = 'none';
})

const params = new URLSearchParams(window.location.search);
const id = params.get('id');

async function getMovieDetails() {
    try {
        const response = await fetch(`/movies/${id}`);
        const data = await response.json();
        const movie = data.movie;

        if (!response.ok) {
            throw new Error(data.message);
        }

        document.getElementById('movieTitle').innerText = movie.name;
        description.innerText = `${movie.description}`;
        director.innerText = `${movie.director}`;
        actors.innerText = `${movie.hero}, ${movie.heroine} `
        rating.innerText = `${movie.rating}`;
        genre.innerText = `${movie.genre}`;
        year.innerText = `${movie.year}`;
        poster.setAttribute('src', `${movie.poster}`)

        document.getElementById('imdb').setAttribute('href', `https://www.imdb.com/find/?q=${movie.name}`);


        document.getElementById('name').value = movie.name;
        document.getElementById('director').value = movie.director;
        document.getElementById('hero').value = movie.hero;
        document.getElementById('heroine').value = movie.heroine;
        document.getElementById('genre').value = movie.genre;
        document.getElementById('year').value = movie.year;
        document.getElementById('rating').value = movie.rating;
        document.getElementById('description').value = movie.description;
    } catch (err) {
        console.log(err.message);
        successMsgSection.style.display = 'flex';
        message.innerText = `${err.message}`;
    }
}


editForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(editForm);
    try {
        const response = await fetch(`/movies/${id}`, {
            method: 'PUT',
            body: formData
        })

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        editDialog.close();

        message.innerText = data.message;
        successMsgSection.style.display = 'flex';

        await getMovieDetails();

    } catch (error) {
        console.log(error);

        message.innerText = error.message;
        successMsgSection.style.display = 'flex';
    }
})


confirmDeleteBtn.addEventListener('click', async () => {
    try {
        const response = await fetch(`/movies/${id}`, {
            method: 'DELETE'
        })

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }


        window.location.href = '/';

    } catch (err) {
        console.log(err)

        message.innerText = err.message
        successMsgSection.style.display = 'flex';
    }
})



getMovieDetails();