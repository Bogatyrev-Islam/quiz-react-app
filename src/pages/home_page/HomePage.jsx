import quizImage from "../../assets/exam.png";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="homepage">
      <div className="screen-content left-column">
        <h1>Создавай и проходи тесты</h1>
        <h2>Ваши знания. Ваши вопросы. Ваши квизы.</h2>

        <p
          style={{
            textAlign: "center",
            margin: "25px 0",
            color: "rgba(0, 0, 0, 0.6)",
          }}
        >
          Платформа, где вы можете создавать собственные тесты и квизы или
          проходить те, что сделали другие. Простой конструктор позволяет
          собрать тест за несколько минут, а готовая ссылка — поделиться им с
          кем угодно.
        </p>

        <div
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            marginTop: "40px",
          }}
        >
          <Link to="/create">
            <button className="home-btn">Создать тест</button>
          </Link>
          <Link to="/1">
            <button className="home-btn secondary">Пройти тест</button>
          </Link>
        </div>

        <div className="quiz-info" style={{ marginTop: "50px" }}>
          <span>1000+ тестов</span>
          <span>500+ авторов</span>
          <span>Бесплатно</span>
        </div>
      </div>

      <div className="right-column">
        <img src={quizImage} alt="Квизы и тесты" className="hero-image" />
      </div>

      <style>{`
                .homepage {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 100vh;
                    gap: 60px;
                    max-width: 1200px;
                    margin: 30px auto;
                    padding: 40px 20px;
                }

                .left-column {
                    flex: 1;
                    margin: 0;
                    width: auto;
                }

                .right-column {
                    flex: 1;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                .hero-image {
                    width: 100%;
                    max-width: 450px;
                    height: auto;
                    border-radius: 30px;
                    object-fit: cover;
                }

                .home-btn {
                    min-width: 180px;
                    padding: 16px 32px;
                    background-color: #58cc02;
                    border: 2px solid #4aab02;
                    border-bottom: 5px solid #4aab02;
                    color: white;
                    cursor: pointer;
                    font-size: 18px;
                    font-weight: 600;
                    border-radius: 15px;
                    transition: transform 0.2s ease;
                }

                .home-btn:active {
                    transform: scale(0.97);
                }

                .home-btn.secondary {
                    background-color: white;
                    color: #58cc02;
                    border: 2px solid #58cc02;
                    border-bottom: 5px solid #58cc02;
                }
                .screen-content {
                    margin: 0;
                    padding: 25px;
                    border-radius: 30px;
                    background-color: rgb(255, 255, 255);
                    color: rgba(0, 0, 0, 0.7);
                    font-size: 20px;
                }

                .screen-content h1 {
                    text-align: center;
                    font-size: 48px;
                    font-weight: 600;
                    margin-bottom: 16px;
                }

                .screen-content h2 {
                    text-align: center;
                    font-weight: 600;
                    font-size: 24px;
                    color: rgba(0, 0, 0, 0.6);
                }

                .quiz-info {
                    margin: 25px 0;
                    color: rgba(0, 0, 0, 0.5);
                    display: flex;
                    flex-direction: row;
                    flex-wrap: wrap;
                    align-items: center;
                    justify-content: center;
                    gap: 20px;
                }

                .quiz-info span {
                    text-align: center;
                    padding: 10px 20px;
                    font-size: 16px;
                    font-weight: 500;
                    background: #f5f5f5;
                    border-radius: 30px;
                }
                @media (max-width: 900px) {
                    .homepage {
                        flex-direction: column;
                        gap: 30px;
                        padding: 60px 20px;
                    }
                    
                    .left-column {
                        width: 100%;
                        max-width: 600px;
                    }
                    
                    .right-column {
                        order: -1;
                    }
                    
                    .hero-image {
                        max-width: 300px;
                    }
                    
                    .screen-content h1 {
                        font-size: 36px;
                    }
                    
                    .screen-content h2 {
                        font-size: 20px;
                    }
                    
                    .home-btn {
                        min-width: 150px;
                        padding: 12px 24px;
                        font-size: 16px;
                    }
                }

                @media (max-width: 480px) {
                    .screen-content h1 {
                        font-size: 28px;
                    }
                    
                    .home-btn {
                        min-width: 130px;
                        padding: 10px 20px;
                    }
                    
                    .quiz-info span {
                        font-size: 14px;
                        padding: 6px 12px;
                    }
                }
            `}</style>
    </div>
  );
}

export default HomePage;
