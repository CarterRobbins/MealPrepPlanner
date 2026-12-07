/*
App.jsx
Contains the main layout, navigation, meal management,
meal selection, and grocery list functionality.
*/
import { useState, useEffect } from "react";

export default function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [meal, setMeal] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  // Loads Locally Saved Information
  const [meals, setMeals] = useState(() => {
    return JSON.parse(localStorage.getItem("meals")) || [];
  });

  const [selectedMeals, setSelectedMeals] = useState(() => {
    return JSON.parse(localStorage.getItem("selectedMeals")) || [];
  });

  const [removedIngredients, setRemovedIngredients] = useState(() => {
    return JSON.parse(localStorage.getItem("removedIngredients")) || [];
  });
  // Save Information Locally
  useEffect(() => {
    localStorage.setItem("meals", JSON.stringify(meals));
  }, [meals]);

  useEffect(() => {
    localStorage.setItem("selectedMeals", JSON.stringify(selectedMeals));
  }, [selectedMeals]);

  useEffect(() => {
    localStorage.setItem("removedIngredients", JSON.stringify(removedIngredients));
  }, [removedIngredients]);

  // Add a new meal
  function addMeal(event) {
    event.preventDefault();
    setSuccess("");

    const ingredientList = ingredients
      .split(",")
      .map((ingredient) => ingredient.trim())
      .filter((ingredient) => ingredient !== "");

    if (meal.trim() === "") {
      setError("Please enter a meal name.");
      return;
    }

    if (ingredientList.length === 0) {
      setError("Please enter at least one ingredient.");
      return;
    }

    setError("");

    const newMeal = {
      id: crypto.randomUUID(),
      name: meal.trim(),
      ingredients: ingredientList
    };

    setMeals([...meals, newMeal]);
    setMeal("");
    setIngredients("");
    setSuccess("Meal successfully added")
  }

  // Remove a meal
  function removeMeal(mealId) {
    setMeals(meals.filter((item) => item.id !== mealId));

    setSelectedMeals(
      selectedMeals.filter((item) => item.id !== mealId)
    );
  }

  // Select or Deselect a meal
  function selectMeal(mealItem) {
    if (selectedMeals.some((item) => item.id === mealItem.id)) {
      setSelectedMeals(
        selectedMeals.filter((item) => item.id !== mealItem.id)
      );
    } else {
      setSelectedMeals([...selectedMeals, mealItem]);

      // Restore removed ingredients for the selected meal
      setRemovedIngredients(
        removedIngredients.filter(
          (ingredient) => !mealItem.ingredients.includes(ingredient)
        )
      );
    }
  }

  // Generate grocery list
  const groceryList = [
    ...new Set(
      selectedMeals.flatMap((item) => item.ingredients)
    )
  ].filter(
    (ingredient) => !removedIngredients.includes(ingredient)
  );

  // Remove an ingredient from the grocery list
  function removeIngredient(ingredient) {
    setRemovedIngredients([...removedIngredients, ingredient]);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      {/* Header */}
      <header className="bg-green-700 text-white p-5">
        <h1 className="text-3xl font-bold">
          Meal Prep Planner
        </h1>

        <nav className="flex flex-wrap gap-6 mt-4">
          {["Home", "Add Meal", "Possible Meals", "Grocery List"].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                aria-current={activeTab === tab ? "page" : undefined}
                className={`cursor-pointer pb-1 ${activeTab === tab
                  ? "border-b-2 border-white font-bold"
                  : "hover:text-green-200"
                  }`}
              >
                {tab}
              </button>
            )
          )}
        </nav>
      </header>

      <main className="max-w-6xl w-full mx-auto p-6 flex-1">

        {/* Home Tab */}
        {activeTab === "Home" && (
          <>
            <section className="text-center py-10">
              <h2 className="text-4xl font-bold text-green-800">
                Plan Your Meals With Ease
              </h2>

              <p className="text-gray-600 mt-4">
                Organize your meals and simplify your grocery shopping.
              </p>
            </section>

            <section className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-green-800 mb-4">
                Your Meal Plan
              </h2>

              {selectedMeals.length === 0 && (
                <p className="text-gray-500">
                  No meals selected yet.
                </p>
              )}

              <ul className="flex flex-col gap-3">
                {selectedMeals.map((mealItem) => (
                  <li
                    key={mealItem.id}
                    className="border rounded-lg p-4 flex items-center gap-3"
                  >
                    <span className="text-2xl" aria-hidden="true">
                      🍴
                    </span>

                    <span className="text-lg font-medium">
                      {mealItem.name}
                    </span>
                  </li>
                ))}
              </ul>

              <p aria-live="polite" className="text-gray-500 mt-4">
                {selectedMeals.length} meals selected
              </p>
            </section>
          </>
        )}

        {/* Add Meal Tab */}
        {activeTab === "Add Meal" && (
          <section className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">
              Add a Meal
            </h2>

            <form onSubmit={addMeal} className="flex flex-col gap-3">

              <label htmlFor="meal" className="font-bold">
                Meal Name
              </label>

              <input
                id="meal"
                type="text"
                placeholder="Enter a meal..."
                value={meal}
                onChange={(event) => setMeal(event.target.value)}
                className="border rounded-lg p-3 w-full"
                required
              />

              <label htmlFor="ingredients" className="font-bold">
                Ingredients
              </label>

              <textarea
                id="ingredients"
                placeholder="Chicken, Rice, Broccoli..."
                value={ingredients}
                onChange={(event) => setIngredients(event.target.value)}
                className="border rounded-lg p-3 w-full"
                rows={4}
                required
              />

              <p className="text-sm text-gray-500">
                Separate each ingredient with a comma.
              </p>

              {error && (
                <p role="alert" className="text-red-600">
                  {error}
                </p>
              )}

              <p role="status" className="text-green-700">
                {success}
              </p>

              <button
                type="submit"
                className="bg-green-700 hover:bg-green-800
                           text-white p-3 rounded-lg cursor-pointer"
              >
                Add Meal
              </button>
            </form>

            <p aria-live="polite" className="text-gray-500 mt-4">
              {meals.length} meals added
            </p>
          </section>
        )}

        {/* Possible Meals Tab */}
        {activeTab === "Possible Meals" && (
          <section className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">
              Possible Meals
            </h2>

            {meals.length === 0 && (
              <p className="text-gray-500">
                No meals added yet.
              </p>
            )}

            {meals.map((mealItem) => (
              <div
                key={mealItem.id}
                className="border rounded-lg p-4 mb-4 relative"
              >
                <button
                  onClick={() => removeMeal(mealItem.id)}
                  aria-label={`Remove ${mealItem.name}`}
                  className="absolute top-2 right-3 text-red-600
                             hover:text-red-800 text-2xl font-bold
                             cursor-pointer"
                >
                  &times;
                </button>

                <h3 className="text-xl font-bold text-green-800 pr-8">
                  {mealItem.name}
                </h3>

                <h4 className="font-bold mt-2">
                  Ingredients:
                </h4>

                <ul className="list-disc pl-6">
                  {mealItem.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  ))}
                </ul>

                <button
                  onClick={() => selectMeal(mealItem)}
                  aria-pressed={selectedMeals.some(
                    (item) => item.id === mealItem.id
                  )}
                  className={`text-white px-4 py-2 rounded-lg mt-4
                    cursor-pointer ${selectedMeals.some(
                    (item) => item.id === mealItem.id
                  )
                      ? "bg-gray-600 hover:bg-gray-700"
                      : "bg-green-700 hover:bg-green-800"
                    }`}
                >
                  {selectedMeals.some(
                    (item) => item.id === mealItem.id
                  )
                    ? "Deselect Meal"
                    : "Select Meal"}
                </button>
              </div>
            ))}
          </section>
        )}

        {/* Grocery List Tab */}
        {activeTab === "Grocery List" && (
          <section className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">
              Grocery List
            </h2>

            {groceryList.length === 0 && (
              <p className="text-gray-500">
                No groceries added yet.
              </p>
            )}

            <ul>
              {groceryList.map((ingredient) => (
                <li
                  key={ingredient}
                  className="border-b py-3 flex items-center justify-between"
                >
                  <span>{ingredient}</span>

                  <button
                    onClick={() => removeIngredient(ingredient)}
                    aria-label={`Remove ${ingredient}`}
                    className="text-red-600 hover:text-red-800
                   text-2xl font-bold cursor-pointer"
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center p-4">
        <p>MealPrep Planner | 2026</p>
      </footer>

    </div>
  );
}