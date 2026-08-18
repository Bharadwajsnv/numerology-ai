import { useState } from "react";
import "./App.css";

interface NumerologyResult {
  dateOfBirth: string;
  numerology: {
    lifePathNumber: number;
  };
}

function App() {
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [result, setResult] = useState<NumerologyResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateReading() {
    if (!dateOfBirth) {
      setError("Please select your date of birth.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        "http://localhost:5001/api/numerology",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            dateOfBirth
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to generate reading"
      );
    } finally {
      setLoading(false);
    }
  }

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
            Enter your date of birth to explore your numerology
            profile.
          </p>

          <div className="card">
            <label htmlFor="dob">Date of Birth</label>

            <input
              id="dob"
              type="date"
              value={dateOfBirth}
              onChange={(event) =>
                setDateOfBirth(event.target.value)
              }
            />

            <button
              type="button"
              onClick={generateReading}
              disabled={loading}
            >
              {loading ? "Calculating..." : "Generate Reading"}
            </button>

            {error && (
              <p className="error">{error}</p>
            )}

            {result && (
              <div className="result">
                <p className="result-label">
                  Your Life Path Number
                </p>

                <div className="number">
                  {result.numerology.lifePathNumber}
                </div>

                <p className="result-date">
                  Based on {result.dateOfBirth}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;