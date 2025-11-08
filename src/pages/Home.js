import React, { useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import ResultCard from "../components/ResultCard";
import ReportFoundForm from "../components/ReportFoundForm";

const Home = () => {
  const [person, setPerson] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (id) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/people/${id}`);
      setPerson(res.data);
      setError("");
    } catch {
      setPerson(null);
      setError("No record found.");
    }
  };

  return (
    <div className="home-page">
      <h1>Indangamuntu Finder</h1>
      <SearchBar onSearch={handleSearch} />
      {error && <p>{error}</p>}
      {person && <ResultCard person={person} />}
      <ReportFoundForm />
    </div>
  );
};

export default Home;
