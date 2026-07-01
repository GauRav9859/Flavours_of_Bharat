/**
 * FLAVOURS OF BHARAT - CORE ENGINE (SUPABASE VERSION)
 */

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// ⚠️ REPLACE THESE WITH YOUR NEW SUPABASE PROJECT CREDENTIALS
const supabaseUrl = 'https://dnckktlarstbgvjznbhz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRuY2trdGxhcnN0Ymd2anpuYmh6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwNTY4NzAsImV4cCI6MjA5MTYzMjg3MH0.t02E6fpGzgNRzNOw0my1iorQ-Pqg9SunRIcz3rBUg-8';

const supabase = createClient(supabaseUrl, supabaseKey);
console.log("Supabase Backend Connected ✅");

export { supabase };

// ============================
// TOAST SYSTEM
// ============================
export function showToast(message, type = "success") {
    const container = document.getElementById("notification-container");
    if (!container) {
        alert(message);
        return;
    }

    const toast = document.createElement("div");
    const bg = type === "success" ? "bg-green-600" : "bg-red-600";

    toast.className = `fixed top-24 right-6 ${bg} text-white px-6 py-3 rounded-full shadow-xl z-[999] font-bold transition-all duration-300`;
    toast.innerText = message;
    container.appendChild(toast);

    setTimeout(() => { toast.remove(); }, 2500);
}
window.showToast = showToast;

// ============================
// CART COUNT SYNC
// ============================
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const total = cart.reduce((sum, item) => sum + item.qty, 0);

    document.querySelectorAll('#cartCount').forEach(el => {
        el.innerText = total;
    });
}
window.addEventListener('DOMContentLoaded', updateCartCount);
window.updateCartCount = updateCartCount;

// ============================
// DYNAMIC LOGIN/LOGOUT BUTTON
// ============================
async function checkAuthState() {
    const loginBtn = document.getElementById('nav-login-btn');
    if (!loginBtn) return; // Skip if the button isn't on this page

    const { data: { user } } = await supabase.auth.getUser();
    
    if (user) {
        // Change text and behavior for logged-in users
        loginBtn.innerText = "Logout";
        loginBtn.href = "#"; // Remove the login.html link
        
        loginBtn.onclick = async (e) => {
            e.preventDefault();
            await supabase.auth.signOut();
            showToast("Logged out successfully");
            
            // Reload the page after 1 second so the button resets
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        };
    }
}

// Run this check immediately when the DOM loads
window.addEventListener('DOMContentLoaded', checkAuthState);