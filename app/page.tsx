export default function Home() {
  return (
    <main
      style={{
        fontFamily: "system-ui",
        background: "#ffffff",
        color: "#0f172a",
      }}
    >
      {/* HERO */}
      <section
        style={{
          padding: "100px 20px",
          textAlign: "center",
          background: "linear-gradient(135deg,#eef2ff,#ffffff)",
        }}
      >
        <h1
          style={{
            fontSize: 60,
            fontWeight: 900,
          }}
        >
          Maalima English School
        </h1>

        <p
          style={{
            marginTop: 20,
            fontSize: 22,
            color: "#475569",
          }}
        >
          Онлайн-школа английского языка
        </p>

        <button
          style={{
            marginTop: 40,
            padding: "16px 34px",
            background: "#111827",
            color: "white",
            border: "none",
            borderRadius: 14,
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          Попробовать бесплатно
        </button>
      </section>

      {/* FEATURES */}
      <section
        style={{
          padding: "80px 20px",
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: 40,
            fontWeight: 800,
          }}
        >
          Почему выбирают нас
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: 20,
            marginTop: 50,
          }}
        >
          {[
            "Индивидуальные занятия",
            "Гибкий график",
            "Преподаватели высокого уровня",
            "Интерактивная платформа",
            "Уроки для детей и взрослых",
            "Бесплатный пробный урок",
          ].map((item, i) => (
            <div
              key={i}
              style={{
                padding: 24,
                borderRadius: 18,
                border: "1px solid #e2e8f0",
                boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
                background: "white",
              }}
            >
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                {item}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* COURSES */}
      <section
        style={{
          padding: "80px 20px",
          background: "#f8fafc",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: 40,
            fontWeight: 800,
          }}
        >
          Курсы
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: 20,
            maxWidth: 1100,
            margin: "50px auto 0",
          }}
        >
          {[
            "Английский для детей",
            "Английский для взрослых",
            "Business English",
            "Разговорный английский",
            "Подготовка к экзаменам",
          ].map((course, i) => (
            <div
              key={i}
              style={{
                background: "white",
                padding: 24,
                borderRadius: 18,
                border: "1px solid #e2e8f0",
                boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
              }}
            >
              <h3
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {course}
              </h3>

              <p
                style={{
                  marginTop: 10,
                  color: "#64748b",
                }}
              >
                Онлайн обучение с преподавателем и практикой.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "100px 20px",
          textAlign: "center",
          background: "#0f172a",
          color: "white",
        }}
      >
        <h2
          style={{
            fontSize: 42,
            fontWeight: 900,
          }}
        >
          Начните изучать английский уже сегодня
        </h2>

        <p
          style={{
            marginTop: 20,
            color: "#cbd5e1",
            fontSize: 18,
          }}
        >
          Первый урок бесплатно
        </p>

        <button
          style={{
            marginTop: 35,
            padding: "16px 34px",
            background: "white",
            color: "#111827",
            border: "none",
            borderRadius: 14,
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          Записаться на урок
        </button>
      </section>
    </main>
  );
}