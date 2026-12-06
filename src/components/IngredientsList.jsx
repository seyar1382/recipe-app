export default function IngredientsList({
  ingredients,
  getRecipe,
  recipeSection,
}) {
  const ingredientsListItems = ingredients.map((ingredient, index) => (
    <li key={index}>{ingredient}</li>
  ));

  return (
    <section>
      <h2 className="text-3xl font-bold my-5">Ingredients on hand:</h2>
      <ul className="leading-10 list-disc ml-10" aria-live="polite">
        {ingredientsListItems}
      </ul>
      {ingredients.length > 3 && (
        <div className="flex items-center justify-between bg-gray-700 rounded-lg p-5 mt-10">
          <div ref={recipeSection}>
            <h3 className="font-bold mb-2.5">Ready for a recipe?</h3>
            <p className="text-(--text)">
              Generate a recipe from your list of ingredients.
            </p>
          </div>
          <button
            onClick={getRecipe}
            className="bg-(--btn) rounded-lg px-5 py-2.5"
            aria-live="polite"
          >
            Get a recipe
          </button>
        </div>
      )}
    </section>
  );
}
