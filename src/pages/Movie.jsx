import { useEffect, useState } from "react";
import { Card } from "../components/UI/Card";
import axios from "axios";

export const Movie = () => {
  const [data, setData] = useState([]);

  const API = "https://www.omdbapi.com/?apikey=c6a136d1&s=titanic&page=1";
  const getMovieData = async () => {
    try {
     const res = await axios.get(API);
      console.log(res.data.Search);
      setData(res.data.Search);
    } catch (error) {
      console.error("Error", error);
      console.error("Error message", error.message);
      if (error.response) {
        console.error("Error status", error.response.status);
        console.error("Error data", error.response.data);
      }
    }
  };

  useEffect(() => {
    getMovieData();
  }, []);

  return (
    <ul className="container grid grid-four--cols">

      {data.map((curElem) => {
        return <Card key={curElem.imdbID} movieData={curElem} />;
      })}
    </ul>
  );
};
