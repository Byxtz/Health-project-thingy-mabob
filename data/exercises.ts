export const exercises = {
  chest: {
    top: [
      {
        name: "Bench Press",
        difficulty: "intermediate",
        equipment: ["barbell", "bench"],
        primaryMuscles: ["chest", "triceps", "shoulders"],
        steps: [
          "Lie flat on bench",
          "Grip bar slightly wider than shoulders",
          "Lower bar to chest",
          "Press back up explosively"
        ],
        tips: [
          "Keep feet planted",
          "Do not bounce bar off chest"
        ]
      },
      {
        name: "Incline Dumbbell Press",
        difficulty: "intermediate",
        equipment: ["dumbbells", "incline bench"],
        primaryMuscles: ["upper chest", "shoulders"],
        steps: [
          "Set bench to incline",
          "Press dumbbells upward",
          "Lower slowly under control"
        ],
        tips: [
          "Focus on upper chest squeeze"
        ]
      },
      {
        name: "Push Ups",
        difficulty: "beginner",
        equipment: [],
        primaryMuscles: ["chest", "triceps"],
        steps: [
          "Keep body straight",
          "Lower chest to floor",
          "Push back up"
        ],
        tips: [
          "Engage core",
          "Do full range motion"
        ]
      },
      {
        name: "Cable Fly",
        difficulty: "intermediate",
        equipment: ["cables"],
        primaryMuscles: ["chest"],
        steps: [
          "Pull cables together",
          "Squeeze chest at center",
          "Return slowly"
        ],
        tips: [
          "Keep slight elbow bend"
        ]
      },
      {
        name: "Chest Dips",
        difficulty: "advanced",
        equipment: ["dip bars"],
        primaryMuscles: ["lower chest", "triceps"],
        steps: [
          "Lean forward slightly",
          "Lower body",
          "Push back up"
        ],
        tips: [
          "Don’t stay upright (targets triceps instead)"
        ]
      }
    ],
    more: []
  },

  shoulders: {
    top: [
      {
        name: "Overhead Press",
        difficulty: "intermediate",
        equipment: ["barbell"],
        primaryMuscles: ["shoulders", "triceps"],
        steps: ["Press weight overhead"],
        tips: ["Keep core tight"]
      },
      {
        name: "Lateral Raise",
        difficulty: "beginner",
        equipment: ["dumbbells"],
        primaryMuscles: ["side delts"],
        steps: ["Raise arms sideways"],
        tips: ["No swinging"]
      },
      {
        name: "Front Raise",
        difficulty: "beginner",
        equipment: ["dumbbells"],
        primaryMuscles: ["front delts"],
        steps: ["Lift forward"],
        tips: ["Control motion"]
      },
      {
        name: "Arnold Press",
        difficulty: "intermediate",
        equipment: ["dumbbells"],
        primaryMuscles: ["shoulders"],
        steps: ["Rotate and press"],
        tips: ["Full range motion"]
      },
      {
        name: "Rear Delt Fly",
        difficulty: "intermediate",
        equipment: ["dumbbells"],
        primaryMuscles: ["rear delts"],
        steps: ["Open arms backward"],
        tips: ["Don’t use momentum"]
      }
    ],
    more: []
  },

  biceps: {
    top: [
      {
        name: "Barbell Curl",
        difficulty: "beginner",
        equipment: ["barbell"],
        primaryMuscles: ["biceps"],
        steps: ["Curl bar upward"],
        tips: ["Don’t swing body"]
      },
      {
        name: "Dumbbell Curl",
        difficulty: "beginner",
        equipment: ["dumbbells"],
        primaryMuscles: ["biceps"],
        steps: ["Curl one arm at a time"],
        tips: ["Slow controlled reps"]
      },
      {
        name: "Hammer Curl",
        difficulty: "beginner",
        equipment: ["dumbbells"],
        primaryMuscles: ["biceps", "forearms"],
        steps: ["Neutral grip curl"],
        tips: ["Focus on forearms"]
      },
      {
        name: "Preacher Curl",
        difficulty: "intermediate",
        equipment: ["bench", "barbell"],
        primaryMuscles: ["biceps"],
        steps: ["Curl on preacher bench"],
        tips: ["Eliminate momentum"]
      },
      {
        name: "Cable Curl",
        difficulty: "intermediate",
        equipment: ["cables"],
        primaryMuscles: ["biceps"],
        steps: ["Curl cable upward"],
        tips: ["Constant tension"]
      }
    ],
    more: []
  },

  triceps: {
    top: [
      {
        name: "Tricep Pushdown",
        difficulty: "beginner",
        equipment: ["cable"],
        primaryMuscles: ["triceps"],
        steps: ["Push cable down"],
        tips: ["Keep elbows fixed"]
      },
      {
        name: "Skull Crushers",
        difficulty: "intermediate",
        equipment: ["barbell"],
        primaryMuscles: ["triceps"],
        steps: ["Lower bar to forehead"],
        tips: ["Control movement"]
      },
      {
        name: "Dips",
        difficulty: "intermediate",
        equipment: ["parallel bars"],
        primaryMuscles: ["triceps", "chest"],
        steps: ["Lower body", "Push up"],
        tips: ["Stay controlled"]
      },
      {
        name: "Overhead Extension",
        difficulty: "beginner",
        equipment: ["dumbbell"],
        primaryMuscles: ["triceps"],
        steps: ["Extend arms overhead"],
        tips: ["Stretch fully"]
      },
      {
        name: "Close Grip Bench",
        difficulty: "intermediate",
        equipment: ["barbell"],
        primaryMuscles: ["triceps", "chest"],
        steps: ["Press with narrow grip"],
        tips: ["Elbows close"]
      }
    ],
    more: []
  },

  abs: {
    top: [
      {
        name: "Crunches",
        difficulty: "beginner",
        equipment: [],
        primaryMuscles: ["abs"],
        steps: ["Lift torso upward"],
        tips: ["Don’t pull neck"]
      },
      {
        name: "Leg Raises",
        difficulty: "beginner",
        equipment: [],
        primaryMuscles: ["lower abs"],
        steps: ["Lift legs upward"],
        tips: ["Control descent"]
      },
      {
        name: "Plank",
        difficulty: "beginner",
        equipment: [],
        primaryMuscles: ["core"],
        steps: ["Hold body straight"],
        tips: ["No hip sagging"]
      },
      {
        name: "Russian Twists",
        difficulty: "intermediate",
        equipment: [],
        primaryMuscles: ["obliques"],
        steps: ["Rotate torso"],
        tips: ["Controlled rotation"]
      },
      {
        name: "Cable Crunch",
        difficulty: "intermediate",
        equipment: ["cable"],
        primaryMuscles: ["abs"],
        steps: ["Crunch weight downward"],
        tips: ["Squeeze abs"]
      }
    ],
    more: []
  },

  back: {
    top: [
      {
        name: "Deadlift",
        difficulty: "advanced",
        equipment: ["barbell"],
        primaryMuscles: ["back", "hamstrings"],
        steps: ["Lift bar from ground"],
        tips: ["Keep spine neutral"]
      },
      {
        name: "Bent Over Row",
        difficulty: "intermediate",
        equipment: ["barbell"],
        primaryMuscles: ["back"],
        steps: ["Pull bar to waist"],
        tips: ["Squeeze shoulder blades"]
      },
      {
        name: "Pull Ups",
        difficulty: "advanced",
        equipment: ["pull-up bar"],
        primaryMuscles: ["lats", "back"],
        steps: ["Pull body upward"],
        tips: ["Full range motion"]
      },
      {
        name: "Lat Pulldown",
        difficulty: "beginner",
        equipment: ["machine"],
        primaryMuscles: ["lats"],
        steps: ["Pull bar down"],
        tips: ["Control weight"]
      },
      {
        name: "T-Bar Row",
        difficulty: "intermediate",
        equipment: ["machine"],
        primaryMuscles: ["back"],
        steps: ["Row weight toward chest"],
        tips: ["No momentum"]
      }
    ],
    more: []
  }
}