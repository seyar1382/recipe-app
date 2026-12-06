import { useRef, useState, useEffect } from "react";
import { getRecipeFromOpenai } from "../../ai";
import IngredientsList from "./IngredientsList";
import ModelRecipe from "./ModelRecipe";

export default function MainContent() {
  const [ingredients, setIngredients] = useState([]);
  const [recipe, setRecipe] = useState("");
  const recipeSection = useRef(null);

  useEffect(() => {
    if (recipe !== null && recipeSection.current !== null) {
      recipeSection.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [recipe]);

  async function getRecipe() {
    const recipeMarkdown = await getRecipeFromOpenai(ingredients);
    setRecipe(recipeMarkdown);
  }

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prev) => [...prev, newIngredient]);
  }

  return (
    <main className="py-10 px-5">
      <form
        action={addIngredient}
        className="flex justify-center items-center gap-2.5"
      >
        <input
          name="ingredient"
          type="text"
          placeholder="e.g. chicken"
          aria-label="Add ingredient"
          className="bg-(--card) px-2.5 py-1.5 rounded-sm flex-1 min-w-40 max-w-lg border-(--btn) border"
        />
        <button className="bg-(--btn) px-2.5 py-1.75 rounded-sm border-0 before:content-['+'] before:mr-1">
          Add ingredient
        </button>
      </form>
      {ingredients.length > 0 && (
        <IngredientsList
          recipeSection={recipeSection}
          ingredients={ingredients}
          getRecipe={getRecipe}
        />
      )}

      {recipe && <ModelRecipe recipe={recipe} />}
    </main>
  );
}
