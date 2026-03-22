import "./QuizPage.css";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function QuizPage() {
  const { id } = useParams();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizInfo, setQuizInfo] = useState(null);
  const [quizData, setQuizData] = useState([]);
  const [showDetails, setShowDetails] = useState(false);

  const [screen, setScreen] = useState("start");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`https://7e87b1ed450193dd.mokky.dev/quizzes/${id}`)
      .then((response) => {
        setQuizInfo(response.data);
        setQuizData(response.data.results);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ошибка загрузки:", err);
        setError("Не удалось загрузить тест");
        setLoading(false);
      });
  }, [id]);

  const currentQuizData = quizData[currentQuestion] || {};

  const correctAnswers = quizData.reduce((count, q, idx) => {
    return count + (answers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  function checkAnswer(index) {
    setAnswers({ ...answers, [currentQuestion]: index });
  }

  function startQuiz() {
    setScreen("quiz");
  }

  function showResults() {
    setScreen("results");
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setAnswers({});
    setScreen("quiz");
  }

  if (loading) {
    return <div>Загрузка...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!quizData.length) {
    return <div>Тест не найден</div>;
  }

  if (screen === "start") {
    return (
      <div className="screen-content">
        {quizInfo.preview ? (
          <img src={quizInfo.preview} className="quiz-preview" alt="Preview" />
        ) : (
          <img
            className="quiz-preview"
            src="https://www.europarl.europa.eu/resources/library/images/20250414PHT27988/20250414PHT27988_original.png"
            alt=""
          />
        )}
        <h2>{quizInfo?.title || "Без названия"}</h2>
        <div className="quiz-info">
          <p>{"Адрес: " + (quizInfo?.id || id)}</p>
          <p>{quizData.length} вопрос(ов)</p>
          <p>{quizInfo?.date || "-"}</p>
        </div>
        <button onClick={startQuiz} className="btn">
          Начать тест
        </button>
      </div>
    );
  }

  if (screen === "results") {
    const percent = ((correctAnswers / quizData.length) * 100).toFixed();

    return (
      <div className="screen-content">
        <img
          className="sticker"
          src="https://cdn-icons-png.flaticon.com/512/2278/2278992.png"
          alt=""
        />
        <h1
          style={{
            color:
              percent < 20
                ? "#FF4B4B"
                : percent < 40
                  ? "#ffd900"
                  : percent < 60
                    ? "orange"
                    : percent < 80
                      ? "#1CB0F6"
                      : "#58cc02",
          }}
        >
          {percent}%
        </h1>
        <h2>
          Правильных: {correctAnswers}/{quizData.length}
        </h2>
        <p
          className="more-details"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? "Скрыть" : "Подробнее"}
        </p>
        <div className={"details" + (showDetails ? ".show" : "")}>
          {quizData.map((question, idx) => {
            const isCorrect = answers[idx] === question.correctIndex;
            return (
              <div key={idx}>
                <h3>
                  {idx + 1}. {question.question}
                </h3>

                {isCorrect ? (
                  <ul>
                    <li className="correct">
                      {question.options[answers[idx]] || "Не отвечен"}
                    </li>
                    <p>{question.explanation}</p>
                  </ul>
                ) : (
                  <ul>
                    <li className="uncorrected">
                      {question.options[answers[idx]] || "Не отвечен"}
                    </li>
                    <p>Правильный вариант:</p>
                    <li>{question.options[question.correctIndex]}</li>
                    <p>{question.explanation}</p>
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        <button onClick={restartQuiz} className="btn">
          Пройти еще раз
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="screen-content">
        <h3>
          {currentQuizData.id + 1}. {currentQuizData.question}
        </h3>
        <ul>
          {currentQuizData.options?.map((option, idx) => (
            <li
              key={idx}
              onClick={() => checkAnswer(idx)}
              className={answers[currentQuestion] === idx ? "active" : ""}
            >
              {option}
            </li>
          ))}
        </ul>

        <div className="controller">
          <button
            onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
          >
            Назад
          </button>
          <span>
            {currentQuestion + 1}/{quizData.length}
          </span>
          <button
            onClick={() => {
              if (currentQuestion === quizData.length - 1) {
                showResults();
              } else {
                setCurrentQuestion((prev) =>
                  Math.min(quizData.length - 1, prev + 1),
                );
              }
            }}
            // disabled={answers[currentQuestion] === undefined}
          >
            {currentQuestion === quizData.length - 1 ? "Завершить" : "Вперед"}
          </button>
        </div>
      </div>
    </>
  );
}

export default QuizPage;
