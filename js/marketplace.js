/**
 * FLAVOURS OF BHARAT - MARKETPLACE (SUPABASE VERSION)
 * Fully Working • LocalStorage Cart
 */

import { showToast, supabase } from './main.js';

// ============================
// 1. STATE
// ============================
let dishes = [];
let activeRegion = 'All';
let activeType = 'All';
let currentSort = 'default';
let searchQuery = '';
let maxPrice = 1000;

// ============================
// 2. FETCH DATA FROM SUPABASE
// ============================
async function fetchDishes() {
    try {
        console.log("Fetching dishes from Supabase...");

        const { data, error } = await supabase
            .from('marketplace_dishes')
            .select('*');

        if (error) throw error;

        dishes = data;
        renderDishes();

    } catch (error) {
        console.error("Database Error:", error.message);

        document.getElementById('dishGrid').innerHTML = `
            <p class="text-center text-red-500 py-20">
                Failed to load dishes from backend. Please refresh.
            </p>
        `;
    }
}

// ============================
// 3. RENDER
// ============================
function renderDishes() {
    const grid = document.getElementById('dishGrid');
    const countDisplay = document.getElementById('dishCount');

    if (!grid) return;

    let filtered = dishes.filter(dish => {
        const matchRegion = activeRegion === 'All' || dish.region === activeRegion;
        const matchType = activeType === 'All' || dish.type === activeType;
        const matchPrice = dish.price <= maxPrice;
        const matchSearch =
            dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dish.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dish.seller.toLowerCase().includes(searchQuery.toLowerCase());

        return matchRegion && matchType && matchPrice && matchSearch;
    });

    // SORT
    if (currentSort === 'price-low') filtered.sort((a, b) => a.price - b.price);
    else if (currentSort === 'price-high') filtered.sort((a, b) => b.price - a.price);
    else if (currentSort === 'rating') filtered.sort((a, b) => b.rating - a.rating);

    if (countDisplay) countDisplay.innerText = filtered.length;

    if (filtered.length === 0) {
        grid.innerHTML = `<p class="text-center col-span-full py-20 text-gray-400">No dishes found</p>`;
        return;
    }

    grid.innerHTML = filtered.map(dish => `
        <div class="bg-white rounded-3xl overflow-hidden shadow hover:shadow-lg transition">

            <div onclick="goToProduct(${dish.id})" class="cursor-pointer">
                <img src="${dish.img}" class="w-full h-52 object-cover">

                <div class="p-4">

                    <div class="flex justify-between mb-2">
                        <span class="text-xs bg-gray-100 px-2 py-1 rounded">${dish.state}</span>
                        <span class="text-yellow-500 text-sm">★ ${dish.rating}</span>
                    </div>

                    <h3 class="text-lg font-bold">${dish.name}</h3>

                    <p class="text-xs text-gray-400 mb-2">by ${dish.seller}</p>

                    <div class="flex justify-between items-center mt-3">
                        <span class="font-bold text-lg">₹${dish.price}</span>

                        <button onclick="event.stopPropagation(); addToCart(${dish.id})"
                            class="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700">
                            Add
                        </button>
                    </div>

                </div>
            </div>

        </div>
    `).join('');
}

// ============================
// 4. ADD TO CART (LOCAL STORAGE)
// ============================
window.addToCart = (id) => {
    const dish = dishes.find(d => d.id == id);
    if (!dish) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id == id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            ...dish,
            qty: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Update cart badge
    if (window.updateCartCount) {
        window.updateCartCount();
    }

    showToast(`${dish.name} added to cart`);
};

// ============================
// 5. NAVIGATION
// ============================
window.goToProduct = (id) => {
    window.location.href = `product-details.html?id=${id}`;
};

// ============================
// 6. FILTERS
// ============================
window.filterByRegion = (region, el) => {
    activeRegion = region;

    document.querySelectorAll('.region-chip').forEach(c => c.classList.remove('active'));
    el?.classList.add('active');

    renderDishes();
};

window.filterByType = (type, el) => {
    activeType = (activeType === type) ? 'All' : type;

    document.querySelectorAll('.type-chip').forEach(c => c.classList.remove('active'));
    if (activeType !== 'All') el?.classList.add('active');

    renderDishes();
};

window.setSort = (val) => {
    currentSort = val;
    renderDishes();
};

// ============================
// 7. INIT
// ============================
document.addEventListener('DOMContentLoaded', () => {

    fetchDishes();

    document.getElementById('searchInput')?.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderDishes();
    });

    document.getElementById('priceRangeInput')?.addEventListener('input', (e) => {
        maxPrice = parseInt(e.target.value);

        const display = document.getElementById('priceDisplay');
        if (display) display.innerText = `Under ₹${maxPrice}`;

        renderDishes();
    });

});