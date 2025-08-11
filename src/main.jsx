

import React from "react";
export default function Main(){

  const[ingredients, setingredient] = React.useState(["all the main spices", "pasta", "ground beef", "tomato paste"]);
  const ingredientList = ingredients.map(ingredient => (
    <li key = {ingredient}> {ingredient}</li>
  ));

  const [recipeShown, setRecipeShown] = React.useState(false);
   

  function addIndredient(formData){
    const newIngredient = formData.get("ingredient");
    setingredient(previngredient => [...previngredient, newIngredient]);
  }
    return(
      <main>
        
        <form action= {addIndredient} className="add-ingredient">
          <input 
          type = "text"
          placeholder="ex : onion"
          aria-label = "add-ingredient" 
          name = "ingredient"
          />
          <button onClick={SubmitEvent}>add ingredient</button>
        </form>
        {ingredients.length > 0 && <section>
                <h2>Ingredients on hand:</h2>
                <ul className="ingredients-list" aria-live="polite">{ingredientList}</ul>
                {ingredients.length > 3 && <div className="get-recipe-container">
                    <div> 
                        <h3>Ready for a recipe?</h3>
                        <p>Generate a recipe from your list of ingredients.</p>
                    </div>
                    <button>Get a recipe</button>
                </div>}
            </section>}

      </main>
       
    )
}