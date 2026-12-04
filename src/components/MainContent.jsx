/** Coordinates ingredient entry, provider selection, and recipe generation. */
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import {
  getRecipeFromChefClaude,
  getRecipeFromHuggingFace,
} from '../utils/ai';


import ListIngredients from './IngredientsList';
import Recipe from './Recipe';

/** Manages page state for ingredients, provider selection, and generated recipes. */
export default function IngredientsList() {

  const [ingredients, setIngredients] = useState([]);

  const [inputValue, setInputValue] = useState("");

  const [recipe, setRecipe] = useState("");
  const [recipeError, setRecipeError] = useState("");
  const [isLoadingRecipe, setIsLoadingRecipe] = useState(false);
  const [provider, setProvider] = useState("claude");

  /** Resets the current recipe session without reloading the page. */
  function clearApp() {
    setIngredients([]);
    setInputValue("");
    setRecipe("");
    setRecipeError("");
    setProvider("claude");
  }

  /**
   * Requests a recipe from the provider selected by the user.
   *
   * Loading and error state is kept here so the child action can prevent
   * duplicate requests and expose provider failures in the UI.
   */
  async function getRecipe() {
    const ingredientNames = ingredients.map(ing => ing.name);
    setRecipeError("");
    setIsLoadingRecipe(true);

    try {
      const getRecipeFromProvider =
        provider === "claude"
          ? getRecipeFromChefClaude
          : getRecipeFromHuggingFace;
      const recipeMarkdown = await getRecipeFromProvider(ingredientNames);
      setRecipe(recipeMarkdown);
    } catch (error) {
      setRecipeError(
        error instanceof Error
          ? error.message
          : "No se pudo generar la receta. Inténtalo de nuevo."
      );
    } finally {
      setIsLoadingRecipe(false);
    }
  }
  


  /** Adds a trimmed ingredient and clears the controlled input field. */
  function addIngredient() {
    if (!inputValue.trim()) return;

    const newIngredient = {
      id: uuidv4(),
      name: inputValue.trim()
    };

    setIngredients(prev => [...prev, newIngredient]);

    setInputValue("");
  }

  return (
    <main>
      <form className='add-ingredient-form' action={addIngredient}>
        <label htmlFor='input-ingredient'></label>
        <input
          id='input-ingredient'
          type='text'
          placeholder='i.e. Oregano'
          aria-label='Add ingredient'
          name='ingredient'
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
        />
        <button type="submit">Add ingredient</button>
      </form>

      <div className="provider-selector">
        <label htmlFor="ai-provider">Recipe provider</label>
        <select
          id="ai-provider"
          value={provider}
          onChange={event => {
            setProvider(event.target.value);
            setRecipeError("");
          }}
          disabled={isLoadingRecipe}
        >
          <option value="claude">Claude (Anthropic)</option>
          <option value="hugging-face">Hugging Face</option>
        </select>
      </div>

      <button
        className="clear-app-button"
        type="button"
        onClick={clearApp}
        disabled={
          isLoadingRecipe ||
          (ingredients.length === 0 &&
            !inputValue &&
            !recipe &&
            !recipeError &&
            provider === "claude")
        }
      >
        Start over
      </button>

      {ingredients.filter(i => i.name.trim() !== "").length > 0 ? (
        <ListIngredients
          ingredients={ingredients}
          getRecipe={getRecipe}
          isLoadingRecipe={isLoadingRecipe}
        />
      ) : null}

      {recipeError && (
      <p className="recipe-error" role="alert">
        {recipeError}
      </p>
      )}

      {recipe && <Recipe recipe={recipe} />}
    </main>
  );
}


