import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import logo from "../../assets/logo.png";
import "./Header.css";

function Header() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleSearchInput = async (value) => {
    setSearchQuery(value);

    if (!value.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    const query = value.trim();

    if (!isNaN(query) && query !== "") {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    try {
      const response = await axios.get(
        "https://7e87b1ed450193dd.mokky.dev/quizzes",
      );
      const allQuizzes = response.data;

      const filtered = allQuizzes.filter((quiz) => {
        if (!quiz.title) return false;
        return quiz.title.toLowerCase().includes(query.toLowerCase());
      });

      setSearchResults(filtered);
      setShowResults(filtered.length > 0);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    const query = searchQuery.trim();

    if (!isNaN(query) && query !== "") {
      navigate(`/${query}`);
      setSearchQuery("");
      setShowResults(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      if (searchResults.length === 1) {
        navigate(`/${searchResults[0].id}`);
        setSearchQuery("");
        setShowResults(false);
      } else {
        handleSearch();
      }
    }
  };

  const selectQuiz = (id) => {
    navigate(`/${id}`);
    setSearchQuery("");
    setShowResults(false);
  };

  return (
    <header>
      <Link to="/">
        <img src={logo} alt="" style={{ height: 50 }} />
      </Link>
      <div className="aaa">
        <div className="search-container">
          <div className="search">
            <input
              className="search-inp"
              type="text"
              placeholder="Введите ID или название"
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="search-btn" onClick={handleSearch}>
              Найти
            </button>
          </div>

          {showResults && searchResults.length > 0 && (
            <div className="search-dropdown">
              {searchResults.map((quiz) => (
                <div
                  key={quiz.id}
                  className="search-result-item"
                  onClick={() => selectQuiz(quiz.id)}
                >
                  <div className="result-title">
                    <strong>{quiz.title || "Без названия"}</strong>
                  </div>
                  <div className="result-info">
                    <span>ID: {quiz.id}</span>
                    <span>Вопросов: {quiz.results?.length || 0}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <nav>
          <Link to="/create">
            <button>Создать тест</button>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
