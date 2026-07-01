It is a "Modern Heritage" platform that connects master home chefs and local sellers with food enthusiasts who crave the true "soul" of different Indian states. Instead of generic restaurant food, it focuses on heritage recipes—like Grandma Zubeida's Biryani or Ramashankar Ji's Litti Chokha—that carry a sense of place and history.


Project Directory Structure
Root Directory

index.html: The main landing page featuring the hero section, stats, and regional highlights.

data/

dishes.json: The centralized catalog of all regional dishes (the file you have currently open).

css/

style.css: Core branding, global resets, and shared UI components like buttons and cards.

marketplace.css: Specific styles for the marketplace sidebar, filters, and range sliders.

product.css: Styles for the product details page, including heritage badges and galleries.

js/

main.js: Core engine for Firebase initialization, global authentication, and notification utilities.

marketplace.js: Handles data fetching from JSON, regional filtering, and rendering the marketplace grid.

product.js: Manages the specific logic for the product detail view and quantity controls.

pages/

marketplace.html: The main browsing interface for all dishes.

product-details.html: The deep-dive view for individual heritage stories.

login.html & register.html: User authentication and role selection (Foodie vs. Master Chef).

cart.html: Real-time cloud-synced shopping cart.

checkout.html: Secure payment and shipping flow.