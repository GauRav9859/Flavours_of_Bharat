/**
 * FLAVOURS OF BHARAT - PRODUCT DETAILS (SUPABASE VERSION)
 * Fully Working + Cart Enabled (LocalStorage)
 */

import { showToast, supabase } from './main.js';

// ============================
// 1. STATE
// ============================
let dishes = [];
let selectedQty = 1;

// Get product ID from URL (?id=1)
const params = new URLSearchParams(window.location.search);
const productId = parseInt(params.get('id'));

// ============================
// 2. FETCH DISHES FROM SUPABASE
// ============================
async function fetchDishes() {
    try {
        console.log("Fetching product details from Supabase...");

        const { data, error } = await supabase
            .from('marketplace_dishes')
            .select('*');

        if (error) throw error;

        dishes = data;
        renderProduct();

    } catch (err) {
        console.error("Database Error:", err.message);

        document.getElementById('productContainer').innerHTML = `
            <p class="text-center py-20 text-red-500">
                Failed to load product. Please try again.
            </p>
        `;
    }
}

// ============================
// 3. RENDER PRODUCT
// ============================
function renderProduct() {
    const container = document.getElementById('productContainer');
    const dish = dishes.find(d => d.id === productId);

    if (!dish) {
        container.innerHTML = `
            <div class="text-center py-20">
                <h2 class="text-2xl font-bold mb-4">Dish not found</h2>
                <a href="marketplace.html" class="text-orange-500 underline">
                    Back to Marketplace
                </a>
            </div>
        `;
        return;
    }

    document.title = `${dish.name} | Flavours of Bharat`;

    container.innerHTML = `
        <div class="grid lg:grid-cols-2 gap-12 items-start">

            <div class="rounded-3xl overflow-hidden shadow-lg">
                <img src="${dish.img}" alt="${dish.name}" 
                     class="w-full h-[450px] object-cover hover:scale-105 transition duration-500">
            </div>

            <div class="space-y-6">

                <div>
                    <h1 class="text-4xl font-bold mb-2">${dish.name}</h1>
                    <p class="text-gray-500">From ${dish.state}</p>
                </div>

                <div class="flex items-center gap-4">
                    <span class="text-yellow-500 font-bold">★ ${dish.rating}</span>
                    <span class="px-2 py-1 text-xs rounded ${
                        dish.type === 'Veg'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-red-100 text-red-600'
                    }">
                        ${dish.type}
                    </span>
                </div>

                <p class="text-gray-600 leading-relaxed">
                    ${dish.description}
                </p>

                <div class="text-3xl font-bold text-gray-900">
                    ₹${dish.price}
                </div>

                <div class="flex items-center gap-4">
                    <button onclick="updateQty(-1)" 
                        class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">-</button>

                    <span id="qtyDisplay" class="text-lg font-bold">${selectedQty}</span>

                    <button onclick="updateQty(1)" 
                        class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">+</button>
                </div>

                <button onclick="addToCart(${dish.id})"
                    class="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition">
                    Add to Cart
                </button>

                <div class="text-sm text-gray-500">
                    Prepared by <span class="font-semibold">${dish.seller}</span>
                </div>

            </div>
        </div>
    `;
}

// ============================
// 4. QUANTITY CONTROL
// ============================
window.updateQty = (delta) => {
    selectedQty = Math.max(1, selectedQty + delta);
    document.getElementById('qtyDisplay').innerText = selectedQty;
};

// ============================
// 5. ADD TO CART (LOCAL STORAGE)
// ============================
window.addToCart = (id) => {
    const dish = dishes.find(d => d.id == id);
    if (!dish) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id == id);

    if (existing) {
        existing.qty += selectedQty;
    } else {
        cart.push({
            ...dish,
            qty: selectedQty
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Update cart count globally
    if (window.updateCartCount) {
        window.updateCartCount();
    }

    showToast(`${dish.name} added to cart`);
};

// ============================
// 6. INIT
// ============================
document.addEventListener('DOMContentLoaded', fetchDishes);