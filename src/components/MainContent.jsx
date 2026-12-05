import { useState } from "react";

export default function MainContent() {
  const [ingredients, setIngredients] = useState([]);

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prev) => [...prev, newIngredient]);
  }

  function handleClick() {
    console.log("item added");
  }

  const ingredientsListItems = ingredients.map((ingredient) => (
    <li>{ingredient}</li>
  ));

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
        <button
          onClick={handleClick}
          className="bg-(--btn) px-2.5 py-1.75 rounded-sm border-0 before:content-['+'] before:mr-1"
        >
          Add ingredient
        </button>
      </form>
      {ingredients.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold my-5">Ingredients on hand:</h2>
          <ul className="list-disc ml-10" aria-live="polite">
            {ingredientsListItems}
          </ul>
          {ingredients.length > 3 && (
            <div className="flex items-center justify-between bg-gray-700 rounded-lg p-5 mt-10">
              <div>
                <h3 className="font-bold mb-2.5">Ready for a recipe?</h3>
                <p className="text-(--text)">
                  Generate a recipe from your list of ingredients.
                </p>
              </div>
              <button className="bg-(--btn) rounded-lg px-5 py-2.5">
                Get a recipe
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
