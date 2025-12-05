// ====== DOM Elements ======
const sideNav = document.getElementById('side-nav');
const mainContent = document.getElementById('main-content');


// Toggle menu (هضيف toggle button لازم في HTML)
const menuToggle = document.createElement('div');
menuToggle.id = 'menu-toggle';
menuToggle.innerHTML = '&#9776;'; // ☰
document.body.appendChild(menuToggle);

menuToggle.addEventListener('click', () => {
    sideNav.classList.toggle('show');
});

// Sections
const searchSection = document.getElementById('search-section');
const categoriesSection = document.getElementById('categories-section');
const areaSection = document.getElementById('area-section');
const ingredientsSection = document.getElementById('ingredients-section');
const contactSection = document.getElementById('contact-section');
const mealsList = document.getElementById('meals-list');
const mealDetails = document.getElementById('meal-details');
const menuBtn = document.getElementById("menu-btn");

// Links
document.getElementById('link-search').addEventListener('click', () => showSection(searchSection));
document.getElementById('link-categories').addEventListener('click', () => { showSection(categoriesSection); getCategories(); });
document.getElementById('link-area').addEventListener('click', () => { showSection(areaSection); getAreas(); });
document.getElementById('link-ingredients').addEventListener('click', () => { showSection(ingredientsSection); getIngredients(); });
document.getElementById('link-contact').addEventListener('click', () => showSection(contactSection));

// Helper function to show section and hide others
function showSection(section) {
    [searchSection, categoriesSection, areaSection, ingredientsSection, contactSection, document.getElementById('meals-section'), document.getElementById('meal-details-section')].forEach(sec => {
        sec.style.display = 'none';
    });
    section.style.display = 'block';
}

// ===== API =====
const API = 'https://www.themealdb.com/api/json/v1/1/';

// ===== Search =====
document.getElementById('search-name').addEventListener('input', async (e) => {
    const name = e.target.value;
    if(name.trim() !== '') {
        const res = await fetch(`${API}search.php?s=${name}`);
        const data = await res.json();
        displayMeals(data.meals);
    } else {
        mealsList.innerHTML = '';
    }
});

document.getElementById('search-letter').addEventListener('input', async (e) => {
    const letter = e.target.value;
    if(letter.trim() !== '') {
        const res = await fetch(`${API}search.php?f=${letter}`);
        const data = await res.json();
        displayMeals(data.meals);
    } else {
        mealsList.innerHTML = '';
    }
});

// ===== Categories =====
async function getCategories() {
    const res = await fetch(`${API}categories.php`);
    const data = await res.json();
    const container = document.getElementById('categories-list');
    container.innerHTML = '';
    data.categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.textContent = cat.strCategory;
        btn.addEventListener('click', () => getMealsByCategory(cat.strCategory));
        container.appendChild(btn);
    });
}

async function getMealsByCategory(category) {
    const res = await fetch(`${API}filter.php?c=${category}`);
    const data = await res.json();
    displayMeals(data.meals.slice(0,20)); // عرض 20 meal فقط
}

async function getAreas() {
    const res = await fetch(`${API}list.php?a=list`);
    const data = await res.json();
    displayAreas(data.meals);
}

function displayAreas(areas) {
    let areaList = document.getElementById("area-list");
    areaList.innerHTML = "";

    areas.forEach(area => {
        areaList.innerHTML += `
            <div class="col-md-3">
                <div class="area-item" onclick="getMealsByArea('${area.strArea}')">
                    <i class="fa-solid fa-house-laptop area-icon"></i>
                    <p>${area.strArea}</p>
                </div>
            </div>
        `;
    });
}

async function getMealsByArea(area) {
    const res = await fetch(`${API}filter.php?a=${area}`);
    const data = await res.json();
    displayMeals(data.meals.slice(0, 20));
}

// ===== Ingredients =====
async function getIngredients() {
    const res = await fetch(`${API}list.php?i=list`);
    const data = await res.json();

    const container = document.getElementById('ingredientList');
    container.innerHTML = '';

    data.meals.slice(0, 20).forEach(ing => {
        const col = document.createElement('div');
        col.className = "col-md-3";

        col.innerHTML = `
            <div class="ingredient-card">
                <i class="fa-solid fa-drumstick-bite"></i>
                <h3>${ing.strIngredient}</h3>
                <p>${ing.strDescription ? ing.strDescription.slice(0,120) : "No description available."}</p>
            </div>
        `;

        col.addEventListener("click", () => getMealsByIngredient(ing.strIngredient));

        container.appendChild(col);
    });
}

async function getMealsByIngredient(ingredient) {
    const res = await fetch(`${API}filter.php?i=${ingredient}`);
    const data = await res.json();
    displayMeals(data.meals.slice(0, 20));
}


// ===== Display Meals =====
function displayMeals(meals) {
    mealsList.innerHTML = '';
    if(!meals) return;
    meals.forEach(meal => {
        const col = document.createElement('div');
        col.classList.add('col-md-3', 'meal-card');
        col.innerHTML = `
            <div class="card">
                <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
                <div class="card-body meal-card-body">
                    <h5 class="card-title">${meal.strMeal}</h5>
                </div>
            </div>
        `;
        col.addEventListener('click', () => showMealDetails(meal.idMeal));
        mealsList.appendChild(col);
    });

    // عرض meals section
    showSection(document.getElementById('meals-section'));
}

// ===== Meal Details =====
function displayMeals(meals) {
    mealsList.innerHTML = '';
    if(!meals) return;
    meals.forEach(meal => {
        const col = document.createElement('div');
        col.classList.add('meal-card');

        col.innerHTML = `
            <div class="meal-img-container">
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <div class="meal-name-overlay">${meal.strMeal}</div>
            </div>
        `;

        col.addEventListener('click', () => showMealDetails(meal.idMeal));
        mealsList.appendChild(col);
    });

    // عرض meals section
    showSection(document.getElementById('meals-section'));
}


// ===== Contact Form Validation =====
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');

const regex = {
    name: /^[a-zA-Z ]{3,}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
    phone: /^01[0-2,5][0-9]{8}$/,
    password: /^[a-zA-Z0-9!@#$%^&*]{6,}$/
};

form.addEventListener('input', () => {
    const nameValid = regex.name.test(form.name.value);
    const emailValid = regex.email.test(form.email.value);
    const phoneValid = regex.phone.test(form.phone.value);
    const passwordValid = regex.password.test(form.password.value);

    submitBtn.disabled = !(nameValid && emailValid && phoneValid && passwordValid);
});

// ===== Initial Meals Display =====
async function initialMeals() {
    const res = await fetch(`${API}search.php?s=`);
    const data = await res.json();
    displayMeals(data.meals.slice(0,20));
}

// show search section first
showSection(searchSection);
initialMeals();
