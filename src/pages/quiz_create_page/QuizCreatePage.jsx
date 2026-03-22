import "./QuizCreatePage.css";
import { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";

function QuizCreatePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [preview, setPreview] = useState("");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [newQuestion, setNewQuestion] = useState({
    question: "",
    options: ["", ""],
    correctIndex: 0,
    explanation: "",
  });

  const [optionsCount, setOptionsCount] = useState(2);

  const handleOptionsCountChange = (count) => {
    const newCount = Math.max(2, count);
    const currentOptions = [...newQuestion.options];

    if (newCount > currentOptions.length) {
      for (let i = currentOptions.length; i < newCount; i++) {
        currentOptions.push("");
      }
    } else if (newCount < currentOptions.length) {
      currentOptions.splice(newCount);
      if (newQuestion.correctIndex >= newCount) {
        setNewQuestion({ ...newQuestion, correctIndex: 0 });
      }
    }

    setOptionsCount(newCount);
    setNewQuestion({ ...newQuestion, options: currentOptions });
  };

  const addQuestion = () => {
    if (!newQuestion.question.trim()) {
      setMessage("Введите текст вопроса");
      return;
    }
    if (newQuestion.options.some((opt) => !opt.trim())) {
      setMessage("Заполните все варианты ответов");
      return;
    }
    if (!newQuestion.explanation.trim()) {
      setMessage("Введите пояснение к ответу");
      return;
    }

    setQuestions([
      ...questions,
      {
        id: questions.length,
        question: newQuestion.question,
        options: newQuestion.options,
        correctIndex: newQuestion.correctIndex,
        explanation: newQuestion.explanation,
      },
    ]);

    setNewQuestion({
      question: "",
      options: ["", ""],
      correctIndex: 0,
      explanation: "",
    });
    setOptionsCount(2);
    setMessage("");
  };

  const removeQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const createQuiz = async () => {
    if (questions.length === 0) {
      setMessage("Добавьте хотя бы один вопрос");
      return;
    }

    const quizData = {
      results: questions,
    };

    if (title.trim()) {
      quizData.title = title.trim();
    }

    if (preview.trim()) {
      quizData.preview = preview.trim();
    }

    quizData.date = new Date().toLocaleDateString("ru-RU");

    setLoading(true);
    try {
      const response = await axios.post(
        "https://7e87b1ed450193dd.mokky.dev/quizzes",
        quizData,
      );
      const quizId = response.data.id;

      navigate(`/${quizId}`);
    } catch (err) {
      console.error(err);
      setMessage("Ошибка при создании теста");
      setLoading(false);
    }
  };

  return (
    <div className="screen-content">
      <h3>Описание</h3>

      <div className="form-group">
        <input
          type="text"
          placeholder="Название теста"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <input
          type="text"
          placeholder="Ссылка на превью"
          value={preview}
          onChange={(e) => setPreview(e.target.value)}
        />
      </div>

      <h3>Добавить вопрос</h3>

      <div className="form-group">
        <textarea
          placeholder="Вопрос"
          value={newQuestion.question}
          onChange={(e) =>
            setNewQuestion({ ...newQuestion, question: e.target.value })
          }
          rows="2"
        />
      </div>

      <div className="form-group">
        {newQuestion.options.map((opt, idx) => (
          <input
            className="option-input"
            key={idx}
            type="text"
            placeholder={`Вариант ${idx + 1}`}
            value={opt}
            onChange={(e) => {
              const newOptions = [...newQuestion.options];
              newOptions[idx] = e.target.value;
              setNewQuestion({ ...newQuestion, options: newOptions });
            }}
          />
        ))}
      </div>

      <div className="form-group">
        <div className="options-count">
          <button
            type="button"
            onClick={() => handleOptionsCountChange(optionsCount - 1)}
            disabled={optionsCount <= 2}
            className="count-btn"
          >
            Удалить
          </button>
          <span className="count-number">{optionsCount}</span>
          <button
            type="button"
            onClick={() => handleOptionsCountChange(optionsCount + 1)}
            className="count-btn"
          >
            Добавить
          </button>
        </div>
      </div>

      <div className="form-group">
        <select
          value={newQuestion.correctIndex}
          onChange={(e) =>
            setNewQuestion({
              ...newQuestion,
              correctIndex: Number(e.target.value),
            })
          }
        >
          {newQuestion.options.map((_, idx) => (
            <option key={idx} value={idx}>
              Правильный ответ: Вариант {idx + 1}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <textarea
          placeholder="Пояснение к ответу"
          value={newQuestion.explanation}
          onChange={(e) =>
            setNewQuestion({ ...newQuestion, explanation: e.target.value })
          }
          rows="2"
        />
      </div>

      <button onClick={addQuestion} className="btn-add">
        Добавить вопрос
      </button>

      {questions.length > 0 && (
        <>
          <h3>Добавленные вопросы ({questions.length})</h3>
          {questions.map((q, idx) => (
            <div key={idx} className="question-item">
              <div className="question-header">
                <h3>
                  {idx + 1}. {q.question}
                </h3>
                <p onClick={() => removeQuestion(idx)} className="btn-remove">
                  Удалить
                </p>
              </div>
              <ul>
                {q.options.map((opt, i) => (
                  <li key={i} className={i === q.correctIndex ? "correct" : ""}>
                    {opt}
                  </li>
                ))}
              </ul>
              <p>{q.explanation}</p>
            </div>
          ))}
        </>
      )}

      {message && <p className="message">{message}</p>}

      <button onClick={createQuiz} disabled={loading} className="btn">
        {loading ? "Создание..." : "Создать тест"}
      </button>
    </div>
  );
}

export default QuizCreatePage;
