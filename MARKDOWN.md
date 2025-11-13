# Web3 Shopping Frontend (React + Tailwind + API Integration)

## Introduction  
Is project ka main goal tha ek modern e-commerce frontend banana using React aur Tailwind CSS. Isme backend API se data fetch karke product listing aur search functionality implement ki gayi hai. 

---

## Problem Statement  
Hume ek existing shopping frontend recreate karna tha jisme:  
1. UI same rahe jaise reference project ka layout tha.  
2. Data backend API se aayega (hardcoded nahi).  
3. Search functionality title, category aur description ke basis pe kaam kare.    

---

## Step-by-Step Approach  

### Step 1: Project Setup  
Sabse pehle maine Vite ke through ek naya React project setup kiya:  
```bash
npm create vite@latest web3-shopping-tailwind --template react
cd web3-shopping-tailwind
npm install
Uske baad Tailwind CSS install kiya styling ke liye:

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
Phir tailwind.config.js file me content path define kiya:

content: ["./index.html", "./src/**/*.{js,jsx}"],
Aur index.css file me Tailwind directives likhe:


@tailwind base;
@tailwind components;
@tailwind utilities;
Step 2: Folder Structure
Project ko maintainable banane ke liye structure kuch is tarah rakha gaya:

src/
  ├── components/
  │     ├── Navbar.jsx
  │     ├── Banner.jsx
  │     └── ProductCard.jsx
  ├── pages/
  │     └── Home.jsx
  ├── App.jsx
  └── main.jsx
Har component ka apna clear role tha — Navbar for search, Banner for hero section aur ProductCard for product display.

Step 3: Navbar Component
Navbar me search bar, brand name aur buttons include kiye gaye. Controlled input banaya using useState aur onSearch prop ke through query ko parent component tak bheja gaya.

const [q, setQ] = useState('');
function submit(e){
  e.preventDefault();
  onSearch(q);
  navigate('/');
}
Search bar ke liye Tailwind ke rounded inputs aur transitions use kiye gaye. Navbar top par fix kiya gaya with slight transparency using classes like sticky top-0 z-20 aur backdrop-blur-sm.

Step 4: API Integration
Data fetch karne ke liye FakeStoreAPI use ki gayi:

https://fakestoreapi.com/products
Is API se product data (title, category, image, description, price) fetch hua.


useEffect(() => {
  fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(data => setProducts(data));
}, []);
Search filter logic:

const filteredProducts = products.filter(p =>
  p.title.toLowerCase().includes(query.toLowerCase()) ||
  p.category.toLowerCase().includes(query.toLowerCase()) ||
  p.description.toLowerCase().includes(query.toLowerCase())
);
Is approach se search bar me likhte hi filtered results show hone lage.

Step 5: Product Card Design
Har product ek alag card ke form me show hua jisme hover effect aur responsive design tha. Tailwind se shadow aur scale transitions use kiye gaye.


<div className="hover:scale-105 transition-transform shadow-md rounded-xl bg-white p-4">
  <img src={product.image} className="h-48 object-contain mx-auto" />
  <h2 className="mt-2 text-sm font-semibold">{product.title}</h2>
</div>
Yeh approach UI ko clean aur modern banati hai.

Step 6: Banner Section
Homepage ke top par ek banner section banaya gaya jisme gradient background aur simple animation diya gaya.

<div className="bg-gradient-to-r from-pink-200 to-pink-400 text-white py-20 text-center animate-fadeIn">
  <h1 className="text-3xl font-bold">Discover Premium Collections</h1>
</div>
Isse overall layout me premium look aaya.

Step 7: Styling and Finishing
Final stage me layout ko polish kiya gaya:

Navbar me blur aur subtle border add kiya.

Product cards me hover scale aur shadow transitions.

Banner ke liye gradient aur smooth fade-in animation.

Tailwind utilities se responsive grid layout maintain hua.

Is step me UI ko refine karke minimal aur professional look diya gaya.

Conclusion
Is project me focus ek fully functional aur visually premium frontend banane par tha jo live API data ke saath integrated hai. React aur Tailwind CSS ke combination ne isko responsive, fast aur modern banaya. Har component (Navbar, Banner, Product Cards) clearly defined aur reusable banaye gaye.
