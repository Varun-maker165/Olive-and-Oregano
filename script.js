/* ============================================================
   OLIVE & OREGANO — script.js (Combined: data + logic)
   Evaluation 2 · B.Tech CSE Sem 2 · Varun & Bharat
   ============================================================ */


// ══════════════════════════════════════════════════════════════
//  DATA — Recipe Collection (previously data.js)
// ══════════════════════════════════════════════════════════════

const builtInRecipes = [
  // --- Indian ---
  {
    id: 1, name: "Butter Chicken", cuisine: "Indian", category: "Dinner",
    time: 45, rating: 4.8,
    desc: "A classic creamy tomato-based chicken curry.",
    ingredients: ["500g chicken", "200ml cream", "3 tomatoes", "Garam masala", "Butter"],
    steps: ["Marinate chicken in yogurt & spices for 2 hrs.", "Cook chicken in butter until golden.", "Blend tomatoes into sauce, add cream.", "Simmer chicken in sauce 20 mins."],
    tips: "Use heavy cream for richness.",
    img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 2, name: "Paneer Tikka", cuisine: "Indian", category: "Snacks",
    time: 30, rating: 4.5,
    desc: "Grilled spiced cottage cheese cubes.",
    ingredients: ["300g paneer", "1 cup hung curd", "Cumin", "Capsicum", "Onion"],
    steps: ["Cut paneer into cubes.", "Mix curd with spices and marinate.", "Skewer with vegetables.", "Grill at 200°C for 15 mins."],
    tips: "Marinate in hung curd for 4 hours.",
    img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 3, name: "Biryani", cuisine: "Indian", category: "Lunch",
    time: 90, rating: 4.9,
    desc: "Fragrant layered rice dish with spices and meat.",
    ingredients: ["500g basmati rice", "500g chicken", "Saffron", "Caramelised onions", "Whole spices"],
    steps: ["Parboil rice with whole spices.", "Cook chicken masala.", "Layer rice and chicken in pot.", "Seal and dum cook 30 mins."],
    tips: "Dum cook on low flame for best aroma.",
    img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 4, name: "Dal Makhani", cuisine: "Indian", category: "Dinner",
    time: 60, rating: 4.6,
    desc: "Creamy black lentils simmered with butter and cream.",
    ingredients: ["200g black lentils", "100ml cream", "2 tbsp butter", "Tomato puree", "Spices"],
    steps: ["Soak lentils overnight, pressure cook.", "Sauté onion, garlic, tomato puree.", "Add cooked lentils and simmer 30 mins.", "Finish with butter and cream."],
    tips: "Slow cook overnight for best flavour.",
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 17, name: "Aloo Paratha", cuisine: "Indian", category: "Breakfast",
    time: 25, rating: 4.4,
    desc: "Whole wheat flatbread stuffed with spiced potatoes.",
    ingredients: ["2 cups whole wheat flour", "3 boiled potatoes", "Green chili", "Cumin seeds", "Butter"],
    steps: ["Knead soft dough with flour and water.", "Mash potatoes with spices.", "Stuff dough with filling and roll flat.", "Cook on tawa with butter until golden."],
    tips: "Press firmly while cooking for even browning.",
    img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=60",
    isUserAdded: false
  },
  // --- Italian ---
  {
    id: 5, name: "Carbonara", cuisine: "Italian", category: "Dinner",
    time: 20, rating: 4.7,
    desc: "Classic Roman pasta with guanciale and pecorino.",
    ingredients: ["200g spaghetti", "100g guanciale", "2 eggs", "50g Pecorino", "Black pepper"],
    steps: ["Cook spaghetti until al dente.", "Fry guanciale until crispy.", "Mix eggs and cheese with pasta water.", "Toss pasta off heat with egg mix."],
    tips: "Do not scramble the eggs! Use pasta water.",
    img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 6, name: "Margherita Pizza", cuisine: "Italian", category: "Dinner",
    time: 15, rating: 4.4,
    desc: "The original pizza with basil and mozzarella.",
    ingredients: ["Pizza dough", "Tomato sauce", "150g mozzarella", "Fresh basil", "Olive oil"],
    steps: ["Preheat oven to 250°C.", "Stretch dough into round shape.", "Spread sauce, add mozzarella.", "Bake 10 mins, top with fresh basil."],
    tips: "High heat is key for a crispy base.",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 7, name: "Tiramisu", cuisine: "Italian", category: "Dessert",
    time: 30, rating: 4.8,
    desc: "Classic Italian coffee dessert with mascarpone.",
    ingredients: ["250g mascarpone", "3 eggs", "100g ladyfingers", "Strong espresso", "Cocoa powder"],
    steps: ["Whip egg yolks with sugar.", "Fold in mascarpone.", "Dip ladyfingers in espresso briefly.", "Layer biscuits and cream, dust cocoa."],
    tips: "Chill overnight for best texture.",
    img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 8, name: "Risotto", cuisine: "Italian", category: "Lunch",
    time: 40, rating: 4.3,
    desc: "Creamy Arborio rice cooked slowly with broth.",
    ingredients: ["300g arborio rice", "1L vegetable broth", "White wine", "Parmesan", "Onion"],
    steps: ["Sauté onion in butter, add rice.", "Deglaze with white wine.", "Add warm broth one ladle at a time.", "Finish with parmesan and butter."],
    tips: "Add broth ladle by ladle, stir constantly.",
    img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=60",
    isUserAdded: false
  },
  // --- Mexican ---
  {
    id: 9, name: "Tacos Al Pastor", cuisine: "Mexican", category: "Lunch",
    time: 60, rating: 4.6,
    desc: "Spiced pork tacos with a hint of sweetness.",
    ingredients: ["500g pork", "Pineapple chunks", "Corn tortillas", "Chipotle", "Achiote paste"],
    steps: ["Marinate pork in achiote and chipotle.", "Roast with pineapple at 180°C.", "Slice thinly.", "Serve in warm tortillas with salsa."],
    tips: "Slow roast the pork with pineapple.",
    img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 10, name: "Guacamole", cuisine: "Mexican", category: "Snacks",
    time: 10, rating: 4.2,
    desc: "Fresh avocado dip with lime and cilantro.",
    ingredients: ["3 ripe avocados", "1 lime", "Cilantro", "1 tomato", "Salt"],
    steps: ["Mash avocados roughly.", "Add lime juice and salt.", "Fold in diced tomato and cilantro.", "Serve immediately with chips."],
    tips: "Use ripe avocados and serve fresh.",
    img: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 11, name: "Churros", cuisine: "Mexican", category: "Dessert",
    time: 25, rating: 4.5,
    desc: "Crispy fried dough sticks coated in cinnamon sugar.",
    ingredients: ["1 cup flour", "1 cup water", "2 tbsp sugar", "Cinnamon", "Oil for frying"],
    steps: ["Boil water with butter, mix in flour.", "Pipe dough into hot oil.", "Fry until golden, about 3 mins.", "Roll in cinnamon sugar."],
    tips: "Fry at exactly 180°C for perfect crunch.",
    img: "https://images.unsplash.com/photo-1624897000558-27e82b9dc9e2?w=400&q=60",
    isUserAdded: false
  },
  // --- Chinese ---
  {
    id: 12, name: "Kung Pao Chicken", cuisine: "Chinese", category: "Dinner",
    time: 30, rating: 4.7,
    desc: "Spicy stir-fried chicken with peanuts and dried chilies.",
    ingredients: ["400g chicken", "Peanuts", "Dried red chilies", "Sichuan peppercorns", "Soy sauce"],
    steps: ["Marinate chicken in soy and cornstarch.", "Fry chilies and peppercorns in wok.", "Add chicken, stir-fry on high heat.", "Add peanuts and sauce, toss."],
    tips: "Toast the Sichuan pepper for extra aroma.",
    img: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 13, name: "Fried Rice", cuisine: "Chinese", category: "Lunch",
    time: 15, rating: 4.3,
    desc: "Wok-tossed rice with vegetables and egg.",
    ingredients: ["2 cups cooked rice", "2 eggs", "Mixed vegetables", "Soy sauce", "Spring onion"],
    steps: ["Heat wok until very hot.", "Scramble eggs, push to side.", "Add rice and stir-fry on high heat.", "Season with soy sauce and spring onion."],
    tips: "Use day-old cold rice to avoid clumping.",
    img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=60",
    isUserAdded: false
  },
  // --- Japanese ---
  {
    id: 14, name: "Ramen", cuisine: "Japanese", category: "Dinner",
    time: 60, rating: 4.9,
    desc: "Rich noodle soup with toppings in umami broth.",
    ingredients: ["Ramen noodles", "Pork belly chashu", "Soft-boiled egg", "Nori", "Miso broth"],
    steps: ["Prepare miso broth, simmer 2 hours.", "Cook noodles separately.", "Slice chashu pork, halve soft egg.", "Assemble bowl with broth, noodles, toppings."],
    tips: "Simmer broth for hours for deep flavour.",
    img: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 15, name: "Sushi Rolls", cuisine: "Japanese", category: "Lunch",
    time: 45, rating: 4.6,
    desc: "Hand-rolled vinegared rice with fish and vegetables.",
    ingredients: ["Sushi rice", "Nori sheets", "Salmon", "Avocado", "Cucumber"],
    steps: ["Season cooked rice with rice vinegar.", "Place nori on bamboo mat.", "Spread rice, add fillings.", "Roll tightly, slice with wet knife."],
    tips: "Use sushi-grade fish only.",
    img: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 16, name: "Miso Soup", cuisine: "Japanese", category: "Breakfast",
    time: 10, rating: 4.1,
    desc: "Warm Japanese soup with tofu, seaweed, and dashi.",
    ingredients: ["Dashi stock", "2 tbsp miso paste", "Soft tofu", "Wakame seaweed", "Spring onion"],
    steps: ["Heat dashi until simmering.", "Add tofu and wakame.", "Remove from heat.", "Stir in miso paste, garnish with spring onion."],
    tips: "Never boil miso — add it off the heat.",
    img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=60",
    isUserAdded: false
  },
  {
    id: 18, name: "Pancakes", cuisine: "American", category: "Breakfast",
    time: 20, rating: 4.3,
    desc: "Fluffy American-style pancakes with maple syrup.",
    ingredients: ["1.5 cups flour", "2 eggs", "1 cup milk", "2 tbsp sugar", "Maple syrup"],
    steps: ["Mix dry ingredients.", "Whisk in eggs and milk.", "Pour batter on greased pan.", "Flip when bubbles form, serve with syrup."],
    tips: "Do not over-mix the batter — lumps are fine!",
    img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=60",
    isUserAdded: false
  }
];


// ══════════════════════════════════════════════════════════════
//  APP LOGIC — (previously script.js)
// ══════════════════════════════════════════════════════════════

// ── Global State ──────────────────────────────────────────────
const APP_NAME = "Olive & Oregano";   // const
let currentUser = null;               // let — changes on login/logout
let allRecipes = [];
let favoriteIds = [];
let toastTimer = null;


// ── App Init (called on every page) ───────────────────────────
function initApp() {
  loadUserRecipes();
  favoriteIds = loadFavorites();
  currentUser = loadCurrentUser();
  updateAuthUI();

  // Hamburger menu toggle
  const hamburger = document.getElementById("hamburger");
  const navLinks  = document.getElementById("navLinks");
  if (hamburger) {
    hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  // Close modal on overlay click (event bubbling)
  document.getElementById("authModal")?.addEventListener("click", function(e) {
    if (e.target === this) closeAuthModal();
  });
  document.getElementById("recipeModal")?.addEventListener("click", function(e) {
    if (e.target === this) closeRecipeModal();
  });

  // Event delegation for recipe grids
  setupGridDelegation("recipeGrid");
  setupGridDelegation("favGrid");

  // Welcome toast for logged-in user (setTimeout — BOM)
  if (currentUser) {
    setTimeout(() => showToast(`👋 Welcome back, ${currentUser.name}!`), 1000);
  }

  // Show average rating in console (reduce demo)
  if (allRecipes.length) {
    const avg = allRecipes.reduce((sum, r) => sum + r.rating, 0) / allRecipes.length;
    console.log(`${APP_NAME} — Average Rating: ${avg.toFixed(2)}`);
  }
}


// ── localStorage Helpers ───────────────────────────────────────
function loadUserRecipes() {
  // Deep copy builtInRecipes using JSON (JSON.parse + JSON.stringify)
  allRecipes = JSON.parse(JSON.stringify(builtInRecipes));
  const stored = localStorage.getItem("oo_userRecipes");
  if (stored) {
    const userRecipes = JSON.parse(stored);
    allRecipes = [...allRecipes, ...userRecipes]; // spread operator
  }
}

function saveUserRecipes() {
  const userRecipes = allRecipes.filter(r => r.isUserAdded === true);
  localStorage.setItem("oo_userRecipes", JSON.stringify(userRecipes));
}

function loadFavorites() {
  const stored = localStorage.getItem("oo_favorites");
  return stored ? JSON.parse(stored) : [];
}

function saveFavorites(favIds) {
  localStorage.setItem("oo_favorites", JSON.stringify(favIds));
}

function loadCurrentUser() {
  const stored = localStorage.getItem("oo_currentUser");
  return stored ? JSON.parse(stored) : null;
}


// ── Recipe of the Day ──────────────────────────────────────────
function renderRecipeOfDay() {
  const randomIndex = Math.floor(Math.random() * allRecipes.length); // Math.random()
  const recipe = allRecipes[randomIndex];
  const { name, desc, img, time, rating, cuisine } = recipe; // destructuring

  const el = document.getElementById("recipeOfDay");
  if (!el) return;
  el.innerHTML = `
    <div class="rotd-card animate">
      <img src="${img}" alt="${name}" onerror="this.src='https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&q=60'" />
      <div class="rotd-info">
        <h3>${name}</h3>
        <p>${desc}</p>
        <p>⏱ ${time} mins &nbsp;|&nbsp; ⭐ ${rating} &nbsp;|&nbsp; 🍴 ${cuisine}</p>
        <button class="btn-primary" onclick="openRecipeDetail(${recipe.id})">View Recipe</button>
      </div>
    </div>
  `;
}


// ── Cooking Tips (setInterval — BOM) ──────────────────────────
const cookingTips = [
  "Always taste your food while cooking — season as you go!",
  "Let meat rest after cooking for juicier results.",
  "Use room-temperature eggs for fluffier cakes.",
  "A sharp knife is safer than a blunt one.",
  "Salt your pasta water generously — it should taste like the sea.",
  "Mise en place: prepare all ingredients before you start cooking.",
  "Deglaze your pan with liquid to capture all the flavour.",
  "Don't overcrowd the pan — cook in batches for a perfect sear."
];
let tipIndex = 0;

function startTipRotator() {
  const tipEl = document.getElementById("tipText");
  if (!tipEl) return;
  tipEl.textContent = cookingTips[tipIndex];
  setInterval(() => {                         // setInterval is BOM
    tipEl.style.opacity = "0";
    setTimeout(() => {
      tipIndex = (tipIndex + 1) % cookingTips.length;
      tipEl.textContent = cookingTips[tipIndex];
      tipEl.style.opacity = "1";
    }, 400);
  }, 5000);
}


// ── BOM: navigator — Browser Info ─────────────────────────────
function renderBrowserInfo() {
  const el = document.getElementById("browserInfo");
  if (!el) return;
  el.innerHTML = `
    <strong>🖥️ Your Browser Info (navigator object)</strong><br/>
    <strong>Language:</strong> ${navigator.language}<br/>
    <strong>Platform:</strong> ${navigator.platform}<br/>
    <strong>Online:</strong> ${navigator.onLine ? "Yes ✅" : "No ❌"}<br/>
    <strong>Cookies:</strong> ${navigator.cookieEnabled ? "Enabled ✅" : "Disabled ❌"}<br/>
    <strong>User Agent:</strong> <span style="font-size:0.8rem;word-break:break-all">${navigator.userAgent}</span>
  `;
}


// ── async/await — Simulated Recipe Loading ─────────────────────
function simulateDelay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms)); // Promise + callback
}

async function loadRecipesWithDelay() {
  const grid = document.getElementById("recipeGrid");
  if (!grid) return;
  grid.innerHTML = `<div class="loading"><span class="spinner"></span> Loading recipes...</div>`;
  await simulateDelay(700); // await pauses here
  applyFilters();
}


// ── filter() + sort() + map() — Core Recipe Logic ─────────────
function applyFilters() {
  const query    = document.getElementById("recipeSearch")?.value?.toLowerCase().trim() || "";
  const category = document.getElementById("categoryFilter")?.value || "all";
  const sortBy   = document.getElementById("sortFilter")?.value || "none";

  // filter() keeps matching recipes
  let filtered = allRecipes.filter(recipe => {
    const inName  = recipe.name.toLowerCase().includes(query);
    const inIngr  = recipe.ingredients.join(" ").toLowerCase().includes(query);
    const matchSearch = query === "" || inName || inIngr;
    const matchCat    = category === "all" || recipe.category === category || recipe.cuisine === category;
    return matchSearch && matchCat;
  });

  // sort() reorders results
  if (sortBy === "rating-desc") filtered.sort((a, b) => b.rating - a.rating);
  else if (sortBy === "rating-asc")  filtered.sort((a, b) => a.rating - b.rating);
  else if (sortBy === "time-asc")    filtered.sort((a, b) => a.time - b.time);
  else if (sortBy === "time-desc")   filtered.sort((a, b) => b.time - a.time);

  renderRecipeGrid(filtered);
}


// ── DOM Manipulation — Render Recipe Grid ─────────────────────
function renderRecipeGrid(recipes) {
  const grid = document.getElementById("recipeGrid");
  if (!grid) return;
  grid.innerHTML = "";

  if (recipes.length === 0) {
    const msg = document.createElement("p"); // createElement
    msg.className = "no-result";
    msg.textContent = "😕 No recipes found. Try a different search.";
    grid.appendChild(msg);                   // appendChild
    return;
  }

  // map() converts recipe objects → HTML strings
  grid.innerHTML = recipes.map(r => buildCardHTML(r)).join("");
}


// ── Build Card HTML (Destructuring + Template Literals) ────────
function buildCardHTML(recipe) {
  const { id, name, desc, img, time, rating, category, cuisine, isUserAdded } = recipe; // destructuring

  // map() on array to build star string
  const stars = [1,2,3,4,5].map(n => n <= Math.round(rating) ? "★" : "☆").join("");
  const isFav = favoriteIds.includes(id);

  // Ternary operator — delete button only for user-added recipes
  const deleteBtn = isUserAdded
    ? `<button class="btn-delete" data-action="delete" data-id="${id}">🗑 Delete</button>`
    : "";

  return `
    <div class="recipe-card animate" data-id="${id}">
      <img src="${img}" alt="${name}" onerror="this.src='https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&q=60'" />
      <div class="card-body">
        <h3>${name}</h3>
        <p class="card-meta">⏱ ${time} mins &nbsp;|&nbsp; ${cuisine || category}</p>
        <span class="card-badge">${category}</span>
        <p class="star-rating">${stars} <small>(${rating})</small></p>
        <div class="card-actions">
          <button class="btn-view" data-action="view" data-id="${id}">👁 View</button>
          <button class="btn-fav ${isFav ? 'active' : ''}" data-action="fav" data-id="${id}">
            ${isFav ? "❤️ Saved" : "🤍 Save"}
          </button>
          ${deleteBtn}
        </div>
      </div>
    </div>
  `;
}


// ── Event Delegation — ONE listener handles all card clicks ────
function setupGridDelegation(gridId) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.addEventListener("click", function(event) {
    const btn = event.target.closest("[data-action]"); // event.target
    if (!btn) return;
    const action = btn.dataset.action;
    const id     = parseInt(btn.dataset.id);
    if (action === "view")   openRecipeDetail(id);
    if (action === "fav")    toggleFavorite(id);
    if (action === "delete") deleteRecipe(id);
  });
}


// ── Recipe Detail Modal ────────────────────────────────────────
function openRecipeDetail(id) {
  // Closure: 'id' is captured in this function's scope
  const recipe = allRecipes.find(r => r.id === id);
  if (!recipe) return;
  const { name, desc, img, time, rating, cuisine, category, ingredients, steps, tips } = recipe;

  const ingList   = ingredients.map(i => `<li>• ${i}</li>`).join("");
  const stepsList = steps.map((s, idx) => `<li>${idx + 1}. ${s}</li>`).join("");
  const stars     = [1,2,3,4,5].map(n => n <= Math.round(rating) ? "★" : "☆").join("");

  document.getElementById("recipeModalContent").innerHTML = `
    <h2>${name}</h2>
    <div class="detail-meta">
      <span>⏱ ${time} mins</span>
      <span>${stars} (${rating})</span>
      <span>🍴 ${cuisine || category}</span>
      <span>🏷 ${category}</span>
    </div>
    <img src="${img}" alt="${name}" onerror="this.src='https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&q=60'" />
    <p>${desc}</p>
    <h3>🥕 Ingredients</h3><ul>${ingList}</ul>
    <h3>📋 Steps</h3><ol>${stepsList}</ol>
    <h3>💡 Pro Tip</h3>
    <p style="font-style:italic;color:#555;background:#f9fbf7;padding:10px 14px;border-radius:8px">${tips || "Enjoy your meal!"}</p>
  `;
  document.getElementById("recipeModal")?.classList.add("open");
}

function closeRecipeModal() {
  document.getElementById("recipeModal")?.classList.remove("open");
}


// ── Favorites ──────────────────────────────────────────────────
function toggleFavorite(id) {
  const index = favoriteIds.indexOf(id);
  if (index === -1) {
    favoriteIds.push(id);
    showToast("❤️ Added to Favorites!");
  } else {
    favoriteIds.splice(index, 1);
    showToast("💔 Removed from Favorites.");
  }
  saveFavorites(favoriteIds);
  // Re-render whichever grid is present
  if (document.getElementById("recipeGrid")) applyFilters();
  if (document.getElementById("favGrid"))    renderFavorites();
}

function renderFavorites() {
  const grid = document.getElementById("favGrid");
  if (!grid) return;
  const favRecipes = allRecipes.filter(r => favoriteIds.includes(r.id)); // filter()
  grid.innerHTML = favRecipes.length === 0
    ? `<p class="no-result">💔 No favorites yet. Click 🤍 on any recipe to save it here!</p>`
    : favRecipes.map(r => buildCardHTML(r)).join(""); // map()
}


// ── Delete Recipe ──────────────────────────────────────────────
function deleteRecipe(id) {
  if (!window.confirm("Are you sure you want to delete this recipe?")) return; // BOM: window.confirm
  allRecipes  = allRecipes.filter(r => r.id !== id);
  favoriteIds = favoriteIds.filter(fid => fid !== id);
  saveFavorites(favoriteIds);
  saveUserRecipes();
  if (document.getElementById("recipeGrid")) applyFilters();
  showToast("🗑️ Recipe deleted.");
}


// ── Hero Search ────────────────────────────────────────────────
function doHeroSearch() {
  const q = document.getElementById("heroSearch").value.trim();
  // BOM: window.location to navigate
  window.location.href = `recipes.html?search=${encodeURIComponent(q)}`;
}


// ── Add Recipe Form ────────────────────────────────────────────
function handleAddRecipe(event) {
  event.preventDefault();
  const name     = document.getElementById("rName").value.trim();
  const ingRaw   = document.getElementById("rIngredients").value.trim();
  const stepsRaw = document.getElementById("rSteps").value.trim();
  const category = document.getElementById("rCategory").value;
  const timeVal  = parseInt(document.getElementById("rTime").value);
  const imageUrl = document.getElementById("rImage").value.trim();
  const errorEl  = document.getElementById("addRecipeError");

  if (!name)                    { showError(errorEl, "Recipe name is required."); return; }
  if (!ingRaw)                  { showError(errorEl, "Enter at least one ingredient."); return; }
  if (!stepsRaw)                { showError(errorEl, "Enter at least one step."); return; }
  if (!category)                { showError(errorEl, "Please select a category."); return; }
  if (!timeVal || timeVal < 1)  { showError(errorEl, "Enter a valid preparation time."); return; }

  errorEl.textContent = "";

  // split() + map() + filter() to parse ingredients and steps
  const ingredients = ingRaw.split(",").map(s => s.trim()).filter(Boolean);
  const steps       = stepsRaw.split(".").map(s => s.trim()).filter(Boolean);

  const newRecipe = {
    id:          Date.now(),   // unique Number ID
    name, cuisine: category, category,
    time:        timeVal,
    rating:      3.0,
    desc:        `User added recipe: ${name}`,
    ingredients, steps,
    tips:        "Enjoy your homemade dish!",
    img:         imageUrl || "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&q=60",
    isUserAdded: true
  };

  allRecipes.push(newRecipe);
  saveUserRecipes(); // JSON.stringify to localStorage

  document.getElementById("addRecipeForm").reset();
  showToast(`✅ "${name}" added successfully!`);
  setTimeout(() => { window.location.href = "recipes.html"; }, 800); // BOM + setTimeout
}


// ── Contact Form ───────────────────────────────────────────────
function handleContact(event) {
  event.preventDefault();
  const name    = document.getElementById("cName").value.trim();
  const email   = document.getElementById("cEmail").value.trim();
  const message = document.getElementById("cMessage").value.trim();
  const errorEl = document.getElementById("contactError");

  if (!name)               { showError(errorEl, "Please enter your name."); return; }
  if (!email.includes("@")) { showError(errorEl, "Enter a valid email."); return; }
  if (message.length < 10) { showError(errorEl, "Message must be at least 10 characters."); return; }

  errorEl.textContent = "";
  document.getElementById("contactForm").reset();
  showToast("📤 Message sent! We'll get back to you soon.");
}


// ══════════════════════════════════════════════════════════════
//  AUTH — Demo/Popup only (no real account system)
//  Sirf popup aata hai, Login/Signup pe toast dikhta hai
// ══════════════════════════════════════════════════════════════

function openAuthModal() {
  document.getElementById("authModal")?.classList.add("open");
  switchTab("login");
}

function closeAuthModal() {
  document.getElementById("authModal")?.classList.remove("open");
  // Clear any error messages
  const le = document.getElementById("loginError");
  const se = document.getElementById("signupError");
  if (le) le.textContent = "";
  if (se) se.textContent = "";
}

function switchTab(tab) {
  document.querySelectorAll(".auth-tab").forEach(t => t.classList.remove("active")); // querySelectorAll + forEach
  if (tab === "login") {
    document.getElementById("tabLogin").classList.add("active");
    document.getElementById("loginForm").style.display  = "block";
    document.getElementById("signupForm").style.display = "none";
  } else {
    document.getElementById("tabSignup").classList.add("active");
    document.getElementById("loginForm").style.display  = "none";
    document.getElementById("signupForm").style.display = "block";
  }
}

// Demo Login — validates fields, then sets a fake currentUser (no real DB)
function handleLogin() {
  const email    = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const errorEl  = document.getElementById("loginError");

  if (!email || !email.includes("@")) { showError(errorEl, "Enter a valid email."); return; }
  if (!password || password.length < 4) { showError(errorEl, "Password must be at least 4 characters."); return; }

  // Demo: extract name from email (e.g. varun@mail.com → "Varun")
  const demoName = email.split("@")[0];
  const displayName = demoName.charAt(0).toUpperCase() + demoName.slice(1);

  currentUser = { name: displayName, email };
  localStorage.setItem("oo_currentUser", JSON.stringify(currentUser));

  closeAuthModal();
  updateAuthUI();
  showToast(`👋 Welcome back, ${displayName}!`);
}

// Demo Signup — validates fields, then logs in instantly (no real DB)
function handleSignup() {
  const name     = document.getElementById("signupName").value.trim();
  const email    = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();
  const errorEl  = document.getElementById("signupError");

  if (!name)                { showError(errorEl, "Please enter your name."); return; }
  if (!email.includes("@")) { showError(errorEl, "Enter a valid email."); return; }
  if (password.length < 6)  { showError(errorEl, "Password must be at least 6 characters."); return; }

  // Demo: just store the name and treat as logged in
  currentUser = { name, email };
  localStorage.setItem("oo_currentUser", JSON.stringify(currentUser));

  closeAuthModal();
  updateAuthUI();
  showToast(`🎉 Welcome aboard, ${name}!`);
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem("oo_currentUser");
  updateAuthUI();
  showToast("👋 Logged out successfully.");
}

function updateAuthUI() {
  const btn = document.getElementById("authNavBtn");
  if (!btn) return;
  if (currentUser) {
    btn.textContent = `👤 ${currentUser.name.split(" ")[0]}`;
    btn.onclick = handleLogout;
  } else {
    btn.textContent = "Login";
    btn.onclick = openAuthModal;
  }
}


// ── Toast Notification (Closure) ──────────────────────────────
// toastTimer is closed over by the inner setTimeout — classic closure
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000); // closure over 'toast'
}

function showError(el, msg) {
  if (!el) return;
  el.textContent = msg;
  setTimeout(() => { el.textContent = ""; }, 4000); // setTimeout callback
}


// ── Handle URL params on recipes page (search & cuisine) ───────
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search); // BOM: window.location
  const searchParam = params.get("search");
  if (searchParam) {
    const el = document.getElementById("recipeSearch");
    if (el) { el.value = searchParam; }
  }
});
