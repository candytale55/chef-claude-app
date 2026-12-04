/** Displays the current ingredients and enables recipe generation. */
import capitalizeWord from '../utils/capitalize'

/**
 * Renders normalized ingredient names and the generation action.
 *
 * @param {{ ingredients: Array, getRecipe: Function, isLoadingRecipe: boolean }} props
 *   Ingredient data and the generation state supplied by the parent.
 * @returns {JSX.Element} The ingredient list and recipe action.
 */
export default function IngredientsList({ ingredients, getRecipe, isLoadingRecipe }) {
    const ingredientsListItems = ingredients
        .filter(ingredient => ingredient.name.trim() !== "")
        .map(ingredient => (
            <li key={ingredient.id}>{capitalizeWord(ingredient.name)}</li>
        ));

    return (
        <section>
            <h2>Ingredients on hand:</h2>

            <section>
                <ul className='ingredients-list'>{ingredientsListItems}</ul>

                {/* Three ingredients provide the minimum input expected by the recipe workflow. */}
                {ingredients.filter(i => i.name.trim() !== "").length > 2 ? (
                    <div className='get-recipe-container'>
                        <h3>Ready for a recipe?</h3>
                        <p>Generate a recipe with your list of ingredients.</p>
                        {/* Prevent duplicate provider requests while one generation is active. */}
                        <button onClick={getRecipe} disabled={isLoadingRecipe}>
                            {isLoadingRecipe ? "Generating..." : "Get a recipe"}
                        </button>
                    </div>
                ) : null}
            </section>

        </section>
    )
}
