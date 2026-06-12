type FoodItem = {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

const STORAGE_KEY = "dailyFoods";
const DATE_KEY = "dailyFoodsDate";

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function getStoredFoods(): FoodItem[] {
  if (typeof window === "undefined") return [];

  const savedDate = localStorage.getItem(DATE_KEY);
  const today = getToday();

  if (savedDate !== today) {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(DATE_KEY, today);
    return [];
  }

  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveFoods(foods: FoodItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(foods));
  localStorage.setItem(DATE_KEY, getToday());
}

export const CalorieStore = {
  addFood(food: FoodItem) {
    const foods = getStoredFoods();
    foods.push(food);
    saveFoods(foods);
  },

  getFoods(): FoodItem[] {
    return getStoredFoods();
  },

  getTotals() {
    const foods = getStoredFoods();

    return foods.reduce(
      (acc, item) => {
        acc.calories += item.calories;
        acc.protein += item.protein;
        acc.carbs += item.carbs;
        acc.fat += item.fat;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  },

  reset() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(DATE_KEY, getToday());
  }
};