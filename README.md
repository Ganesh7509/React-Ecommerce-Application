🛒 React E-Mart — Complete E-Commerce Web Application
_A modern and responsive React-based online store built with Context API and protected routing._
🌐 Live Demo → https://react-ecommerce-application-lime.vercel.app/
📖 Overview

E-Mart is a fully functional React-based E-Commerce web application where users can explore products across multiple categories, view details of each product, add items to their cart, and proceed to checkout.
It features user authentication, protected routes, and dynamic routing, built with React + Vite for fast performance.

This project was designed to give a complete hands-on experience of how a modern e-commerce platform works — from product browsing to order placement.



🧱 Project Structure
src/
 ├── stores/
 │   ├── components/        → Navbar, Product sections, etc.
 │   ├── context/           → Authcontext.js & Cartcontext.js
 │   ├── data/              → Product data files (mobiles, ac, books, etc.)
 │   └── pages/             → Page components like LandingPage, MobilePage...
 │
 ├── singles/               → Individual product detail pages (e.g. AcSingle.jsx)
 │
 ├── Checkout.jsx           → Checkout summary page
 ├── LoginPage.jsx          → User login page
 ├── UserCart.jsx           → Shopping cart page
 ├── PrivateRoute.jsx       → Protects checkout route (only for logged-in users)
 ├── App.jsx                → Application routing setup
 ├── index.css              → Global styling
 └── main.jsx               → Entry file


⚙️ **Tech Stack**
- **Frontend:** React.js (Vite), HTML5, CSS3  
- **Routing:** React Router DOM  
- **State Management:** Context API  
- **Authentication:** Custom Auth Context (Login/Logout)  
- **Deployment:** Vercel  





💡 Features
🏠 Landing Page

Displays all product categories (Mobiles, Books, TVs, ACs, etc.)

Each category shows the first 5 featured products with images.

Navbar provides navigation to all category pages.

🧭 Navigation Bar

Responsive design with category links using NavLink.

Displays total items in the cart dynamically.

Login/Logout button changes based on user authentication status.

Clicking E-Mart title brings users back to the home page.

📱 Product Pages

Each product category (like AcPage, BooksPage, TvPage, etc.) displays products fetched from respective data files.

Includes filter by company/brand using checkboxes.

Each product image is clickable and leads to its single product detail page using dynamic routing (e.g. /ac/:id).

🧾 Single Product Page

Shows full product details (company, model, price, description, and image).

Includes “Add to Cart” button that adds the product to the cart via Cartcontext.

🛒 Cart Page

Displays all added products with image, price, and model.

Allows removing individual products or clearing the entire cart.

Shows total price of items dynamically.

Includes a “Proceed to Checkout” button.

🔐 Login System

Simple authentication using Authcontext.

Users must log in before accessing the Checkout page.

After login, user automatically navigates to checkout.

Login button changes to Logout when logged in.

💰 Checkout Page

Shows order summary with all items and total price.

Allows user to clear the cart or place an order (with confirmation alert).

Protected using PrivateRoute → redirects to login if user is not authenticated.

🧠 Context Management
1️⃣ Authcontext.js

Manages user authentication status.

login(username) → logs in user

logout() → logs out user

user → stores current logged-in username

2️⃣ Cartcontext.js

Handles all cart operations.

addtocart(item) → add products

removefromcart(item) → remove product

clearcart() → empty cart

totalPrice → calculates total dynamically

🧩 Routing Structure
Route	Component	Description
/	LandingPage	Home page with Navbar & featured products
/mobiles, /books, /ac, ...	Category pages	Filterable product lists
/mobiles/:id, /ac/:id, ...	Single product pages	Detailed product view
/cart	UserCart	Shows items added to cart
/login	LoginPage	User authentication form
/checkout	PrivateRoute → Checkout	Protected route; requires login
🎨 Styling

Global font: Roboto (Google Fonts)

Colors: light theme with white and aliceblue backgrounds

Navbar and product grids styled using CSS Flexbox

Buttons have modern hover and rounded corner styles

🚀 Installation and Setup
1️⃣ Clone the repository
git clone https://github.com/<your-username>/react-ecommerce-application.git

2️⃣ Move into the project directory
cd react-ecommerce-application

3️⃣ Install dependencies
npm install

4️⃣ Run the project locally
npm run dev


Then open the local development server URL (usually http://localhost:5173).

🏁 Deployment

Deployed using Vercel


👨‍💻 Author

Ganesh Kunde
🎓 B.Tech 
🔗 LinkedIn:https://www.linkedin.com/in/ganesh-kunde-73b534229

🔗 GitHub:https://github.com/Ganesh7509

🏆 Key Highlights

✅ Built from scratch using React + Vite
✅ Modular folder structure with reusable components
✅ Fully functional cart and checkout flow
✅ Protected routes with simple authentication
✅ Deployed live on Vercel


🖼️ **Screenshots**

**🏠 Landing Page**
![Landing Page](https://github.com/Ganesh7509/React-Ecommerce-Application/blob/main/src/screenshots/home.png)

**🛍️ Product Page**
![Product Page](https://github.com/Ganesh7509/React-Ecommerce-Application/blob/main/src/screenshots/product.png)


**🛒 Cart Page**
![Cart Page](https://github.com/Ganesh7509/React-Ecommerce-Application/blob/main/src/screenshots/cart.png)

**💰 Checkout Page**
![Checkout Page](https://github.com/Ganesh7509/React-Ecommerce-Application/blob/main/src/screenshots/checkout.png)
