const meals = [
  {
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    image: "./assets/images (2).jpg",
    difficulty: "Easy", cuisine: "Mediterranean",
    rating: 4.4, reviews: 198,
    prepTime: 15, cookTime: 0, servings: 2,
    ingredients: ["1 large romaine lettuce", "1/2 cup Caesar dressing", "1/2 cup parmesan cheese", "1 cup croutons", "Lemon wedges", "Black pepper"],
    instructions: ["Wash, dry and tear the lettuce.", "Place it in a large bowl.", "Toss with the dressing.", "Add croutons and half the parmesan.", "Top with the rest of the parmesan."],
    nutrition: { Calories: "360 kcal", Protein: "12g", Carbohydrates: "18g", Fat: "27g", Fiber: "4g", Sodium: "700mg" },
    tips: ["Dry the lettuce well", "Add croutons last to keep them crispy"]
  },
  {
    name: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    image: "./assets/images (3).jpg",
    difficulty: "Intermediate", cuisine: "Mediterranean",
    rating: 4.8, reviews: 234,
    prepTime: 30, cookTime: 60, servings: 4,
    ingredients: ["2 large eggplants", "500g ground lamb", "1 onion", "2 garlic cloves", "2 cups tomatoes", "2 cups béchamel", "Parmesan"],
    instructions: ["Slice and salt the eggplants.", "Brush with oil and bake until soft.", "Cook lamb with onion, garlic and tomatoes.", "Preheat oven to 180°C.", "Layer eggplant and meat, top with béchamel.", "Bake 45 minutes, then rest 15 minutes."],
    nutrition: { Calories: "580 kcal", Protein: "36g", Carbohydrates: "32g", Fat: "32g", Fiber: "8g", Sodium: "820mg" },
    tips: ["Salt eggplant to remove bitterness", "Don't skip the resting time", "Use ground beef if lamb is unavailable"]
  },
  {
    name: "Koshary",
    description: "Egyptian rice, lentils and pasta with tomato sauce",
    image: "./assets/images (4).jpg",
    difficulty: "Intermediate", cuisine: "Egyptian",
    rating: 4.9, reviews: 510,
    prepTime: 20, cookTime: 45, servings: 4,
    ingredients: ["1 cup rice", "1 cup brown lentils", "1 cup pasta", "2 cups tomato sauce", "3 onions", "Chickpeas", "Garlic and vinegar"],
    instructions: ["Boil the lentils until half cooked.", "Cook them with the rice.", "Boil the pasta.", "Fry the onions until crispy.", "Make the sauce with garlic and vinegar.", "Layer everything and serve."],
    nutrition: { Calories: "600 kcal", Protein: "22g", Carbohydrates: "105g", Fat: "11g", Fiber: "14g", Sodium: "750mg" },
    tips: ["Dust the onions with flour", "Use the onion oil in the rice"]
  }
];

let currentIndex = -1;
let currentTab = "ingredients";

function getRandomIndex() {
  let index;
  do {
    index = Math.floor(Math.random() * meals.length);
  } while (index === currentIndex);
  return index;
}

function makeItem(item) {
  return `<li>${item}</li>`;
}

function makeBox(label, value) {
  return `<div><span>${label}</span><b>${value}</b></div>`;
}

function showTab() {
  const meal = meals[currentIndex];
  let result;

  if (currentTab === "ingredients") {
    result = `<ol>${meal.ingredients.map(makeItem).join("")}</ol>`;
  } else if (currentTab === "instructions") {
    result = `<ol>${meal.instructions.map(makeItem).join("")}</ol>`;
  } else if (currentTab === "tips") {
    result = `<ul>${meal.tips.map(makeItem).join("")}</ul>`;
  } else {
    result = `<div class="nutrition">
      ${makeBox("Calories", meal.nutrition.Calories)}
      ${makeBox("Protein", meal.nutrition.Protein)}
      ${makeBox("Carbohydrates", meal.nutrition.Carbohydrates)}
      ${makeBox("Fat", meal.nutrition.Fat)}
      ${makeBox("Fiber", meal.nutrition.Fiber)}
      ${makeBox("Sodium", meal.nutrition.Sodium)}
    </div>`;
  }

  document.getElementById("content").innerHTML = result;

  document.getElementById("ingredients").classList.toggle("active", currentTab === "ingredients");
  document.getElementById("instructions").classList.toggle("active", currentTab === "instructions");
  document.getElementById("nutrition").classList.toggle("active", currentTab === "nutrition");
  document.getElementById("tips").classList.toggle("active", currentTab === "tips");
}

function changeTab() {
  currentTab = this.dataset.tab;
  showTab();
}

function showMeal() {
  currentIndex = getRandomIndex();
  const meal = meals[currentIndex];

  document.getElementById("image").src = meal.image;
  document.getElementById("image").alt = meal.name;
  document.getElementById("name").innerHTML = meal.name;
  document.getElementById("description").innerHTML = meal.description;
  document.getElementById("rating").innerHTML = `⭐ ${meal.rating} (${meal.reviews} reviews)`;
  document.getElementById("tags").innerHTML = `<span>${meal.difficulty}</span><span>${meal.cuisine}</span>`;
  document.getElementById("info").innerHTML = `
    <div>🕒<br>Prep Time<br><b>${meal.prepTime} min</b></div>
    <div>🔥<br>Cook Time<br><b>${meal.cookTime} min</b></div>
    <div>👥<br>Servings<br><b>${meal.servings} people</b></div>`;

  document.getElementById("warning").style.display = meal.prepTime + meal.cookTime > 45 ? "block" : "none";

  showTab();
}

document.getElementById("ingredients").addEventListener("click", changeTab);
document.getElementById("instructions").addEventListener("click", changeTab);
document.getElementById("nutrition").addEventListener("click", changeTab);
document.getElementById("tips").addEventListener("click", changeTab);
document.getElementById("another").addEventListener("click", showMeal);

showMeal();