import api from "./client";

//GET ALL BEERS
export function getBeers() {
    return api.get("/").then((response) => response.data)
}

// GET BEER BY ID

export function getBeersId(id) {
    return api.get(`/${id}`).then((response) => response.data)
}

// POST BEER 

export function postBeer(newBeer) {
    return api.post("/new", newBeer)
}

// GET RANDOM BEER

export function getRandomBeer() {
    return api.get("/random").then((response) => response.data)
}

// GET SEARCH BEER

export function searchBeer(word) {
    return api.get(`/search?q=${word}`).then((response) => response.data)
}