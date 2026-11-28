(function () {
  "use strict";

  const DIFFICULTY_POINTS = {
    Easy: 5,
    Intermediate: 10,
    Advanced: 20,
    Expert: 30
  };
  const MEAL_TYPES = {
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
    snacks: "Snacks"
  };
  const RECIPE_MEAL_TYPES = {
    "recipe-1": ["lunch", "dinner"],
    "recipe-2": ["breakfast", "lunch"],
    "recipe-3": ["lunch", "dinner"],
    "recipe-4": ["lunch", "dinner", "snacks"],
    "recipe-5": ["lunch", "dinner"],
    "recipe-6": ["breakfast", "snacks"],
    "recipe-7": ["lunch", "dinner"],
    "recipe-8": ["lunch", "dinner"],
    "recipe-9": ["lunch", "dinner"],
    "recipe-10": ["lunch", "dinner"],
    "recipe-11": ["breakfast", "snacks"],
    "recipe-12": ["lunch", "dinner"],
    "recipe-13": ["lunch", "dinner"],
    "recipe-14": ["lunch", "dinner"],
    "recipe-15": ["lunch", "dinner"],
    "recipe-16": ["lunch", "dinner"],
    "recipe-17": ["lunch", "dinner"],
    "recipe-18": ["lunch", "snacks"],
    "recipe-19": ["lunch", "dinner"],
    "recipe-20": ["lunch", "dinner"],
    "recipe-21": ["lunch", "snacks"],
    "recipe-22": ["breakfast", "snacks"],
    "recipe-23": ["lunch", "dinner"],
    "recipe-24": ["lunch", "dinner"],
    "recipe-25": ["breakfast", "snacks"],
    "recipe-26": ["lunch", "dinner"],
    "recipe-27": ["lunch", "dinner"],
    "recipe-28": ["lunch", "dinner"],
    "recipe-29": ["lunch", "dinner"],
    "recipe-30": ["breakfast", "snacks"]
  };
  const RANKS = [
    { id: "little-spoon", name: "Little Spoon", icon: "🥄", points: 0 },
    { id: "kitchen-rookie", name: "Kitchen Rookie", icon: "🧑‍🍳", points: 50 },
    { id: "whisk-taker", name: "Whisk Taker", icon: "🥣", points: 150 },
    { id: "seasoned-cook", name: "Seasoned Cook", icon: "🧂", points: 300 },
    { id: "flavour-master", name: "Flavour Master", icon: "🍳", points: 600 },
    { id: "culinary-icon", name: "Culinary Icon", icon: "🍰", points: 1000 },
    { id: "cook-club-legend", name: "Cook Club Legend", icon: "👑", points: 2000 }
  ];
  const FRIENDS = [
    { id: "maya-chen", name: "Maya Chen", rank: "Seasoned Cook", avatar: "👩🏽‍🍳", avatarClass: "avatar-rose", recentDishes: [{ recipeId: "recipe-13", when: "Today" }, { recipeId: "recipe-11", when: "Yesterday" }, { recipeId: "recipe-28", when: "This week" }] },
    { id: "jordan-lee", name: "Jordan Lee", rank: "Whisk Taker", avatar: "👨🏿‍🍳", avatarClass: "avatar-sage", recentDishes: [{ recipeId: "recipe-8", when: "Today" }, { recipeId: "recipe-20", when: "Yesterday" }, { recipeId: "recipe-16", when: "This week" }] },
    { id: "sofia-patel", name: "Sofia Patel", rank: "Flavour Master", avatar: "👩🏻‍🍳", avatarClass: "avatar-peach", recentDishes: [{ recipeId: "recipe-26", when: "Today" }, { recipeId: "recipe-14", when: "Yesterday" }, { recipeId: "recipe-18", when: "This week" }] },
    { id: "oliver-brooks", name: "Oliver Brooks", rank: "Kitchen Rookie", avatar: "👨🏻‍🍳", avatarClass: "avatar-blue", recentDishes: [{ recipeId: "recipe-19", when: "Today" }, { recipeId: "recipe-12", when: "Yesterday" }, { recipeId: "recipe-10", when: "This week" }] }
  ];
  const ACHIEVEMENTS = [
    { id: "first-bite", name: "First Bite", icon: "🍴", description: "Cook your first recipe.", requirement: "Cook any recipe.", unlocked: function (activity) { return activity.meals >= 1; } },
    { id: "pasta-professional", name: "Pasta Professional", icon: "🍝", description: "Cook five different pasta recipes.", requirement: "Cook 5 different pasta recipes.", unlocked: function (activity) { return activity.pastaRecipes >= 5; } },
    { id: "adventurous-appetite", name: "Adventurous Appetite", icon: "🌶️", description: "Complete your first advanced recipe.", requirement: "Cook an Advanced recipe.", unlocked: function (activity) { return activity.difficulties.indexOf("Advanced") !== -1; } },
    { id: "masterpiece", name: "Masterpiece", icon: "🏅", description: "Complete your first expert recipe.", requirement: "Cook an Expert recipe.", unlocked: function (activity) { return activity.difficulties.indexOf("Expert") !== -1; } },
    { id: "food-critic", name: "Food Critic", icon: "⭐", description: "Write ten reviews.", requirement: "Write 10 recipe reviews.", unlocked: function (activity) { return activity.reviews >= 10; } },
    { id: "recipe-creator", name: "Recipe Creator", icon: "📝", description: "Share your first original recipe.", requirement: "Share an original recipe.", unlocked: function (activity) { return activity.recipes >= 1; } },
    { id: "community-favourite", name: "Community Favourite", icon: "💚", description: "Share five original recipes.", requirement: "Share 5 original recipes.", unlocked: function (activity) { return activity.recipes >= 5; } },
    { id: "kitchen-regular", name: "Kitchen Regular", icon: "📅", description: "Record twenty cooking occasions.", requirement: "Record 20 meals in your diary.", unlocked: function (activity) { return activity.meals >= 20; } }
  ];
  const ALLERGEN_INGREDIENTS = {
    milk: ["milk", "yogurt", "yoghurt", "parmesan", "cheese", "butter", "cream", "whey", "ghee"],
    egg: ["egg"],
    wheat: ["wheat", "bread", "flour", "pasta", "couscous", "seitan", "barley", "rye", "breadcrumbs", "bulgur"],
    soy: ["soy", "soya", "tofu", "edamame", "miso", "tempeh"],
    peanut: ["peanut", "groundnut"],
    "tree-nut": ["almond", "cashew", "walnut", "pecan", "pistachio", "hazelnut", "macadamia", "brazil nut", "pine nut"],
    sesame: ["sesame", "tahini"],
    fish: ["salmon", "tuna", "cod", "anchovy", "sardine", "fish sauce"],
    shellfish: ["shrimp", "prawn", "crab", "lobster", "oyster", "mussel", "clam", "scallop"]
  };

  const storage = {
    get: function (key, fallback) {
      try {
        const saved = localStorage.getItem("cookClub." + key);
        return saved === null ? fallback : JSON.parse(saved);
      } catch (error) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem("cookClub." + key, JSON.stringify(value));
        return true;
      } catch (error) {
        return false;
      }
    }
  };

  let savedIds = storage.get("saved", []);
  let customRecipes = storage.get("recipes", []);
  let cookingHistory = storage.get("history", []);
  let cookedRecipeIds = storage.get("cookedRecipes", []);
  let reviews = storage.get("reviews", []);
  let unlockedRankIds = storage.get("unlockedRanks", null);
  let unlockedAchievementIds = storage.get("unlockedAchievements", null);
  let friendShares = storage.get("friendShares", []);
  let points = storage.get("points", 0);

  if (!Array.isArray(savedIds)) savedIds = [];
  if (!Array.isArray(customRecipes)) customRecipes = [];
  if (!Array.isArray(cookingHistory)) cookingHistory = [];
  if (!Array.isArray(cookedRecipeIds)) cookedRecipeIds = [];
  if (!Array.isArray(reviews)) reviews = [];
  if (!Array.isArray(friendShares)) friendShares = [];
  if (!Array.isArray(unlockedRankIds)) unlockedRankIds = null;
  if (!Array.isArray(unlockedAchievementIds)) unlockedAchievementIds = null;
  if (typeof points !== "number" || !Number.isFinite(points)) points = 0;
  let recipesNeedSave = false;
  customRecipes = customRecipes.map(function (recipe) {
    if (!DIFFICULTY_POINTS[recipe.difficulty]) {
      recipesNeedSave = true;
      return Object.assign({}, recipe, { difficulty: "Intermediate" });
    }
    return recipe;
  });
  if (recipesNeedSave) storage.set("recipes", customRecipes);
  cookingHistory.forEach(function (entry) {
    if (entry.recipeId) {
      if (cookedRecipeIds.indexOf(entry.recipeId) === -1) cookedRecipeIds.push(entry.recipeId);
      return;
    }
    const recipe = LISTINGS.concat(customRecipes).find(function (item) { return item.name === entry.name; });
    if (recipe && cookedRecipeIds.indexOf(recipe.id) === -1) cookedRecipeIds.push(recipe.id);
  });
  storage.set("cookedRecipes", cookedRecipeIds);

  const ingredientsFilter = document.getElementById("ingredients-filter");
  const searchBox = document.getElementById("search-box");
  const timeFilter = document.getElementById("time-filter");
  const applianceFilter = document.getElementById("appliance-filter");
  const difficultyFilter = document.getElementById("difficulty-filter");
  const mealTypeFilter = document.getElementById("meal-type-filter");
  const allergyFilter = document.getElementById("allergy-filter");
  const allergensFilter = document.getElementById("allergens-filter");
  const grid = document.getElementById("listing-grid");
  const savedGrid = document.getElementById("saved-grid");
  const emptyMessage = document.getElementById("empty-message");
  const resultsStatus = document.getElementById("saved-count");
  const recipeForm = document.getElementById("recipe-form");
  const recipePhotoInput = document.getElementById("recipe-photo");
  const recipePhotoPreview = document.getElementById("recipe-photo-preview");
  const friendGrid = document.getElementById("friend-grid");
  const friendProfile = document.getElementById("friend-profile");
  const friendProfileHeading = document.getElementById("friend-profile-heading");
  const friendDishes = document.getElementById("friend-dishes");
  const friendShareForm = document.getElementById("friend-share-form");
  const reviewForm = document.getElementById("review-form");
  const recipeDialog = document.getElementById("recipe-dialog");
  const toast = document.getElementById("site-toast");
  const heroImageSlots = document.querySelectorAll(".hero-image");
  let toastTimer;
  let toastHideTimer;
  const recentCookActionAt = new Map();
  let activeFriendId = "";
  let recipePhotoPreviewUrl = "";

  document.title = STARTUP.name + " — good food, less guesswork";
  document.getElementById("tagline").textContent = STARTUP.tagline;
  document.getElementById("pitch").textContent = STARTUP.pitch;

  function allRecipes() {
    return LISTINGS.concat(customRecipes);
  }

  function startHeroSlideshow() {
    if (heroImageSlots.length !== 2 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const featuredRecipes = allRecipes().filter(function (recipe) {
      return recipe.image &&
        !recipe.ingredients.some(function (ingredient) { return /\beggs?\b/i.test(ingredient); }) &&
        !/\beggs?\b/i.test(recipe.imageAlt || "");
    });
    if (featuredRecipes.length < 2) return;

    let activeSlot = 0;
    let currentRecipe = 0;
    heroImageSlots[0].src = featuredRecipes[0].image;
    heroImageSlots[0].alt = featuredRecipes[0].imageAlt || featuredRecipes[0].name;
    heroImageSlots[0].setAttribute("aria-hidden", "false");
    heroImageSlots[1].src = featuredRecipes[1].image;
    heroImageSlots[1].alt = featuredRecipes[1].imageAlt || featuredRecipes[1].name;

    window.setInterval(function () {
      const nextRecipe = (currentRecipe + 1) % featuredRecipes.length;
      const nextSlot = (activeSlot + 1) % heroImageSlots.length;
      const nextImage = heroImageSlots[nextSlot];
      const recipe = featuredRecipes[nextRecipe];

      const activateImage = function () {
        nextImage.alt = recipe.imageAlt || recipe.name;
        nextImage.setAttribute("aria-hidden", "false");
        heroImageSlots[activeSlot].classList.remove("is-active");
        heroImageSlots[activeSlot].setAttribute("aria-hidden", "true");
        nextImage.classList.add("is-active");
        activeSlot = nextSlot;
        currentRecipe = nextRecipe;
      };

      if (nextImage.getAttribute("src") === recipe.image && nextImage.complete) {
        activateImage();
      } else {
        nextImage.addEventListener("load", activateImage, { once: true });
        nextImage.src = recipe.image;
      }
    }, 6500);
  }

  function textElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    element.textContent = text;
    return element;
  }

  function getRecipeReviews(recipeId) {
    return reviews.filter(function (review) { return review.recipeId === recipeId; });
  }

  function recipeRating(recipe) {
    const addedReviews = getRecipeReviews(recipe.id);
    const totalReviews = (recipe.reviews || 0) + addedReviews.length;
    if (totalReviews === 0) return null;
    const totalScore = (recipe.rating || 0) * (recipe.reviews || 0) + addedReviews.reduce(function (sum, review) {
      return sum + review.rating;
    }, 0);
    return { average: totalScore / totalReviews, count: totalReviews };
  }

  function recipeReward(recipe) {
    return DIFFICULTY_POINTS[recipe.difficulty] || DIFFICULTY_POINTS.Intermediate;
  }

  function recipeMealTypes(recipe) {
    if (Array.isArray(recipe.mealTypes)) {
      const selectedTypes = recipe.mealTypes.filter(function (type) { return MEAL_TYPES[type]; });
      if (selectedTypes.length > 0) return selectedTypes;
    }
    return RECIPE_MEAL_TYPES[recipe.id] || ["dinner"];
  }

  function updateMealTypeSelection(field) {
    field.closest("label").classList.toggle("is-selected", field.checked);
  }

  function prepareRecipeImage(file) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      return Promise.reject(new Error("Choose a JPG, PNG, or WebP image."));
    }
    if (file.size > 8 * 1024 * 1024) {
      return Promise.reject(new Error("Choose an image smaller than 8 MB."));
    }

    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onerror = function () { reject(new Error("The selected photo could not be read. Please try another image.")); };
      reader.onload = function () {
        const image = new Image();
        image.onerror = function () { reject(new Error("The selected photo could not be opened. Please try another image.")); };
        image.onload = function () {
          const scale = Math.min(1, 1000 / Math.max(image.naturalWidth, image.naturalHeight));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(image.naturalWidth * scale);
          canvas.height = Math.round(image.naturalHeight * scale);
          const context = canvas.getContext("2d");
          if (!context) {
            reject(new Error("This browser could not prepare the photo."));
            return;
          }
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        image.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  function makeCard(recipe, index, ingredients) {
    const card = document.createElement("article");
    card.className = "recipe-card";
    const hasCooked = cookedRecipeIds.indexOf(recipe.id) !== -1;

    const visual = textElement("button", "recipe-image-button tone-" + (index % 4), "");
    visual.type = "button";
    visual.addEventListener("click", function () { openRecipe(recipe); });
    if (recipe.image) {
      const image = document.createElement("img");
      image.src = recipe.image;
      image.alt = recipe.imageAlt || recipe.name;
      image.loading = "lazy";
      image.decoding = "async";
      visual.appendChild(image);
    } else {
      visual.appendChild(textElement("span", "community-image-label", "Cook Club · community recipe"));
      visual.setAttribute("aria-label", "View recipe: " + recipe.name);
    }

    const body = textElement("div", "recipe-body", "");
    body.appendChild(textElement("span", "tag", recipe.category));
    const title = textElement("button", "recipe-title-button", recipe.name);
    title.type = "button";
    title.addEventListener("click", function () { openRecipe(recipe); });
    const titleHeading = document.createElement("h2");
    titleHeading.appendChild(title);
    body.appendChild(titleHeading);
    body.appendChild(textElement("p", "", recipe.description));
    const mealTypeTags = textElement("div", "meal-type-tags", "");
    recipeMealTypes(recipe).forEach(function (type) {
      mealTypeTags.appendChild(textElement("span", "meal-type-tag", MEAL_TYPES[type]));
    });
    body.appendChild(mealTypeTags);
    body.appendChild(textElement("p", "recipe-difficulty difficulty-" + recipe.difficulty.toLowerCase(),
      recipe.difficulty + (hasCooked
        ? " · points earned on first cook"
        : " · +" + recipeReward(recipe) + " Club Points")));

    const meta = textElement("div", "recipe-meta", "");
    meta.appendChild(textElement("span", "", "◷ " + recipe.time + " min"));
    meta.appendChild(textElement("span", "", "Kitchen: " + recipe.appliance));
    const rating = recipeRating(recipe);
    meta.appendChild(textElement("span", "", rating
      ? "★ " + rating.average.toFixed(1) + " (" + rating.count + ")"
      : "☆ Be the first to rate"));
    body.appendChild(meta);

    const matched = recipe.ingredients.filter(function (ingredient) {
      return ingredients.some(function (query) {
        return ingredient.toLowerCase().includes(query) || query.includes(ingredient.toLowerCase());
      });
    });
    body.appendChild(textElement("p", "ingredient-line", "With: " + recipe.ingredients.join(", ")));
    if (ingredients.length > 0) {
      body.appendChild(textElement("p", "ingredient-line matched-ingredients", matched.length
        ? "In your kitchen: " + matched.join(", ")
        : "No ingredient matches"));
    }
    body.appendChild(textElement("p", "recipe-author", "Shared by " + recipe.author));

    const method = document.createElement("details");
    method.className = "recipe-method";
    method.appendChild(textElement("summary", "", "View cooking steps"));
    if (recipe.steps && recipe.steps.length > 0) {
      const stepList = document.createElement("ol");
      recipe.steps.forEach(function (step) {
        stepList.appendChild(textElement("li", "", step));
      });
      method.appendChild(stepList);
    } else {
      method.appendChild(textElement("p", "muted", "The cook hasn't added step-by-step directions yet."));
    }
    body.appendChild(method);

    const actions = textElement("div", "recipe-actions", "");
    const isSaved = savedIds.indexOf(recipe.id) !== -1;
    const saveButton = textElement("button", "button save-button" + (isSaved ? " is-saved" : ""), "");
    saveButton.type = "button";
    saveButton.dataset.recipeAction = "save";
    saveButton.dataset.recipeId = recipe.id;
    saveButton.setAttribute("aria-pressed", isSaved ? "true" : "false");
    const bookmark = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    bookmark.setAttribute("viewBox", "0 0 24 24");
    bookmark.setAttribute("aria-hidden", "true");
    bookmark.setAttribute("focusable", "false");
    const bookmarkPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    bookmarkPath.setAttribute("d", "M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-3.8L6 21V4.75Z");
    bookmark.appendChild(bookmarkPath);
    saveButton.append(bookmark, textElement("span", "", isSaved ? "Saved" : "Save recipe"));
    saveButton.addEventListener("click", function () { toggleSaved(recipe.id); });

    const cookedButton = textElement("button", "button cook-button" + (hasCooked ? " is-made" : " secondary"), hasCooked ? "✓ Made it!" : "I made this");
    cookedButton.type = "button";
    cookedButton.dataset.recipeAction = "cooked";
    cookedButton.dataset.recipeId = recipe.id;
    cookedButton.setAttribute("aria-pressed", hasCooked ? "true" : "false");
    cookedButton.addEventListener("click", function () {
      if (!hasCooked) recordCooked(recipe, false, cookedButton);
    });

    actions.append(saveButton, cookedButton);
    if (hasCooked) {
      const cookAgainButton = textElement("button", "text-button cook-again-button", "Cook again · no bonus points");
      cookAgainButton.type = "button";
      cookAgainButton.dataset.recipeAction = "cook-again";
      cookAgainButton.dataset.recipeId = recipe.id;
      cookAgainButton.addEventListener("click", function () { recordCooked(recipe, true); });
      const reviewButton = textElement("button", "text-button rate-recipe-button", "Rate & review");
      reviewButton.type = "button";
      reviewButton.addEventListener("click", function () { startReview(recipe); });
      actions.append(cookAgainButton, reviewButton);
    }
    body.appendChild(actions);
    card.append(visual, body);
    return card;
  }

  function openRecipe(recipe) {
    document.getElementById("dialog-recipe-category").textContent = recipe.category;
    document.getElementById("dialog-recipe-name").textContent = recipe.name;
    document.getElementById("dialog-recipe-description").textContent = recipe.description;

    const image = document.getElementById("dialog-recipe-image");
    image.hidden = !recipe.image;
    if (recipe.image) {
      image.src = recipe.image;
      image.alt = recipe.imageAlt || recipe.name;
    } else {
      image.removeAttribute("src");
      image.alt = "";
    }

    const meta = document.getElementById("dialog-recipe-meta");
    meta.replaceChildren();
    meta.appendChild(textElement("span", "", "◷ " + recipe.time + " min"));
    meta.appendChild(textElement("span", "", "Kitchen: " + recipe.appliance));
    const hasCooked = cookedRecipeIds.indexOf(recipe.id) !== -1;
    meta.appendChild(textElement("span", "", recipe.difficulty + (hasCooked
      ? " · points earned on first cook"
      : " · +" + recipeReward(recipe) + " points")));
    const rating = recipeRating(recipe);
    meta.appendChild(textElement("span", "", rating
      ? "★ " + rating.average.toFixed(1) + " (" + rating.count + " reviews)"
      : "☆ Be the first to rate"));

    const ingredientList = document.getElementById("dialog-recipe-ingredients");
    ingredientList.replaceChildren.apply(ingredientList, recipe.ingredients.map(function (ingredient) {
      return textElement("li", "", ingredient);
    }));

    const stepList = document.getElementById("dialog-recipe-steps");
    stepList.replaceChildren.apply(stepList, (recipe.steps || []).map(function (step) {
      return textElement("li", "", step);
    }));
    document.getElementById("dialog-no-steps").hidden = Boolean(recipe.steps && recipe.steps.length);

    const reviewList = document.getElementById("dialog-recipe-reviews");
    reviewList.replaceChildren();
    const recipeReviews = getRecipeReviews(recipe.id).concat(
      COMMUNITY_REVIEWS.filter(function (review) { return review.recipeId === recipe.id; })
    );
    if (recipeReviews.length === 0) {
      reviewList.appendChild(textElement("li", "muted", "No notes yet. Be the first to share what you think."));
    } else {
      recipeReviews.forEach(function (review) {
        const item = textElement("li", "", "");
        item.appendChild(textElement("span", "review-stars", "★".repeat(review.rating) + "☆".repeat(5 - review.rating)));
        item.appendChild(textElement("p", "", "“" + review.text + "”"));
        item.appendChild(textElement("small", "", review.author));
        reviewList.appendChild(item);
      });
    }
    recipeDialog.showModal();
  }

  function selectedValues(details) {
    return Array.prototype.map.call(
      details.querySelectorAll('input[type="checkbox"]:checked'),
      function (checkbox) { return checkbox.value; }
    );
  }

  function updateFilterSummary(details, values, emptyLabel) {
    const summary = details.querySelector(".filter-selection");
    summary.textContent = values.length === 0 ? emptyLabel : values.length + " selected";
    details.querySelectorAll(".filter-options input[type='checkbox']").forEach(function (checkbox) {
      checkbox.closest("label").classList.toggle("is-selected", checkbox.checked);
    });
  }

  function recipeHasSelectedAllergen(recipe, selectedAllergens, customAllergens) {
    const ingredients = recipe.ingredients.map(function (ingredient) { return ingredient.toLowerCase(); });
    const allergenTerms = selectedAllergens.reduce(function (terms, allergen) {
      return terms.concat(ALLERGEN_INGREDIENTS[allergen] || []);
    }, []).concat(customAllergens);

    return allergenTerms.some(function (term) {
      return ingredients.some(function (ingredient) {
        if (term === "milk" && /^(coconut|oat|rice) milk$/.test(ingredient.trim())) return false;
        const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp("(^|[^a-z])" + escapedTerm + "(s|es)?($|[^a-z])", "i").test(ingredient);
      });
    });
  }

  function renderRecipeCards(container, recipes, ingredientTerms) {
    container.replaceChildren.apply(container, recipes.map(function (recipe, index) {
      return makeCard(recipe, index, ingredientTerms);
    }));
  }

  function renderListings() {
    const ingredientTerms = ingredientsFilter.value.split(",").map(function (item) {
      return item.trim().toLowerCase();
    }).filter(Boolean);
    const query = searchBox.value.trim().toLowerCase();
    const timeRanges = selectedValues(timeFilter).map(function (range) {
      return range.split("-").map(Number);
    });
    const appliances = selectedValues(applianceFilter);
    const difficulties = selectedValues(difficultyFilter);
    const mealTypes = selectedValues(mealTypeFilter);
    const selectedAllergens = selectedValues(allergyFilter);
    const customAllergens = allergensFilter.value.split(",").map(function (item) {
      return item.trim().toLowerCase();
    }).filter(Boolean);
    updateFilterSummary(timeFilter, timeRanges, "Any time");
    updateFilterSummary(applianceFilter, appliances, "Any appliance");
    updateFilterSummary(difficultyFilter, difficulties, "Any level");
    updateFilterSummary(mealTypeFilter, mealTypes, "Any meal");
    updateFilterSummary(allergyFilter, selectedAllergens, "None selected");

    const matches = allRecipes().filter(function (recipe) {
      const searchable = [
        recipe.name,
        recipe.category,
        recipe.description,
        recipe.ingredients.join(" "),
        recipe.author
      ].join(" ").toLowerCase();
      const matchesText = !query || searchable.includes(query);
      const matchesIngredients = ingredientTerms.length === 0 || ingredientTerms.some(function (term) {
        return recipe.ingredients.some(function (ingredient) { return ingredient.toLowerCase().includes(term); });
      });
      const matchesTime = timeRanges.length === 0 || timeRanges.some(function (range) {
        return recipe.time >= range[0] && recipe.time <= range[1];
      });
      const matchesAppliance = appliances.length === 0 || appliances.indexOf(recipe.appliance) !== -1;
      const matchesDifficulty = difficulties.length === 0 || difficulties.indexOf(recipe.difficulty) !== -1;
      const matchesMealType = mealTypes.length === 0 || recipeMealTypes(recipe).some(function (type) {
        return mealTypes.indexOf(type) !== -1;
      });
      const matchesAllergies = !recipeHasSelectedAllergen(recipe, selectedAllergens, customAllergens);
      return matchesText && matchesIngredients && matchesTime && matchesAppliance &&
        matchesDifficulty && matchesMealType && matchesAllergies;
    });

    renderRecipeCards(grid, matches, ingredientTerms);
    emptyMessage.hidden = matches.length > 0;

    const ingredientMatchCount = ingredientTerms.length > 0
      ? matches.filter(function (recipe) {
        return recipe.ingredients.some(function (ingredient) {
          return ingredientTerms.some(function (term) { return ingredient.toLowerCase().includes(term); });
        });
      }).length
      : 0;
    const savedCount = savedIds.length;
    resultsStatus.textContent = matches.length + (matches.length === 1 ? " recipe" : " recipes") +
      (ingredientTerms.length ? " · " + ingredientMatchCount + " with your ingredients" : "") +
      " · " + savedCount + (savedCount === 1 ? " saved" : " saved");
  }

  function renderSavedRecipes() {
    const recipes = allRecipes().filter(function (recipe) {
      return savedIds.indexOf(recipe.id) !== -1;
    });
    renderRecipeCards(savedGrid, recipes, []);
    document.getElementById("saved-status").textContent =
      recipes.length + (recipes.length === 1 ? " recipe saved" : " recipes saved");
    document.getElementById("saved-empty").hidden = recipes.length > 0;
  }

  function toggleSaved(id) {
    const isSaved = savedIds.indexOf(id) !== -1;
    if (!isSaved) {
      savedIds.push(id);
    } else {
      savedIds = savedIds.filter(function (savedId) { return savedId !== id; });
    }
    storage.set("saved", savedIds);
    renderListings();
    renderSavedRecipes();
    focusRecipeAction(id, "save");
    showToast(isSaved ? "Removed from your recipe board." : "Saved to your recipe board.");
  }

  function focusRecipeAction(recipeId, action) {
    const buttons = document.querySelectorAll("button[data-recipe-action]");
    const target = Array.prototype.find.call(buttons, function (button) {
      return button.dataset.recipeId === recipeId &&
        button.dataset.recipeAction === action &&
        !button.closest("[hidden]");
    });
    if (target) {
      target.focus({ preventScroll: true });
    } else {
      document.getElementById("saved-status").focus({ preventScroll: true });
    }
  }

  function recordCooked(recipe, deliberateRepeat, clickedButton) {
    const alreadyCooked = cookedRecipeIds.indexOf(recipe.id) !== -1;
    if (alreadyCooked && !deliberateRepeat) return;
    const now = Date.now();
    if (deliberateRepeat) {
      const previousAction = recentCookActionAt.get(recipe.id) || 0;
      if (now - previousAction < 1200) return;
      recentCookActionAt.set(recipe.id, now);
    }

    if (!alreadyCooked) cookedRecipeIds.push(recipe.id);
    const reward = alreadyCooked ? 0 : recipeReward(recipe);
    cookingHistory.unshift({
      recipeId: recipe.id,
      name: recipe.name,
      date: new Date().toLocaleDateString(),
      difficulty: recipe.difficulty,
      pointsAwarded: reward
    });
    points += reward;
    storage.set("history", cookingHistory);
    storage.set("cookedRecipes", cookedRecipeIds);
    storage.set("points", points);
    const celebrations = renderProgression(true);
    if (clickedButton) {
      clickedButton.classList.remove("secondary");
      clickedButton.classList.add("is-made");
      clickedButton.textContent = "✓ Made it!";
      clickedButton.setAttribute("aria-pressed", "true");
    }
    renderCommunity();
    renderListings();
    renderSavedRecipes();
    focusRecipeAction(recipe.id, deliberateRepeat ? "cook-again" : "cooked");
    showToast("Added to your cooking diary!" +
      (reward > 0 ? " +" + reward + " Club Points." : " No bonus points for cooking this recipe again.") +
      (celebrations.length ? " " + celebrations.join(" ") : ""));
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    window.clearTimeout(toastHideTimer);
    const icon = textElement("span", "toast-icon", message.indexOf("Removed") === 0 ? "↶" : "✓");
    icon.setAttribute("aria-hidden", "true");
    toast.replaceChildren(icon, textElement("span", "", message));
    toast.hidden = false;
    toast.classList.remove("is-visible");
    window.requestAnimationFrame(function () {
      toast.classList.add("is-visible");
    });
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
      toastHideTimer = window.setTimeout(function () { toast.hidden = true; }, 220);
    }, 3200);
  }

  function startReview(recipe) {
    const select = document.getElementById("review-recipe");
    select.value = recipe.id;
    if (window.location.hash !== "#community") window.location.hash = "community";
    window.setTimeout(function () {
      select.value = recipe.id;
      document.getElementById("review-text").focus({ preventScroll: true });
      reviewForm.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center"
      });
    }, 0);
  }

  function showView() {
    const requested = (window.location.hash || "#home").slice(1);
    const views = document.querySelectorAll("[data-view]");
    const exists = Array.prototype.some.call(views, function (view) { return view.id === requested; });
    const current = exists ? requested : "home";

    views.forEach(function (view) { view.hidden = view.id !== current; });
    document.querySelectorAll("nav a").forEach(function (link) {
      if (link.getAttribute("href") === "#" + current) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    window.scrollTo(0, 0);
  }

  function getActivitySnapshot() {
    const completedIds = [];
    cookingHistory.forEach(function (entry) {
      const recipe = allRecipes().find(function (item) {
        return item.id === entry.recipeId || (!entry.recipeId && item.name === entry.name);
      });
      if (recipe && completedIds.indexOf(recipe.id) === -1) completedIds.push(recipe.id);
    });

    const completedRecipes = completedIds.map(function (id) {
      return allRecipes().find(function (recipe) { return recipe.id === id; });
    }).filter(Boolean);
    const pastaRecipes = completedRecipes.filter(function (recipe) {
      return /\b(pasta|spaghetti|linguine|fettuccine|penne|macaroni|rigatoni|fusilli|lasagna|lasagne|ravioli|tortellini)\b/i
        .test(recipe.name + " " + recipe.ingredients.join(" "));
    });

    return {
      meals: cookingHistory.length,
      reviews: reviews.length,
      recipes: customRecipes.length,
      pastaRecipes: pastaRecipes.length,
      difficulties: completedRecipes.map(function (recipe) { return recipe.difficulty; })
    };
  }

  function renderProgression(celebrate) {
    const currentRankIndex = RANKS.reduce(function (current, rank, index) {
      return points >= rank.points ? index : current;
    }, 0);
    const currentRank = RANKS[currentRankIndex];
    const nextRank = RANKS[currentRankIndex + 1];
    const unlockedRanks = RANKS.filter(function (rank) { return points >= rank.points; });
    const newlyUnlockedRanks = unlockedRankIds === null ? [] : unlockedRanks.filter(function (rank) {
      return unlockedRankIds.indexOf(rank.id) === -1;
    });
    unlockedRankIds = unlockedRanks.map(function (rank) { return rank.id; });
    storage.set("unlockedRanks", unlockedRankIds);

    const activity = getActivitySnapshot();
    const unlockedAchievements = ACHIEVEMENTS.filter(function (achievement) {
      return achievement.unlocked(activity);
    });
    const newlyUnlockedAchievements = unlockedAchievementIds === null ? [] : unlockedAchievements.filter(function (achievement) {
      return unlockedAchievementIds.indexOf(achievement.id) === -1;
    });
    unlockedAchievementIds = unlockedAchievements.map(function (achievement) { return achievement.id; });
    storage.set("unlockedAchievements", unlockedAchievementIds);

    document.getElementById("rank-icon").textContent = currentRank.icon;
    document.getElementById("rank-name").textContent = currentRank.name;
    document.getElementById("points-total").textContent = String(points);

    const progressTrack = document.getElementById("rank-progress-track");
    const progressFill = document.getElementById("rank-progress-fill");
    if (nextRank) {
      const progress = Math.min(100, Math.max(0,
        ((points - currentRank.points) / (nextRank.points - currentRank.points)) * 100
      ));
      progressFill.style.width = progress + "%";
      progressTrack.setAttribute("aria-valuenow", String(Math.floor(progress)));
      progressTrack.setAttribute("aria-valuetext", points + " Club Points; " + (nextRank.points - points) + " to " + nextRank.name);
      document.getElementById("rank-next").textContent =
        (nextRank.points - points) + " points to " + nextRank.name;
    } else {
      progressFill.style.width = "100%";
      progressTrack.setAttribute("aria-valuenow", "100");
      progressTrack.setAttribute("aria-valuetext", "Highest rank achieved");
      document.getElementById("rank-next").textContent = "You've reached the highest rank!";
    }

    const rankList = document.getElementById("rank-list");
    rankList.replaceChildren();
    RANKS.forEach(function (rank, index) {
      const isUnlocked = points >= rank.points;
      const item = textElement("article", "rank-item" + (isUnlocked ? "" : " is-locked") +
        (rank.id === currentRank.id ? " is-current" : ""), "");
      item.appendChild(textElement("span", "rank-item-icon", rank.icon));
      const copy = textElement("span", "rank-item-copy", "");
      copy.appendChild(textElement("strong", "rank-item-name", rank.name));
      const endPoints = RANKS[index + 1] ? RANKS[index + 1].points - 1 : null;
      copy.appendChild(textElement("small", "rank-item-points", endPoints === null
        ? rank.points.toLocaleString() + "+ points"
        : rank.points.toLocaleString() + "–" + endPoints.toLocaleString() + " points"));
      item.append(copy, textElement("span", "rank-item-status",
        rank.id === currentRank.id ? "Your rank" : isUnlocked ? "Unlocked ✓" : "🔒"));
      rankList.appendChild(item);
    });

    const achievementGrid = document.getElementById("achievement-grid");
    achievementGrid.replaceChildren();
    ACHIEVEMENTS.forEach(function (achievement) {
      const isUnlocked = unlockedAchievements.some(function (item) { return item.id === achievement.id; });
      const card = textElement("article", "achievement-card" + (isUnlocked ? "" : " is-locked"), "");
      card.appendChild(textElement("span", "achievement-icon", achievement.icon));
      const copy = textElement("div", "achievement-copy", "");
      copy.appendChild(textElement("h3", "", achievement.name));
      copy.appendChild(textElement("p", "", achievement.description));
      copy.appendChild(textElement("span", "achievement-status", isUnlocked ? "Unlocked ✓" : achievement.requirement));
      card.appendChild(copy);
      achievementGrid.appendChild(card);
    });
    document.getElementById("achievement-progress").textContent =
      unlockedAchievements.length + " of " + ACHIEVEMENTS.length + " achievements unlocked";

    if (!celebrate) return [];
    return newlyUnlockedRanks.map(function (rank) { return "Rank unlocked: " + rank.icon + " " + rank.name + "!"; })
      .concat(newlyUnlockedAchievements.map(function (achievement) {
        return "Achievement unlocked: " + achievement.icon + " " + achievement.name + "!";
      }));
  }

  function renderFriends() {
    friendGrid.replaceChildren();
    FRIENDS.forEach(function (friend) {
      const card = textElement("article", "friend-card", "");
      const button = textElement("button", "friend-card-button", "");
      button.type = "button";
      button.addEventListener("click", function () { openFriendProfile(friend.id); });
      button.appendChild(textElement("span", "friend-avatar " + friend.avatarClass, friend.avatar));
      const copy = textElement("span", "friend-card-copy", "");
      copy.appendChild(textElement("strong", "friend-card-name", friend.name));
      copy.appendChild(textElement("span", "friend-card-rank", friend.rank));
      button.append(copy, textElement("span", "friend-card-arrow", "View profile →"));
      card.appendChild(button);
      friendGrid.appendChild(card);
    });
  }

  function renderFriendRecipeOptions() {
    const select = document.getElementById("friend-recipe-select");
    const previousValue = select.value;
    select.replaceChildren();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Choose a recipe";
    placeholder.disabled = true;
    placeholder.selected = true;
    select.appendChild(placeholder);
    allRecipes().forEach(function (recipe) {
      const option = document.createElement("option");
      option.value = recipe.id;
      option.textContent = recipe.name;
      select.appendChild(option);
    });
    if (allRecipes().some(function (recipe) { return recipe.id === previousValue; })) {
      select.value = previousValue;
    }
  }

  function renderFriendProfile(friend) {
    friendProfileHeading.replaceChildren();
    const avatar = textElement("span", "friend-avatar friend-profile-avatar " + friend.avatarClass, friend.avatar);
    avatar.setAttribute("aria-hidden", "true");
    const identity = textElement("div", "friend-profile-identity", "");
    identity.appendChild(textElement("p", "eyebrow", "Cook Club friend"));
    const name = textElement("h2", "", friend.name);
    name.id = "friend-profile-name";
    name.tabIndex = -1;
    identity.append(name, textElement("p", "friend-profile-rank", "Rank · " + friend.rank));
    friendProfileHeading.append(avatar, identity);

    friendDishes.replaceChildren();
    friend.recentDishes.forEach(function (dish) {
      const recipe = allRecipes().find(function (item) { return item.id === dish.recipeId; });
      if (!recipe) return;
      const card = textElement("article", "friend-dish-card", "");
      const button = textElement("button", "friend-dish-button", "");
      button.type = "button";
      button.setAttribute("aria-label", "View " + recipe.name);
      button.addEventListener("click", function () { openRecipe(recipe); });
      if (recipe.image) {
        const image = document.createElement("img");
        image.src = recipe.image;
        image.alt = "";
        image.loading = "lazy";
        button.appendChild(image);
      }
      button.appendChild(textElement("span", "friend-dish-name", recipe.name));
      card.append(button, textElement("small", "friend-dish-date", dish.when));
      friendDishes.appendChild(card);
    });

    document.getElementById("friend-share-prompt").textContent =
      "Send " + friend.name.split(" ")[0] + " a recipe to try.";
    document.getElementById("friend-share-feedback").textContent = "";
    renderFriendRecipeOptions();

    const sharedList = document.getElementById("friend-shared-list");
    sharedList.replaceChildren();
    const sharedRecipes = friendShares.filter(function (share) { return share.friendId === friend.id; });
    if (sharedRecipes.length === 0) {
      sharedList.appendChild(textElement("li", "muted", "No recipes shared yet."));
      return;
    }
    sharedRecipes.forEach(function (share) {
      const recipe = allRecipes().find(function (item) { return item.id === share.recipeId; });
      const item = textElement("li", "", "");
      item.append(
        textElement("span", "", recipe ? recipe.name : share.recipeName),
        textElement("small", "", share.sharedAt)
      );
      sharedList.appendChild(item);
    });
  }

  function openFriendProfile(friendId) {
    const friend = FRIENDS.find(function (item) { return item.id === friendId; });
    if (!friend) return;
    activeFriendId = friend.id;
    friendGrid.hidden = true;
    friendProfile.hidden = false;
    renderFriendProfile(friend);
    document.getElementById("friend-profile-name").focus({ preventScroll: true });
  }

  function renderRecipeOptions() {
    const select = document.getElementById("review-recipe");
    const previousValue = select.value;
    select.replaceChildren();
    allRecipes().forEach(function (recipe) {
      const option = document.createElement("option");
      option.value = recipe.id;
      option.textContent = recipe.name;
      select.appendChild(option);
    });
    if (allRecipes().some(function (recipe) { return recipe.id === previousValue; })) {
      select.value = previousValue;
    }
  }

  function renderCommunity() {
    renderProgression(false);

    const historyList = document.getElementById("cooking-history");
    historyList.replaceChildren();
    if (cookingHistory.length === 0) {
      historyList.appendChild(textElement("li", "muted", "Your first cooked recipe will show up here."));
    } else {
      cookingHistory.forEach(function (item) {
        historyList.appendChild(textElement("li", "", item.name + " · " + item.date));
      });
    }

    const reviewList = document.getElementById("review-list");
    reviewList.replaceChildren();
    const recentReviews = reviews.slice().reverse().concat(COMMUNITY_REVIEWS).slice(0, 6);
    recentReviews.forEach(function (review) {
      const entry = textElement("li", "", "");
      entry.appendChild(textElement("span", "review-stars", "★".repeat(review.rating) + "☆".repeat(5 - review.rating)));
      entry.appendChild(textElement("p", "", "“" + review.text + "”"));
      entry.appendChild(textElement("small", "", review.recipeName + " · " + review.author));
      reviewList.appendChild(entry);
    });
  }

  recipePhotoInput.addEventListener("change", function () {
    if (recipePhotoPreviewUrl) window.URL.revokeObjectURL(recipePhotoPreviewUrl);
    recipePhotoPreviewUrl = "";
    recipePhotoPreview.hidden = true;
    recipePhotoPreview.removeAttribute("src");
    const file = recipePhotoInput.files && recipePhotoInput.files[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      document.getElementById("recipe-feedback").textContent = "Choose a JPG, PNG, or WebP image.";
      recipePhotoInput.value = "";
      return;
    }
    recipePhotoPreviewUrl = window.URL.createObjectURL(file);
    recipePhotoPreview.src = recipePhotoPreviewUrl;
    recipePhotoPreview.hidden = false;
  });

  recipeForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const formData = new FormData(recipeForm);
    const mealTypes = formData.getAll("mealTypes").filter(function (type) {
      return Boolean(MEAL_TYPES[type]);
    });
    if (mealTypes.length === 0) {
      document.getElementById("recipe-feedback").textContent = "Choose at least one meal time for your recipe.";
      return;
    }
    const photoFile = formData.get("photo");
    let recipeImage = "";
    if (photoFile && photoFile.size > 0) {
      const feedback = document.getElementById("recipe-feedback");
      try {
        recipeImage = await prepareRecipeImage(photoFile);
      } catch (error) {
        feedback.textContent = error.message;
        return;
      }
    }
    const recipe = {
      id: "community-" + Date.now(),
      name: String(formData.get("name")).trim(),
      category: "From the community",
      description: String(formData.get("description")).trim(),
      ingredients: String(formData.get("ingredients")).split(",").map(function (ingredient) {
        return ingredient.trim();
      }).filter(Boolean),
      mealTypes: mealTypes,
      time: Number(formData.get("time")),
      appliance: String(formData.get("appliance")),
      difficulty: String(formData.get("difficulty")),
      steps: String(formData.get("steps") || "").split("\n").map(function (step) {
        return step.trim();
      }).filter(Boolean),
      rating: 0,
      reviews: 0,
      author: "You"
    };

    if (!recipe.name || !recipe.description || recipe.ingredients.length === 0) return;
    if (recipeImage) {
      recipe.image = recipeImage;
      recipe.imageAlt = "Photo shared by the cook for " + recipe.name;
    }
    customRecipes.unshift(recipe);
    if (!storage.set("recipes", customRecipes)) {
      customRecipes.shift();
      document.getElementById("recipe-feedback").textContent =
        "This recipe could not be saved in this browser. Try a smaller photo or free some browser storage.";
      return;
    }
    points += 25;
    storage.set("points", points);
    recipeForm.reset();
    document.querySelectorAll("#recipe-form input[name='mealTypes']").forEach(updateMealTypeSelection);
    if (recipePhotoPreviewUrl) window.URL.revokeObjectURL(recipePhotoPreviewUrl);
    recipePhotoPreviewUrl = "";
    recipePhotoPreview.hidden = true;
    recipePhotoPreview.removeAttribute("src");
    const celebrations = renderProgression(true);
    document.getElementById("recipe-feedback").textContent = "Your recipe is on the menu! You earned 25 Club Points.";
    renderRecipeOptions();
    renderListings();
    renderCommunity();
    showToast("Recipe shared with the club! +25 Club Points." +
      (celebrations.length ? " " + celebrations.join(" ") : ""));
  });

  reviewForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const recipe = allRecipes().find(function (item) {
      return item.id === document.getElementById("review-recipe").value;
    });
    if (!recipe) return;

    reviews.push({
      recipeId: recipe.id,
      recipeName: recipe.name,
      rating: Number(document.getElementById("review-rating").value),
      text: document.getElementById("review-text").value.trim(),
      author: "You"
    });
    points += 5;
    storage.set("reviews", reviews);
    storage.set("points", points);
    reviewForm.reset();
    const celebrations = renderProgression(true);
    document.getElementById("review-feedback").textContent = "Thanks for sharing the love! You earned 5 Club Points.";
    renderCommunity();
    renderListings();
    renderSavedRecipes();
    showToast("Review posted! +5 Club Points." +
      (celebrations.length ? " " + celebrations.join(" ") : ""));
  });

  document.getElementById("filter-form").addEventListener("submit", function (event) {
    event.preventDefault();
  });
  [ingredientsFilter, searchBox, allergensFilter].forEach(function (field) {
    field.addEventListener("input", renderListings);
    field.addEventListener("change", renderListings);
  });
  document.querySelectorAll("#filter-form input[type='checkbox']").forEach(function (field) {
    field.addEventListener("change", renderListings);
  });
  document.querySelectorAll("#recipe-form input[name='mealTypes']").forEach(function (field) {
    updateMealTypeSelection(field);
    field.addEventListener("change", function () { updateMealTypeSelection(field); });
  });
  document.getElementById("clear-filters").addEventListener("click", function () {
    document.getElementById("filter-form").reset();
    renderListings();
  });
  document.getElementById("friend-back").addEventListener("click", function () {
    activeFriendId = "";
    friendProfile.hidden = true;
    friendGrid.hidden = false;
  });
  friendShareForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const friend = FRIENDS.find(function (item) { return item.id === activeFriendId; });
    const recipe = allRecipes().find(function (item) {
      return item.id === document.getElementById("friend-recipe-select").value;
    });
    if (!friend || !recipe) return;

    friendShares.unshift({
      friendId: friend.id,
      recipeId: recipe.id,
      recipeName: recipe.name,
      sharedAt: new Date().toLocaleDateString()
    });
    if (!storage.set("friendShares", friendShares)) {
      friendShares.shift();
      document.getElementById("friend-share-feedback").textContent =
        "This share could not be saved in this browser. Try freeing some browser storage.";
      return;
    }

    friendShareForm.reset();
    renderFriendProfile(friend);
    document.getElementById("friend-share-feedback").textContent =
      "Recipe shared with " + friend.name + ".";
    showToast("Shared " + recipe.name + " with " + friend.name + ".");
  });
  document.getElementById("dialog-close").addEventListener("click", function () {
    recipeDialog.close();
  });

  window.addEventListener("hashchange", showView);
  renderFriends();
  renderRecipeOptions();
  renderListings();
  renderSavedRecipes();
  renderCommunity();
  startHeroSlideshow();
  showView();
})();
