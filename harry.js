const movieContent = document.querySelector("#movie-content")
const incBttn = document.querySelector("#inc-bttn")
const decBttn = document.querySelector("#dec-bttn")
const trailerBttn = document.querySelector("#trailer")
const readMoreBttn = document.querySelector("#read-more")

let index = 0
let movies = []
let trailerUrl = ""
let wikiUrl = ""

incBttn.addEventListener("click", () => {
    if (index < movies.length - 1) {
        index++
        console.log(index)
        movieDetails(movies[index])
    }
})

decBttn.addEventListener("click", () => {
    if (index > 0) {
        index--
        console.log(index)
        movieDetails(movies[index])
    }
})

trailerBttn.addEventListener("click", () => {
    if (trailerUrl) window.open(trailerUrl, "_blank")
})

readMoreBttn.addEventListener("click", () => {
    if (wikiUrl) window.open(wikiUrl, "_blank")
})

function movieDetails(data) {
    const movTitle = document.querySelector("#title")
    const dateRealse = document.querySelector("#date")
    const duration = document.querySelector("#duration")
    const type = document.querySelector("#type")
    const description = document.querySelector("#description")
    const posterImg = document.querySelector("#poster-img")

    movTitle.textContent = `${data.attributes.title || "unknow"}`
    dateRealse.textContent = `${data.attributes.release_date || "unknow"}`
    duration.textContent = `${data.attributes.running_time || "unknow"}`
    type.textContent = `${data.type || "unknow"}`
    description.textContent = `${data.attributes.summary
        ? data.attributes.summary.length > 240
            ? data.attributes.summary.substring(0, 240) + "..."
            : data.attributes.summary
        : "No summary available"
        }`
    posterImg.src = `${data.attributes.poster}`
    trailerUrl = data.attributes.trailer
    wikiUrl = data.attributes.wiki
}

async function updateUI() {
    movies = await fetchData();

    if (Array.isArray(movies) && movies.length > 0) {
        movieDetails(movies[index])
    } else {
        movieContent.innerHTML = "No movies found."
    }
}

async function fetchData() {
    let url = "https://api.potterdb.com/v1/movies"

    try {
        let response = await axios.get(url)
        console.log(response.data.data) // Debug API
        return response.data.data
    } catch (error) {
        console.log(error)
        return null
    }
}

updateUI()
