export async function POST(req: Request) {
  const body = await req.json();

  const { goal, calories, protein, carbs, fat } = body;

  const prompt = `
You are a fitness nutrition coach.

Create 3 simple meal suggestions for a ${goal} diet.

Daily targets:
- Calories: ${calories}
- Protein: ${protein}g
- Carbs: ${carbs}g
- Fat: ${fat}g

Rules:
- simple foods
- realistic meals
- include breakfast, lunch, dinner
- no extra commentary
`;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }]
    })
  });

  const data = await res.json();

  return Response.json({
    result: data.choices?.[0]?.message?.content || "No response"
  });
}