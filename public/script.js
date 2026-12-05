const openAddForm = document.getElementById('openAddForm');
const addDialog = document.getElementById('add-dialog');
const closeAdd = document.getElementById('closeAdd');
const moviesContainer = document.getElementById('moviesContainer');
const addForm = document.getElementById('addForm');
const successMsgSection = document.getElementById('successMsgSection')
const successMsg = document.getElementById('successMessage');

openAddForm.addEventListener('click', () => {
    addDialog.showModal();
})
closeAdd.addEventListener('click', () => {
    addDialog.close();
    successMsgSection.style.display = 'flex';
    successMsg.innerText = "Form closed!"
})
document.getElementById('closeMsgBtn').addEventListener('click', () => {
    successMsgSection.style.display = 'none';
})

addForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const director = document.getElementById('director').value;
    const hero = document.getElementById('hero').value;
    const heroine = document.getElementById('heroine').value;
    const genre = document.getElementById('genre').value;
    const year = document.getElementById('year').value;
    const rating = Number(document.getElementById('rating').value);
    const description = document.getElementById('description').value;
    const poster = document.getElementById('poster').files[0];

    const formData = new FormData();

    formData.append('name', name);
    formData.append('director', director);
    formData.append('hero', hero);
    formData.append('heroine', heroine);
    formData.append('genre', genre);
    formData.append('year', year);
    formData.append('rating', rating);
    formData.append('description', description);
    formData.append('poster', poster);


    try {
        const response = await fetch('/movies', {
            method: "POST",
            body: formData
        })
        const data = await response.json()
        addForm.reset();
        addDialog.close();
        window.location.href = './index.html';
        successMsgSection.style.display = 'flex';
        successMsg.innerText = `${data.message}`
    } catch (err) {
        console.log(err);
        successMsg.innerText = `${err.message}`
    }
})

async function getMovies() {
    try {
        const response = await fetch('/movies');
        const data = await response.json();


        if (!response.ok) {
            throw new Error(`${data.message}`);
        }

        if (data.movies.length === 0) {
            return document.getElementById('noMovies').style.display = 'flex';
        }
        let str = '';

        data.movies.forEach((movie) => {
            str += `
            
            <a href="./pages/movieDetails.html?id=${movie._id}" class="flex flex-col gap-2 max-w-50 bg-violet-100/80 p-2 rounded-xl
                    hover:cursor-pointer transform-all delay-100 ease-in duration-100 hover:-translate-y-2
                    shadow-gray-400 hover:shadow-xl">
                    <img src="${movie.poster}" alt="poster" class="object-cover object-center h-80">
                    <div class="flex flex-col gap-4 items-start">
                        <p class="text-normal font-bold">${movie.name}</p>
                        <p class="text-sm text-gray-500">Directed by <span class="text-gray-800 font-bold">${movie.director}</span></p>
                        <p class="text-sm text-gray-500">Starring <span class="text-gray-800 font-bold">${movie.hero}, ${movie.heroine}</span></p>
                        <p class="text-sm text-red-500 font-bold">${movie.genre}</p>
                        <p class="flex gap-1 items-center">${movie.rating}<img src="./assets/star.svg" alt=""></p>
                    </div>
                </a>
            
            `
        })

        moviesContainer.innerHTML = str;
    } catch (err) {
        console.log(err);
        successMsg.innerText = `${err.message}`
    }
}


getMovies();