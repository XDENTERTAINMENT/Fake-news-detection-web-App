import React, { useState } from "react";
import axios from "axios";


function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [confidence, setConfidence] = useState("");

  const handlePredict = async () => {
    try {
      const response = await axios.post("http://localhost:3000/predict", {
        text: text,
      });

      setResult(response.data.prediction);
      setConfidence(response.data.confidence);
    } catch (error) {
      console.error(error);
      setResult("Error connecting to server");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
        color: "white",
      }}
    >
      <div
        style={{
        
          width: "420px",
          padding: "25px",
          borderRadius: "15px",
          background: "rgba(0, 0, 0, 0.92)",
          boxShadow: "0 0 30px rgba(0,0,0,0.6)",
          textAlign: "center",
          backdropFilter: "blur(10px)",
        }}
      >
        <h1 style={{ marginBottom: "15px" }}>
          🧠 Fake News Detector
        </h1>

        {/* RESULT SCREEN */}
        <div
          style={{
            height: "120px",
            background: "#f7efef",
            borderRadius: "10px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: "15px",
            boxShadow: "inset 0 0 10px rgba(0,0,0,0.8)",
          }}
        >
          <h2 style={{ color: "black" }}>
            {result
              ? result === "REAL"
                ? "REAL ✅"
                : "FAKE ❌"
              : "Awaiting Input..."}
          </h2>
        </div>

        {/* CONFIDENCE BAR */}
        {confidence !== null && (
          <div
            style={{
              width: "70%",
              margin: "0 auto 20px auto",
            }}
          >
            <div
              style={{
                height: "8px",
                width: "100%",
                backgroundColor: "#333",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${confidence}%`,
                  background:
                    result === "REAL"
                      ? "linear-gradient(90deg, #00ff87, #60efff)"
                      : "linear-gradient(90deg, #ff4b2b, #ff416c)",
                  transition: "width 0.6s ease",
                }}
              ></div>
            </div>

            <p style={{ marginTop: "8px", fontSize: "14px" }}>
              Confidence: {confidence}%
            </p>
          </div>
        )}

        {/* TEXT AREA */}
        <textarea
          rows="4"
          placeholder="Paste news text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            width: "90%",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            marginBottom: "15px",
            resize: "none",
          }}
        />

        {/* BUTTON */}
        <button
          onClick={handlePredict}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            background: "linear-gradient(90deg, #00c6ff, #0072ff)",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) =>
            (e.target.style.opacity = "0.8")
          }
          onMouseOut={(e) =>
            (e.target.style.opacity = "1")
          }
        >
          Analyze News 🚀
        </button>
      </div>
    </div>
  );
}

export default App;