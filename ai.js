export async function getRecipeFromGroq(ingredientsArr) {
  try {
    const response = await fetch("http://localhost:3001/api/recipe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ingredients: ingredientsArr,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to generate recipe");
    }

    const data = await response.json();

    return data.recipe;
  } catch (error) {
    console.error("Error generating recipe:", error);
    throw error;
  }
}

// const groq = new Groq({
//   apiKey: import.meta.env.VITE_GROQ_API_KEY,
//   dangerouslyAllowBrowser: true,
// });

// export async function getRecipeFromOpenai(ingredientsArr) {
//   const ingredientsString = ingredientsArr.join(", ");
//   try {
//     const response = await groq.chat.completions.create({
//       messages: [
//         {
//           role: "system",
//           content: SYSTEM_PROMPT,
//         },
//         {
//           role: "user",
//           content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
//         },
//       ],
//       model: "openai/gpt-oss-20b",
//     });
//     // return the completion returned by the LLM.
//     return response.choices[0]?.message?.content || "";
//   } catch (error) {
//     console.error("Error generating recipe:", error);
//     throw error;
//   }
// }
