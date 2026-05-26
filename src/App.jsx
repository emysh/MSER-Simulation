import { useState, useEffect } from "react";

export default function App() {
  const [energy, setEnergy] = useState(72);
  const [mode, setMode] = useState("ACTIVE");
  const [position, setPosition] = useState(0);
  const [message, setMessage] = useState("MOF Core Stable");

  useEffect(() => {
    const timer = setInterval(() => {
      setEnergy((prev) => Math.max(0, prev - 1));
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const moveLeft = () => {
    if (energy < 10) {
      setMode("SLEEP");
      setMessage("Low MOF Energy");
      return;
    }

    setPosition((p) => p - 40);
    setEnergy((e) => e - 5);
    setMode("MOVING");
    setMessage("Moving Left");
  };

  const moveRight = () => {
    if (energy < 10) {
      setMode("SLEEP");
      setMessage("Low MOF Energy");
      return;
    }

    setPosition((p) => p + 40);
    setEnergy((e) => e - 5);
    setMode("MOVING");
    setMessage("Moving Right");
  };

  const harvest = () => {
    setEnergy((e) => Math.min(100, e + 20));
    setMode("HARVESTING");
    setMessage("Thermoelectric Harvesting");
  };

  return (
    <div
      style={{
        background: "#050816",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Arial",
        padding: "30px",
        overflow: "hidden",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          color: "#00ffff",
          textAlign: "center",
        }}
      >
        MOF-Powered Soft Energy Robot
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#bbbbbb",
          maxWidth: "900px",
          margin: "20px auto",
          lineHeight: "1.7",
        }}
      >
        Interactive conceptual robot powered by Mg-doped MOF ion-channel
        transport, thermoelectric harvesting, and adaptive energy-aware control.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        <button onClick={moveLeft}>Move Left</button>
        <button onClick={moveRight}>Move Right</button>
        <button onClick={harvest}>Harvest Energy</button>
      </div>

      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
          fontSize: "22px",
        }}
      >
        Energy: {energy}% | Mode: {mode}
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "500px",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: `calc(50% + ${position}px)`,
            transform: "translateX(-50%)",
            transition: "1s",
          }}
        >
          {/* HEAD */}
          <div
            style={{
              width: "140px",
              height: "120px",
              background: "#111827",
              border: "4px solid cyan",
              borderRadius: "30px",
              margin: "0 auto",
              position: "relative",
              boxShadow: "0 0 30px cyan",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-evenly",
                marginTop: "40px",
              }}
            >
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  background: "cyan",
                  borderRadius: "50%",
                }}
              ></div>

              <div
                style={{
                  width: "18px",
                  height: "18px",
                  background: "magenta",
                  borderRadius: "50%",
                }}
              ></div>
            </div>
          </div>

          {/* BODY */}
          <div
            style={{
              width: "180px",
              height: "220px",
              background: "#1e293b",
              border: "4px solid magenta",
              borderRadius: "40px",
              margin: "20px auto",
              padding: "20px",
              boxShadow: "0 0 30px magenta",
            }}
          >
            <h2
              style={{
                color: "cyan",
                textAlign: "center",
              }}
            >
              UAX-1 MOF Core
            </h2>

            <div style={{ marginTop: "20px" }}>
              <p>Battery Voltage</p>

              <div
                style={{
                  width: "100%",
                  height: "12px",
                  background: "#333",
                  borderRadius: "10px",
                }}
              >
                <div
                  style={{
                    width: `${energy}%`,
                    height: "100%",
                    background: "cyan",
                    borderRadius: "10px",
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* LEGS */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "100px",
                background: "cyan",
                borderRadius: "20px",
              }}
            ></div>

            <div
              style={{
                width: "20px",
                height: "100px",
                background: "magenta",
                borderRadius: "20px",
              }}
            ></div>
          </div>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: "20px",
          color: "#00ffff",
          fontSize: "20px",
        }}
      >
        {message}
      </div>
    </div>
  );
}