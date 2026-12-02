import { MODES, isCompatible } from "../healthy";

const CATEGORIES = ["All", "Starters", "Mains", "Desserts"];

export default function Menu({ dishes, selectedCategory, onCategoryChange, healthyMode, onHealthyModeChange, onAddToCart }) {
  const isHealthyMeal = healthyMode !== null;
  const mode = MODES.find((m) => m.id === healthyMode);

  const filteredDishes = dishes.filter(
    (dish) =>
      (selectedCategory === "All" || dish.category === selectedCategory) &&
      (!isHealthyMeal || isCompatible(dish, healthyMode))
  );

  return (
    <section className="menu">
      <h2>{isHealthyMeal ? "Healthy Meal" : "Menu"}</h2>

      <div className="category-filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {isHealthyMeal ? (
        <div className="healthy-panel">
          <div className="healthy-modes" role="group" aria-label="Healthy Meal mode">
            {MODES.map((m) => (
              <button
                key={m.id}
                className={`filter-btn ${healthyMode === m.id ? "active" : ""}`}
                aria-pressed={healthyMode === m.id}
                onClick={() => onHealthyModeChange(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
          <button className="healthy-exit" onClick={() => onHealthyModeChange(null)}>
            ← Back to full menu
          </button>
        </div>
      ) : (
        <button className="healthy-entry" onClick={() => onHealthyModeChange("pick")}>
          <span aria-hidden="true">💪</span>
          <span>Healthy Meal</span>
          <span aria-hidden="true">→</span>
        </button>
      )}

      {isHealthyMeal && !mode ? (
        <p className="menu-message">Choose a mode to see matching dishes.</p>
      ) : (
        <>
          {filteredDishes.length === 0 ? (
            <p className="menu-message" role="status">
              No dish matches {mode?.label} in {selectedCategory === "All" ? "this menu" : selectedCategory}.
              Try another category or mode.
            </p>
          ) : (
            <div className="dish-grid">
              {filteredDishes.map((dish) => (
                <div key={dish.id} className="dish-card">
                  <span className="dish-emoji">{dish.emoji}</span>
                  <div className="dish-info">
                    <h3>{dish.name}</h3>
                    <p>{dish.description}</p>
                    {mode && <Estimates data={dish.nutrition} />}
                    <div className="dish-footer">
                      <span className="dish-price">€{dish.price.toFixed(2)}</span>
                      <button className="add-btn" onClick={() => onAddToCart(dish)}>
                        Add to cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

function Estimates({ data }) {
  return (
    <div className="estimates">
      <span className="estimates-label">Estimated</span>
      <span className="estimates-kcal">{data.kcal} kcal</span>
      <span>Protein {data.protein} g</span>
      <span>Carbs {data.carbsPct}%</span>
      <span>Fat {data.fatPct}%</span>
      <span>Saturated {data.satFatPct}%</span>
      <span>Fibre {data.fiber} g</span>
    </div>
  );
}
