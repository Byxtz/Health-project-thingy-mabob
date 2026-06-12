"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalorieStore } from "@/lib/calorieStore";

type Goal = "cut" | "maintain" | "bulk";

export default function CaloriesPage() {
  const [goal, setGoal] = useState<Goal>("maintain");

  const [totals, setTotals] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0
  });

  const [targets, setTargets] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0
  });

  const [mealPlan, setMealPlan] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  const calculateTargets = (g: Goal) => {
    let calories = 2200;
    let protein = 140;
    let carbs = 220;
    let fat = 70;

    if (g === "cut") {
      calories = 1800;
      protein = 150;
      carbs = 150;
      fat = 55;
    }

    if (g === "bulk") {
      calories = 2800;
      protein = 160;
      carbs = 320;
      fat = 80;
    }

    setTargets({ calories, protein, carbs, fat });
  };

  useEffect(() => {
    setTotals(CalorieStore.getTotals());
    calculateTargets(goal);
  }, []);

  const reset = () => {
    CalorieStore.reset();
    setTotals({ calories: 0, protein: 0, carbs: 0, fat: 0 });
    setMealPlan("");
  };

  const generateMeals = async () => {
    setLoadingAI(true);

    try {
      const res = await fetch("/api/ai-meals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          goal,
          calories: targets.calories,
          protein: targets.protein,
          carbs: targets.carbs,
          fat: targets.fat
        })
      });

      const data = await res.json();
      setMealPlan(data.result || "No response");
    } catch (err) {
      setMealPlan("Error generating meals");
    }

    setLoadingAI(false);
  };

  return (
    <main style={styles.container}>
      {/* NAV */}
      <div style={styles.nav}>
        <Link href="/" style={styles.link}>Home</Link>
        <Link href="/food-tracker" style={styles.link}>Food</Link>
        <Link href="/bmi" style={styles.link}>BMI</Link>
        <Link href="/workouts" style={styles.link}>Workouts</Link>
        <Link href="/planner" style={styles.link}>Planner</Link>
      </div>

      <h1 style={styles.title}>Nutrition Dashboard</h1>

      {/* GOAL SELECT */}
      <section style={styles.card}>
        <h3>Goal</h3>

        <select
          value={goal}
          onChange={(e) => {
            const g = e.target.value as Goal;
            setGoal(g);
            calculateTargets(g);
          }}
          style={styles.select}
        >
          <option value="maintain">Maintain</option>
          <option value="cut">Cut (Fat Loss)</option>
          <option value="bulk">Bulk (Muscle Gain)</option>
        </select>
      </section>

      {/* INTAKE */}
      <section style={styles.card}>
        <h2>Today's Intake</h2>

        <p>🔥 Calories: {totals.calories}</p>
        <p>🥩 Protein: {totals.protein.toFixed(1)}g</p>
        <p>🍞 Carbs: {totals.carbs.toFixed(1)}g</p>
        <p>🧈 Fat: {totals.fat.toFixed(1)}g</p>
      </section>

      {/* TARGETS */}
      <section style={styles.card}>
        <h2>Daily Targets</h2>

        <p>🔥 Calories: {targets.calories}</p>
        <p>🥩 Protein: {targets.protein}g</p>
        <p>🍞 Carbs: {targets.carbs}g</p>
        <p>🧈 Fat: {targets.fat}g</p>
      </section>

      {/* AI MEALS */}
      <section style={styles.card}>
        <h2>AI Meal Suggestions</h2>

        <button onClick={generateMeals} style={styles.button}>
          Generate Meal Plan
        </button>

        {loadingAI && <p>Generating...</p>}

        {mealPlan && (
          <pre style={styles.mealBox}>{mealPlan}</pre>
        )}
      </section>

      {/* RESET */}
      <button onClick={reset} style={styles.button}>
        Reset Day
      </button>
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
    flexWrap: "wrap",
    justifyContent: "center"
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
    maxWidth: 420,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 14,
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 10
  },

  select: {
    width: "100%",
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

  mealBox: {
    whiteSpace: "pre-wrap",
    marginTop: 10,
    fontSize: 13,
    opacity: 0.9,
    background: "#0b1220",
    padding: 10,
    borderRadius: 8
  }
};