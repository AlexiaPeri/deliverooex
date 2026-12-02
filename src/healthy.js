// Healthy Meal filtering rules.
// Thresholds are the spec's proposed starting values, not yet validated by a dietitian.
// Ranges are per meal and inclusive. Percentages are shares of total calories.

// Dishes whose estimate is less certain than this are hidden. Placeholder value, to calibrate.
export const CONFIDENCE_MIN = 0.7;

const SHARED_LIMITS = {
  satFatPct: { max: 10 },
  fiber: { min: 6 },
};

export const MODES = [
  {
    id: "balanced",
    label: "Équilibré",
    limits: {
      ...SHARED_LIMITS,
      kcal: { min: 500, max: 750 },
      protein: { min: 20 },
      carbsPct: { min: 45, max: 55 },
      fatPct: { min: 25, max: 35 },
    },
  },
  {
    id: "diet",
    label: "Diet",
    limits: {
      ...SHARED_LIMITS,
      kcal: { min: 350, max: 550 },
      protein: { min: 25 },
      carbsPct: { max: 45 },
      fatPct: { min: 20, max: 30 },
    },
  },
  {
    id: "muscle",
    label: "Prise de muscle",
    limits: {
      ...SHARED_LIMITS,
      kcal: { min: 650, max: 900 },
      protein: { min: 35 },
      carbsPct: { min: 45, max: 55 },
      fatPct: { min: 20, max: 30 },
    },
  },
];

// A dish flagged with any of these is excluded from every mode.
// Sugar in sauces is deliberately not counted as added sugar.
const EXCLUDED_FLAGS = ["fried", "addedSugar", "fruitJuice"];

function isWithin(value, { min = -Infinity, max = Infinity }) {
  return typeof value === "number" && value >= min && value <= max;
}

export function isCompatible(dish, modeId) {
  const mode = MODES.find((m) => m.id === modeId);
  const data = dish.nutrition;
  if (!mode || !data) return false;
  if (!(data.confidence >= CONFIDENCE_MIN)) return false;
  // A missing flag counts as a failure: only an explicit `false` passes.
  if (EXCLUDED_FLAGS.some((flag) => data[flag] !== false)) return false;
  return Object.entries(mode.limits).every(([key, range]) => isWithin(data[key], range));
}
