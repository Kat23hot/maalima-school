export default function Home() {
  return (
    <main style={{ fontFamily: "system-ui", background: "#f8fafc", padding: 40 }}>
      
      <h1 style={{ fontSize: 48, fontWeight: 900 }}>
        Maalima English School
      </h1>

      <p style={{ fontSize: 18, marginTop: 10 }}>
        Онлайн-школа англійської мови
      </p>

      <button style={{
        marginTop: 30,
        padding: "14px 28px",
        background: "#0f172a",
        color: "white",
        border: "none",
        borderRadius: 10,
        cursor: "pointer"
      }}>
        Спробувати безкоштовно
      </button>

    </main>
  );
}
