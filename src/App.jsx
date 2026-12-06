import { useState } from "react";

export default function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [meal, setMeal] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [meals, setMeals] = useState([]);

  function addMeal(event) {
    event.preventDefault();

    if (meal.trim() !== "" && ingredients.trim() !== "") {
      const newMeal = {
        name: meal.trim(),
        ingredients: ingredients.split(",").map(
          (ingredient) => ingredient.trim()
        ).filter((ingredient) => ingredient !== "")
      };

      if (newMeal.ingredients.length === 0) {
        return;
      }

      setMeals([...meals, newMeal]);
      setMeal("");
      setIngredients("");
    }
  }

  function removeMeal(mealIndex) {
    setMeals(meals.filter((mealItem, index) => index !== mealIndex));
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      {/* Header */}
      <header className="bg-green-700 text-white p-5">
        <h1 className="text-3xl font-bold">
          MealPrep Planner
        </h1>

        <nav className="flex flex-wrap gap-6 mt-4">
          {["Home", "Add Meal", "Possible Meals", "Grocery List"].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer pb-1 ${
                  activeTab === tab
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
          <section className="text-center py-10">
            <h2 className="text-4xl font-bold text-green-800">
              Plan Your Meals With Ease
            </h2>

            <p className="text-gray-600 mt-4">
              Organize your meals and simplify your grocery shopping.
            </p>
          </section>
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

              <button
                type="submit"
                className="bg-green-700 hover:bg-green-800
                           text-white p-3 rounded-lg"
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

        {meals.map((mealItem, index) => (
          <div
            key={index}
            className="border rounded-lg p-4 mb-4 relative"
          >
            <button
              onClick={() => removeMeal(index)}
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

            <p className="text-gray-500">
              No groceries added yet.
            </p>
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