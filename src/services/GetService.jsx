import axios from "axios";

const api = axios.create({
  baseURL: "https://www.omdbapi.com/?apikey=c6a136d1&s=titanic&page=1",
});

//creating a get req function
export const getMovie = () => {
    return api.get("https://www.omdbapi.com/?apikey=c6a136d1&s=titanic&page=1");
}