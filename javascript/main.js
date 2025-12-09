// (Array of Objects)
const recipes = [
  {
    id: 1,
    name: "Greek Moussaka",
    description:
      "Traditional layered eggplant casserole with lamb and creamy béchamel.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    reviews: 234,
    prepTime: 30,
    cookTime: 60,
    servings: 4,
    difficulty: "Intermediate",
    category: "Mediterranean",
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil",
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "36g",
      carbs: "32g",
      fat: "32g",
      fiber: "8g",
      sodium: "820mg",
    },
    tips: [
      "Salt eggplant to remove bitterness.",
      "Don't skip the resting time - it helps set the layers.",
      "Use ground beef if lamb is unavailable.",
      "Make ahead and reheat for easier serving.",
    ],
  },
  {
    id: 3,
    name: "Creamy Chicken Alfredo",
    description:
      "Rich and creamy pasta dish with parmesan cheese and tender chicken breast.",
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
    reviews: 310,
    prepTime: 15,
    cookTime: 20,
    servings: 3,
    difficulty: "Easy",
    category: "Italian",
    ingredients: [
      "300g Fettuccine pasta",
      "2 Chicken Breasts, sliced",
      "2 cups Heavy Cream",
      "1 cup Parmesan Cheese",
      "3 cloves Garlic, minced",
      "Butter and Parsley",
    ],
    instructions: [
      "Boil pasta in salted water until al dente.",
      "Sauté chicken in butter until golden and cooked through. Remove.",
      "In the same pan, sauté garlic, add heavy cream and simmer.",
      "Stir in parmesan cheese until sauce thickens.",
      "Toss pasta and chicken in the sauce.",
      "Garnish with parsley and serve immediately.",
    ],
    nutrition: {
      calories: "720 kcal",
      protein: "42g",
      carbs: "50g",
      fat: "45g",
      fiber: "2g",
      sodium: "600mg",
    },
    tips: [
      "Use freshly grated parmesan for smoother melting.",
      "Save some pasta water to adjust sauce consistency.",
      "Don't let the sauce boil too hard or the cream might split.",
    ],
  },
  {
    id: 4,
    name: "Spicy Beef Tacos",
    description:
      "Crispy or soft tortilla shells filled with seasoned beef and fresh toppings.",
    image:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=800&auto=format&fit=crop",
    rating: 4.6,
    reviews: 420,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    category: "Mexican",
    ingredients: [
      "8 Taco Shells (Hard or Soft)",
      "500g Ground Beef",
      "1 packet Taco Seasoning",
      "Lettuce, shredded",
      "Cheddar Cheese, shredded",
      "Salsa and Sour Cream",
    ],
    instructions: [
      "Brown the ground beef in a skillet.",
      "Drain excess fat, add seasoning and a splash of water.",
      "Simmer until sauce thickens.",
      "Warm the taco shells in the oven.",
      "Assemble tacos with beef, cheese, lettuce, and salsa.",
    ],
    nutrition: {
      calories: "350 kcal",
      protein: "20g",
      carbs: "25g",
      fat: "18g",
      fiber: "4g",
      sodium: "550mg",
    },
    tips: [
      "Add fresh lime juice for an extra kick.",
      "Warm tortillas make a huge difference in texture.",
      "Customize with guacamole or jalapeños.",
    ],
  },
  {
    id: 5,
    name: "Indian Butter Chicken",
    description:
      "Chicken marinated in yogurt and spices, cooked in a buttery tomato sauce.",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    reviews: 890,
    prepTime: 30,
    cookTime: 40,
    servings: 4,
    difficulty: "Intermediate",
    category: "Indian",
    ingredients: [
      "500g Chicken Thighs, diced",
      "1 cup Plain Yogurt",
      "2 tbsp Garam Masala",
      "1 cup Tomato Puree",
      "1/2 cup Heavy Cream",
      "Butter and Ginger-Garlic paste",
    ],
    instructions: [
      "Marinate chicken with yogurt and spices for at least 1 hour.",
      "Sear chicken in a pan until browned, then remove.",
      "Sauté onions, ginger, and garlic. Add spices and tomato puree.",
      "Simmer sauce, blend if you want it smooth.",
      "Add chicken back, stir in cream and butter.",
      "Serve with Naan bread or Basmati rice.",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "30g",
      carbs: "12g",
      fat: "35g",
      fiber: "3g",
      sodium: "700mg",
    },
    tips: [
      "Use chicken thighs for juicier meat.",
      "Fenugreek leaves (Kasuri Methi) add authentic flavor.",
      "Don't skip the marination step.",
    ],
  },
  {
    id: 6,
    name: "Vegetable Stir-Fry",
    description:
      "A quick, healthy, and colorful mix of vegetables in a savory soy-ginger sauce.",
    image:
      "data:image/jpeg;base64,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",
    rating: 4.5,
    reviews: 150,
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    difficulty: "Easy",
    category: "Asian",
    ingredients: [
      "1 Broccoli head, chopped",
      "2 Carrots, sliced",
      "1 Bell Pepper, sliced",
      "Snap Peas",
      "3 tbsp Soy Sauce",
      "1 tbsp Sesame Oil",
      "Ginger and Garlic, minced",
    ],
    instructions: [
      "Mix soy sauce, sesame oil, ginger, and garlic in a bowl.",
      "Heat oil in a wok or large pan over high heat.",
      "Stir-fry carrots and broccoli first (they take longer).",
      "Add peppers and peas, cook for 2-3 minutes.",
      "Pour sauce over vegetables and toss to coat.",
      "Serve over steamed rice or noodles.",
    ],
    nutrition: {
      calories: "220 kcal",
      protein: "8g",
      carbs: "25g",
      fat: "10g",
      fiber: "6g",
      sodium: "650mg",
    },
    tips: [
      "Cut vegetables into similar sizes for even cooking.",
      "Prep everything before you start cooking (Mise en place).",
      "Keep the heat high for that wok-sear flavor.",
    ],
  },
  {
    id: 7,
    name: "Grilled Salmon & Asparagus",
    description:
      "Healthy Omega-3 rich salmon fillets grilled to perfection with lemon butter.",
    image:
      "data:image/jpeg;base64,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",
    rating: 4.8,
    reviews: 280,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    difficulty: "Intermediate",
    category: "Healthy",
    ingredients: [
      "2 Salmon Fillets",
      "1 bunch Asparagus",
      "1 Lemon, sliced",
      "2 tbsp Butter, melted",
      "Garlic powder",
      "Salt, Pepper, Dill",
    ],
    instructions: [
      "Season salmon and asparagus with salt, pepper, and garlic powder.",
      "Brush with melted butter and top with lemon slices.",
      "Grill or bake at 200°C (400°F) for 12-15 minutes.",
      "Salmon is done when it flakes easily with a fork.",
      "Garnish with fresh dill.",
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "35g",
      carbs: "5g",
      fat: "28g",
      fiber: "3g",
      sodium: "320mg",
    },
    tips: [
      "Leave the skin on while cooking to keep it moist.",
      "Do not overcook; salmon dries out quickly.",
      "Snap the woody ends off the asparagus before cooking.",
    ],
  },
];

// DOM Elements Selection
const elements = {
  image: document.getElementById("recipe-image"),
  name: document.getElementById("recipe-name"),
  desc: document.getElementById("recipe-description"),
  ratingAvg: document.getElementById("rating-average"),
  ratingQty: document.getElementById("rating-quantity"),
  prepTime: document.getElementById("prep-time-display"),
  cookTime: document.getElementById("cook-time-display"),
  servings: document.getElementById("servings-display"),
  difficulty: document.getElementById("difficulty-badge"),
  category: document.getElementById("category-badge"),
  warning: document.getElementById("time-warning"),
  ingredientsList: document.getElementById("ingredients-list"),
  instructionsList: document.getElementById("instructions-list"),
  nutritionGrid: document.getElementById("nutrition-grid"),
  tipsList: document.getElementById("tips-list"),
  btn: document.getElementById("try-another-btn"),
  tabButtons: document.querySelectorAll(".tab-btn"),
  tabContents: document.querySelectorAll(".content-pane"),
};

function getRandomRecipe() {
  const randomIndex = Math.floor(Math.random() * recipes.length);
  return recipes[randomIndex];
}

function renderIngredients(ingredients) {
  elements.ingredientsList.innerHTML = ingredients
    .map(
      (ing, index) => `
        <li class="d-flex align-items-start">
            <div class="ingredient-bullet me-3 mt-1">${index + 1}</div>
            <span class="text-dark">${ing}</span>
        </li>
    `
    )
    .join("");
}

function renderInstructions(instructions) {
  elements.instructionsList.innerHTML = instructions
    .map(
      (inst, index) => `
        <div class="d-flex align-items-start">
            <div class="step-number me-3">${index + 1}</div>
            <div class="pt-2">
                <p class="text-secondary mb-0">${inst}</p>
            </div>
        </div>
    `
    )
    .join("");
}

function renderNutrition(nutrition) {
  const icons = {
    calories: "fire",
    protein: "dumbbell",
    carbs: "wheat-awn",
    fat: "droplet",
    fiber: "seedling",
    sodium: "cube",
  };
  const colors = {
    calories: "orange",
    protein: "primary",
    carbs: "warning",
    fat: "danger",
    fiber: "success",
    sodium: "secondary",
  };

  const html = Object.keys(nutrition)
    .map(
      (key) => `
        <div class="col-md-6">
            <div class="d-flex align-items-center justify-content-between p-3 bg-light rounded-3 border">
                <div class="d-flex align-items-center">
                    <div class="d-flex align-items-center justify-content-center rounded me-3" style="width:40px; height:40px; background-color: var(--bs-${colors[key]}-bg-subtle, #eee);">
                        <i class="fas fa-${icons[key]} text-${colors[key]}"></i>
                    </div>
                    <span class="text-capitalize text-muted fw-bold">${key}</span>
                </div>
                <span class="fw-bold text-dark fs-5">${nutrition[key]}</span>
            </div>
        </div>
    `
    )
    .join("");

  elements.nutritionGrid.innerHTML = html;
}

function renderTips(tips) {
  elements.tipsList.innerHTML = tips
    .map(
      (tip) => `
        <div class="d-flex align-items-start p-3 bg-warning-subtle rounded-3 border-start border-4 border-warning">
            <i class="fas fa-circle-check text-warning fs-5 me-3 mt-1"></i>
            <p class="text-dark mb-0">${tip}</p>
        </div>
    `
    )
    .join("");
}

function displayRecipe(recipe) {
  elements.image.src = recipe.image;
  elements.name.textContent = recipe.name;
  elements.desc.textContent = recipe.description;
  elements.ratingAvg.textContent = recipe.rating;
  elements.ratingQty.textContent = `(${recipe.reviews} reviews)`;
  elements.prepTime.textContent = `${recipe.prepTime} min`;
  elements.cookTime.textContent = `${recipe.cookTime} min`;
  elements.servings.textContent = `${recipe.servings} people`;
  elements.difficulty.textContent = recipe.difficulty;
  elements.category.textContent = recipe.category;

  const totalTime = recipe.prepTime + recipe.cookTime;
  if (totalTime > 45) {
    elements.warning.classList.remove("d-none");
  } else {
    elements.warning.classList.add("d-none");
  }
  renderIngredients(recipe.ingredients);
  renderInstructions(recipe.instructions);
  renderNutrition(recipe.nutrition);
  renderTips(recipe.tips);
}

function setupTabs() {
  elements.tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      elements.tabButtons.forEach((b) => b.classList.remove("active"));

      btn.classList.add("active");

      elements.tabContents.forEach((content) =>
        content.classList.add("d-none")
      );

      const targetId = btn.getAttribute("data-target") + "-tab";
      document.getElementById(targetId).classList.remove("d-none");
    });
  });
}

elements.btn.addEventListener("click", () => {
  elements.btn.innerHTML =
    '<i class="fas fa-spinner fa-spin me-2"></i> Choosing...';

  setTimeout(() => {
    const newRecipe = getRandomRecipe();
    displayRecipe(newRecipe);
    elements.btn.innerHTML =
      '<i class="fas fa-rotate me-2"></i> Try Another Recepie';


    elements.tabButtons[0].click();
  }, 500); 
});

setupTabs();
displayRecipe(recipes[0]);
