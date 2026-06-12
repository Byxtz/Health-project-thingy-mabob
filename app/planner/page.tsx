"use client";

import { useState } from "react";
import Link from "next/link";

type Goal = "cut" | "maintain" | "bulk";
type WeightUnit = "kg" | "lb";
type HeightUnit = "cm" | "ftin";

const muscleGroups = [
  "Chest",
  "Back",
  "Legs",
  "Arms",
  "Shoulders",
  "Core",
  "Full Body"
];

export default function PlannerPage() {
  const [goal, setGoal] = useState<Goal>("maintain");

  const [weightUnit, setWeightUnit] = useState<WeightUnit>("kg");
  const [heightUnit, setHeightUnit] = useState<HeightUnit>("cm");

  const [weight, setWeight] = useState(0);

  const [heightCm, setHeightCm] = useState(0);
  const [feet, setFeet] = useState(0);
  const [inches, setInches] = useState(0);

  const [selectedMuscles, setSelectedMuscles] = useState<string[]>([]);
  const [plan, setPlan] = useState<any>(null);

  const toggleMuscle = (m: string) => {
    setSelectedMuscles((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
    );
  };

  const toKg = (w: number) => (weightUnit === "lb" ? w * 0.453592 : w);

  const toCm = () => {
    if (heightUnit === "cm") return heightCm;
    return feet * 30.48 + inches * 2.54;
  };

  const calcBMI = (kg: number, cm: number) => {
    if (!kg || !cm) return null;
    return (kg / ((cm / 100) * (cm / 100))).toFixed(1);
  };

  const generatePlan = () => {
    const kg = toKg(weight);
    const cm = toCm();

    let calories = 2200;
    let protein = 140;
    let carbs = 220;
    let fat = 70;

    let baseDays = 5;

    if (goal === "cut") {
      calories = 1800;
      protein = 150;
      carbs = 150;
      fat = 55;
      baseDays = 6;
    }

    if (goal === "bulk") {
      calories = 2800;
      protein = 160;
      carbs = 320;
      fat = 80;
      baseDays = 5;
    }

    let split = [
      "Chest",
      "Back",
      "Legs",
      "Shoulders",
      "Arms",
      "Core"
    ];

    if (selectedMuscles.length > 0) {
      split = [
        ...selectedMuscles,
        ...split.filter((m) => !selectedMuscles.includes(m))
      ];
    }

    const days = Array.from({ length: baseDays }).map((_, i) => ({
      day: `Day ${i + 1}`,
      focus: split[i % split.length],
      calories,
      protein,
      carbs,
      fat,
      intensity:
        goal === "cut"
          ? "Fat Loss Focus"
          : goal === "bulk"
          ? "Hypertrophy Focus"
          : "Balanced Training"
    }));

    const weeks = [1, 2, 3, 4].map((w) => ({
      week: w,
      days
    }));

    setPlan({
      goal,
      bmi: calcBMI(kg, cm),
      weeks
    });
  };

  return (
    <main style={styles.container}>
      {/* NAV */}
      <div style={styles.nav}>
        <Link href="/" style={styles.link}>Home</Link>
        <Link href="/workouts" style={styles.link}>Workouts</Link>
        <Link href="/calories" style={styles.link}>Calories</Link>
        <Link href="/food-tracker" style={styles.link}>Food</Link>
        <Link href="/bmi" style={styles.link}>BMI</Link>
      </div>

      <h1 style={styles.title}>Master Planner</h1>

      {/* INPUT */}
      <section style={styles.card}>
        <h3>Profile Setup</h3>

        {/* GOAL */}
        <select
          value={goal}
          onChange={(e) => setGoal(e.target.value as Goal)}
          style={styles.input}
        >
          <option value="cut">Cut</option>
          <option value="maintain">Maintain</option>
          <option value="bulk">Bulk</option>
        </select>

        {/* WEIGHT UNIT */}
        <select
          value={weightUnit}
          onChange={(e) => setWeightUnit(e.target.value as WeightUnit)}
          style={styles.input}
        >
          <option value="kg">Kilograms (kg)</option>
          <option value="lb">Pounds (lb)</option>
        </select>

        <input
          type="number"
          placeholder={`Weight (${weightUnit})`}
          onChange={(e) => setWeight(Number(e.target.value))}
          style={styles.input}
        />

        {/* HEIGHT UNIT */}
        <select
          value={heightUnit}
          onChange={(e) => setHeightUnit(e.target.value as HeightUnit)}
          style={styles.input}
        >
          <option value="cm">Centimeters (cm)</option>
          <option value="ftin">Feet + Inches</option>
        </select>

        {/* HEIGHT INPUT FIXED LAYOUT */}
        {heightUnit === "cm" ? (
          <input
            type="number"
            placeholder="Height (cm)"
            onChange={(e) => setHeightCm(Number(e.target.value))}
            style={styles.input}
          />
        ) : (
          <div style={styles.row}>
            <input
              type="number"
              placeholder="Feet"
              onChange={(e) => setFeet(Number(e.target.value))}
              style={styles.halfInput}
            />
            <input
              type="number"
              placeholder="Inches"
              onChange={(e) => setInches(Number(e.target.value))}
              style={styles.halfInput}
            />
          </div>
        )}

        {/* MUSCLE SELECT */}
        <div style={styles.muscleBox}>
          <h4>Focus Muscles</h4>

          <div style={styles.muscleGrid}>
            {muscleGroups.map((m) => (
              <button
                key={m}
                onClick={() => toggleMuscle(m)}
                style={{
                  ...styles.muscleButton,
                  background: selectedMuscles.includes(m)
                    ? "#0ea5e9"
                    : "rgba(255,255,255,0.05)"
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <button onClick={generatePlan} style={styles.button}>
          Generate Plan
        </button>
      </section>

      {/* OUTPUT */}
      {plan && (
        <section style={styles.card}>
          <h2>Goal: {plan.goal}</h2>
          <p>⚖️ BMI: {plan.bmi}</p>

          {plan.weeks.map((w: any, i: number) => (
            <div key={i} style={styles.weekCard}>
              <h3>Week {w.week}</h3>

              {w.days.map((d: any, j: number) => (
                <div key={j} style={styles.dayCard}>
                  <strong>{d.day}</strong> — {d.focus}

                  <p>🔥 {d.calories}</p>
                  <p>🥩 {d.protein}g</p>
                  <p>🍞 {d.carbs}g</p>
                  <p>🧈 {d.fat}g</p>
                  <p>⚡ {d.intensity}</p>
                </div>
              ))}
            </div>
          ))}
        </section>
      )}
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
    alignItems: "center",
    gap: 15
  },

  nav: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap"
  },

  link: {
    color: "white",
    opacity: 0.7,
    textDecoration: "none"
  },

  title: {
    fontSize: 36,
    fontWeight: 800
  },

  card: {
    width: "100%",
    maxWidth: 750,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 14,
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 10
  },

  input: {
    padding: 10,
    borderRadius: 8,
    background: "#0b1220",
    color: "white",
    border: "1px solid rgba(255,255,255,0.2)"
  },

  row: {
    display: "flex",
    gap: 10
  },

  halfInput: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    background: "#0b1220",
    color: "white",
    border: "1px solid rgba(255,255,255,0.2)"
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

  muscleBox: {
    marginTop: 10
  },

  muscleGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8
  },

  muscleButton: {
    padding: "6px 10px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.2)",
    color: "white",
    cursor: "pointer"
  },

  weekCard: {
    marginTop: 15,
    padding: 10,
    borderRadius: 10,
    background: "rgba(0,0,0,0.25)"
  },

  dayCard: {
    marginTop: 8,
    padding: 10,
    borderRadius: 8,
    background: "rgba(255,255,255,0.05)"
  }
};