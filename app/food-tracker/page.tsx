"use client";

import { useState } from "react";
import Link from "next/link";
import { CalorieStore } from "@/lib/calorieStore";

export default function FoodTracker() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const searchFood = async () => {
    if (!query) return;

    setLoading(true);

    try {
      const res = await fetch(`/api/food?query=${query}`);
      const data = await res.json();

      setResults(data.foods || []);
    } catch (err) {
      console.error(err);
      setResults([]);
    }

    setLoading(false);
  };

  const addFood = (item: any) => {
    // USDA API sometimes stores calories under different nutrient entries
    const calories =
      item.foodNutrients?.find(
        (n: any) =>
          n.nutrientName === "Energy" ||
          n.nutrientName === "Energy (Atwater General Factors)"
      )?.value || 0;

   const addFood = (item: any) => {
  const nutrients = item.foodNutrients || [];

  const get = (name: string) =>
    nutrients.find((n: any) => n.nutrientName === name)?.value || 0;

  const calories = get("Energy");
  const protein = get("Protein");
  const carbs = get("Carbohydrate, by difference");
  const fat = get("Total lipid (fat)");

  CalorieStore.addFood({
    name: item.description,
    calories,
    protein,
    carbs,
    fat
  });

  alert(`${item.description} added`);
};
    alert(`${item.description} added to calories`);
  };

  return (
    <main style={styles.container}>
      {/* NAV */}
      <div style={styles.nav}>
        <Link href="/" style={styles.link}>Home</Link>
        <Link href="/bmi" style={styles.link}>BMI</Link>
        <Link href="/calories" style={styles.link}>Calories</Link>
        <Link href="/planner" style={styles.link}>Planner</Link>
        <Link href="/workouts" style={styles.link}>Workouts</Link>
      </div>

      <h1 style={styles.title}>Food Tracker</h1>
      <p style={styles.subtitle}>Search real nutrition data</p>

      {/* SEARCH */}
      <section style={styles.card}>
        <input
          style={styles.input}
          placeholder="Search food (e.g. chicken breast)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button onClick={searchFood} style={styles.button}>
          Search
        </button>
      </section>

      {/* LOADING */}
      {loading && <p style={{ opacity: 0.7 }}>Loading...</p>}

      {/* RESULTS */}
      <section style={styles.results}>
        {results.length === 0 && !loading && (
          <p style={{ opacity: 0.5 }}>No results yet</p>
        )}

        {results.map((item, index) => (
          <div key={index} style={styles.foodCard}>
            <h3>{item.description}</h3>

            {/* nutrients preview */}
            <div style={{ fontSize: 13, opacity: 0.7 }}>
              {item.foodNutrients?.slice(0, 3).map((n: any, i: number) => (
                <p key={i}>
                  {n.nutrientName}: {n.value}
                </p>
              ))}
            </div>

            <button
              onClick={() => addFood(item)}
              style={styles.addButton}
            >
              Add to Daily Calories
            </button>
          </div>
        ))}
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
    marginBottom: 20,
    flexWrap: "wrap",
    justifyContent: "center"
  },

  link: {
    color: "white",
    opacity: 0.7,
    textDecoration: "none"
  },

  title: {
    fontSize: 38,
    fontWeight: 800
  },

  subtitle: {
    opacity: 0.7,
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
    gap: 10
  },

  input: {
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

  addButton: {
    marginTop: 10,
    padding: 8,
    borderRadius: 8,
    background: "#22c55e",
    border: "1px solid #16a34a",
    color: "white",
    cursor: "pointer"
  },

  results: {
    marginTop: 20,
    width: "100%",
    maxWidth: 600,
    display: "flex",
    flexDirection: "column",
    gap: 10
  },

  foodCard: {
    padding: 15,
    borderRadius: 10,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)"
  }
};