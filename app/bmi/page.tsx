"use client";

import { useState } from "react";
import Link from "next/link";

type WeightUnit = "kg" | "lb";
type HeightUnit = "cm" | "in" | "ftin";

export default function BMICalculator() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);

  const [feet, setFeet] = useState(0);
  const [inches, setInches] = useState(0);

  const [weightUnit, setWeightUnit] = useState<WeightUnit>("kg");
  const [heightUnit, setHeightUnit] = useState<HeightUnit>("cm");

  const [bmi, setBmi] = useState<number | null>(null);

  const convertWeight = () =>
    weightUnit === "lb" ? weight * 0.453592 : weight;

  const convertHeight = () => {
    if (heightUnit === "cm") return height / 100;
    if (heightUnit === "in") return (height * 2.54) / 100;

    const totalInches = feet * 12 + inches;
    return (totalInches * 2.54) / 100;
  };

  const calculateBMI = () => {
    const kg = convertWeight();
    const m = convertHeight();

    if (!kg || !m) return;

    const result = kg / (m * m);
    setBmi(parseFloat(result.toFixed(1)));
  };

  const getCategory = (bmi: number) => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal";
    if (bmi < 30) return "Overweight";
    return "Obese";
  };

  return (
    <main style={styles.container}>
      {/* NAV */}
      <div style={styles.nav}>
        <Link href="/" style={styles.link}>Home</Link>
        <Link href="/planner" style={styles.link}>Planner</Link>
        <Link href="/workouts" style={styles.link}>Workouts</Link>
        <Link href="/calories" style={styles.link}>Calories</Link>
      </div>

      <h1 style={styles.title}>BMI Calculator</h1>

      {/* RESULT (TOP) */}
      {bmi && (
        <section style={styles.resultCard}>
          <div style={styles.bmiValue}>{bmi}</div>
          <p style={styles.category}>{getCategory(bmi)}</p>
        </section>
      )}

      {/* FORM CARD */}
      <section style={styles.card}>
        {/* ROW 1: WEIGHT */}
        <div style={styles.block}>
          <input
            type="number"
            placeholder="Weight"
            onChange={(e) => setWeight(Number(e.target.value))}
            style={styles.input}
          />

          <select
            value={weightUnit}
            onChange={(e) => setWeightUnit(e.target.value as WeightUnit)}
            style={styles.select}
          >
            <option value="kg">kg</option>
            <option value="lb">lb</option>
          </select>
        </div>

        {/* ROW 2: HEIGHT TYPE */}
        <div style={styles.block}>
          <select
            value={heightUnit}
            onChange={(e) => setHeightUnit(e.target.value as HeightUnit)}
            style={styles.selectFull}
          >
            <option value="cm">cm</option>
            <option value="in">in</option>
            <option value="ftin">ft + in</option>
          </select>
        </div>

        {/* ROW 3: HEIGHT INPUTS (ONLY IF ft/in) */}
        {heightUnit === "ftin" && (
          <div style={styles.block}>
            <input
              type="number"
              placeholder="Feet"
              onChange={(e) => setFeet(Number(e.target.value))}
              style={styles.input}
            />

            <input
              type="number"
              placeholder="Inches"
              onChange={(e) => setInches(Number(e.target.value))}
              style={styles.input}
            />
          </div>
        )}

        {/* ROW 3 ALT: cm/in input */}
        {heightUnit !== "ftin" && (
          <div style={styles.block}>
            <input
              type="number"
              placeholder={heightUnit === "cm" ? "cm" : "inches"}
              onChange={(e) => setHeight(Number(e.target.value))}
              style={styles.input}
            />
          </div>
        )}

        {/* BUTTON */}
        <button onClick={calculateBMI} style={styles.button}>
          Calculate BMI
        </button>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #0f172a, #111827)",
    color: "white",
    fontFamily: "system-ui",
    padding: 40,
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },

  nav: {
    display: "flex",
    gap: 12,
    marginBottom: 20
  },

  link: {
    color: "white",
    opacity: 0.7,
    textDecoration: "none"
  },

  title: {
    fontSize: 38,
    fontWeight: 800,
    marginBottom: 20
  },

  card: {
    width: "100%",
    maxWidth: 420,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 14,
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 12
  },

  block: {
    display: "flex",
    flexDirection: "column",
    gap: 8
  },

  input: {
    padding: 10,
    borderRadius: 8,
    background: "#0b1220",
    color: "white",
    border: "1px solid rgba(255,255,255,0.2)"
  },

  select: {
    padding: 10,
    borderRadius: 8,
    background: "#0b1220",
    color: "white"
  },

  selectFull: {
    padding: 10,
    borderRadius: 8,
    background: "#0b1220",
    color: "white",
    width: "100%"
  },

  button: {
    padding: 10,
    borderRadius: 10,
    background: "#0ea5e9",
    border: "2px solid #38bdf8",
    color: "white",
    fontWeight: 600,
    cursor: "pointer"
  },

  resultCard: {
    width: "100%",
    maxWidth: 420,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 14,
    padding: 20,
    textAlign: "center",
    marginBottom: 15
  },

  bmiValue: {
    fontSize: 48,
    fontWeight: 800
  },

  category: {
    opacity: 0.7
  }
};