import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="brand">Numerology AI</div>
      </header>

      <main className="main">
        <section className="hero">
          <p className="eyebrow">AI-Powered Numerology</p>

          <h1>Discover what your numbers say.</h1>

          <p className="subtitle">
            Enter your date of birth to explore your numerology profile
            and receive a personalized interpretation.
          </p>

          <div className="card">
            <label htmlFor="dob">Date of Birth</label>

            <input
              id="dob"
              type="date"
            />

            <button type="button">
              Generate Reading
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;