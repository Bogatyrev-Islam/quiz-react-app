import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import HomePage from "./pages/home_page/HomePage";
import QuizPage from "./pages/quiz_page/QuizPage";
import QuizCreatePage from "./pages/quiz_create_page/QuizCreatePage";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<QuizPage />} />
        <Route path="/create" element={<QuizCreatePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
