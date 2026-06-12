"use client";

import { useMemo, useState } from "react";
import { exercises } from "@/data/exercises";

type MuscleKey = keyof typeof exercises;

export default function WorkoutsPage() {
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleKey | null>(null);
  const [view, setView] = useState<"front" | "back">("front");

  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [equipment, setEquipment] = useState("all");

  const getScore = (ex: any) => {
    let score = 0;

    if (ex.difficulty === "beginner") score += 1;
    if (ex.difficulty === "intermediate") score += 2;
    if (ex.difficulty === "advanced") score += 3;

    score += ex.equipment?.length || 0;

    return score;
  };

  const rankedExercises = useMemo(() => {
    if (!selectedMuscle) return [];

    return exercises[selectedMuscle].top
      .map((ex: any) => ({ ...ex, score: getScore(ex) }))
      .filter((ex) => {
        const matchesSearch =
          search === "" ||
          ex.name.toLowerCase().includes(search.toLowerCase());

        const matchesDifficulty =
          difficulty === "all" || ex.difficulty === difficulty;

        const matchesEquipment =
          equipment === "all" || ex.equipment?.includes(equipment);

        return matchesSearch && matchesDifficulty && matchesEquipment;
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }, [selectedMuscle, search, difficulty, equipment]);

  const isActive = (muscle?: MuscleKey) =>
    muscle && selectedMuscle === muscle;

  return (
    <main
      style={{
        padding: 20,
        fontFamily: "system-ui",
        background: "#0b1220",
        minHeight: "100vh",
        color: "white"
      }}
    >

      {/* 🔥 NAVBAR */}
      <nav
        style={{
          display: "flex",
          gap: 15,
          marginBottom: 20,
          padding: 10,
          background: "#111a2e",
          borderRadius: 10,
          alignItems: "center"
        }}
      >
        <a href="/" style={navLink}>🏠 Home</a>
        <a href="/workouts" style={navLinkActive}>💪 Workouts</a>
        <a href="/calories" style={navLink}>🔥 Calories</a>
        <a href="/bmi" style={navLink}>📊 BMI</a>
        <a href="/dashboard" style={navLink}>🧠 Dashboard</a>
      </nav>

      <h1>Exercise Library</h1>
      <p style={{ color: "#aaa" }}>
        Click a muscle to view top exercises
      </p>

      {/* FILTERS */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <input
          placeholder="Search exercises..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: 8,
            flex: 1,
            borderRadius: 6,
            border: "none"
          }}
        />

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          style={selectStyle}
        >
          <option value="all">All</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>

        <select
          value={equipment}
          onChange={(e) => setEquipment(e.target.value)}
          style={selectStyle}
        >
          <option value="all">All Equipment</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: 20 }}>
        {/* BODY */}
        <div style={panelStyle}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3>Body</h3>

            <button style={buttonStyle} onClick={() =>
              setView(view === "front" ? "back" : "front")
            }>
              {view.toUpperCase()}
            </button>
          </div>

          <svg viewBox="0 0 120 260" style={{ width: "100%", marginTop: 10 }}>

  {/* HEAD */}
  <circle cx="60" cy="20" r="10" fill="#444" />

  {/* SHOULDERS (always visible) */}
  <rect
    x="25"
    y="45"
    width="15"
    height="15"
    fill={isActive("shoulders") ? "#1d9bf0" : "#444"}
    onClick={() => setSelectedMuscle("shoulders")}
  />
  <rect
    x="80"
    y="45"
    width="15"
    height="15"
    fill={isActive("shoulders") ? "#1d9bf0" : "#444"}
    onClick={() => setSelectedMuscle("shoulders")}
  />

  {/* CHEST (front only) */}
  {view === "front" && (
    <rect
      x="40"
      y="40"
      width="40"
      height="30"
      fill={isActive("chest") ? "#1d9bf0" : "#444"}
      onClick={() => setSelectedMuscle("chest")}
    />
  )}

  {/* BACK (back only) */}
  {view === "back" && (
    <rect
      x="35"
      y="40"
      width="50"
      height="45"
      fill={isActive("back") ? "#1d9bf0" : "#444"}
      onClick={() => setSelectedMuscle("back")}
    />
  )}

  {/* BICEPS (front + visible arms) */}
  <rect
    x="25"
    y="70"
    width="15"
    height="25"
    fill={isActive("biceps") ? "#1d9bf0" : "#444"}
    onClick={() => setSelectedMuscle("biceps")}
  />
  <rect
    x="80"
    y="70"
    width="15"
    height="25"
    fill={isActive("biceps") ? "#1d9bf0" : "#444"}
    onClick={() => setSelectedMuscle("biceps")}
  />

  {/* TRICEPS (back arm emphasis) */}
  <rect
    x="25"
    y="95"
    width="15"
    height="20"
    fill={isActive("triceps") ? "#1d9bf0" : "#444"}
    onClick={() => setSelectedMuscle("triceps")}
  />
  <rect
    x="80"
    y="95"
    width="15"
    height="20"
    fill={isActive("triceps") ? "#1d9bf0" : "#444"}
    onClick={() => setSelectedMuscle("triceps")}
  />

  {/* ABS (front only) */}
  {view === "front" && (
    <rect
      x="45"
      y="75"
      width="30"
      height="40"
      fill={isActive("abs") ? "#1d9bf0" : "#444"}
      onClick={() => setSelectedMuscle("abs")}
    />
  )}

</svg>
        </div>

        {/* RESULTS */}
        <div style={panelStyle}>
          {!selectedMuscle ? (
            <p style={{ color: "#aaa" }}>
              Select a muscle to view top 5 exercises
            </p>
          ) : (
            <>
              <h2>{selectedMuscle.toUpperCase()}</h2>

              {rankedExercises.map((ex, i) => (
                <div key={i} style={itemStyle}>
                  <strong>{i + 1}. {ex.name}</strong>
                  <div style={{ fontSize: 12, color: "#aaa" }}>
                    Difficulty: {ex.difficulty} | Score: {ex.score}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </main>
  );
}

/* styles */
const panelStyle = {
  width: "50%",
  background: "#111a2e",
  padding: 15,
  borderRadius: 12
};

const buttonStyle = {
  background: "#1d9bf0",
  border: "none",
  color: "white",
  padding: "6px 10px",
  borderRadius: 6
};

const selectStyle = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #333",
  background: "#0b1220",
  color: "white",
  outline: "none"
};

const itemStyle = {
  padding: 10,
  borderBottom: "1px solid #222"
};

const navLink = {
  color: "#aaa",
  textDecoration: "none"
};

const navLinkActive = {
  color: "#1d9bf0",
  textDecoration: "none",
  fontWeight: "bold"
};