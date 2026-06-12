"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main style={styles.container}>
      <h1 style={styles.title}>Fitness Dashboard</h1>
      <p style={styles.subtitle}>Your all-in-one training system</p>

      {/* ROW 1 */}
      <div style={styles.row}>
        <Link href="/bmi" style={styles.card}>
          <h2>BMI</h2>
          <p>Track body composition</p>
        </Link>

        <Link href="/planner" style={styles.card}>
          <h2>Planner</h2>
          <p>Full 4-week fitness system</p>
        </Link>

        <Link href="/workouts" style={styles.card}>
          <h2>Workouts</h2>
          <p>Goal-based training plans</p>
        </Link>
      </div>

      {/* ROW 2 */}
      <div style={styles.row}>
        <Link href="/food-tracker" style={styles.card}>
          <h2>Food Tracker</h2>
          <p>Log meals & nutrition</p>
        </Link>

        <Link href="/calories" style={styles.card}>
          <h2>Calories</h2>
          <p>Macro & calorie tracking</p>
        </Link>
      </div>

      {/* CREDIT */}
      <div style={styles.credit}>
        Made by Blake Perkins. Website Project for Mr. Luthart
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #0f172a, #111827)",
    color: "white",
    fontFamily: "system-ui",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: 40,
    gap: 20
  },

  title: {
    fontSize: 40,
    fontWeight: 800
  },

  subtitle: {
    opacity: 0.7,
    marginBottom: 10
  },

  row: {
    display: "flex",
    gap: 15,
    justifyContent: "center",
    width: "100%",
    maxWidth: 900,
    flexWrap: "wrap"
  },

  card: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 14,
    padding: 20,
    textDecoration: "none",
    color: "white",
    width: 260,
    height: 120,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    transition: "0.2s ease"
  },

  credit: {
    marginTop: 30,
    opacity: 0.6,
    fontSize: 14,
    textAlign: "center"
  }
};