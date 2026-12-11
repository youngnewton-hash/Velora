export type ProductCategory = "Shirts" | "Shoes" | "Accessories"

export type Product = {
    id: number
    photo: string
    name: string
    category: ProductCategory
    price: number
    description: string
}

const Products: Product[] = [
    { id: 1, photo: "photos/PlainTee-2.webp", name: "V-neck Black Tee", category: "Shirts", price: 20000, description: "A simple plain t-shirt." },
    { id: 2, photo: "photos/plainTee-1.webp", name: "Black Tee", category: "Shirts", price: 22000, description: "A stylish striped t-shirt." },
    { id: 3, photo: "photos/shirt 2.jpeg", name: "Grey Tee", category: "Shirts", price: 25000, description: "A t-shirt with a cool graphic design." },
    { id: 4, photo: "photos/shirt 3.jpeg", name: "White plain Tee", category: "Shirts", price: 18000, description: "A comfortable v-neck t-shirt." },
    { id: 5, photo: "photos/shirt1.jpeg", name: "Thick White plain Tee", category: "Shirts", price: 24000, description: "A long sleeve t-shirt for cooler days." },
    { id: 6, photo: "photos/photo-1556821840-3a63f95609a7.jpeg", name: "Grey Hoodie", category: "Shirts", price: 30000, description: "A hoodie-style t-shirt for a casual look." },
    { id: 7, photo: "photos/photo-1620799140188-3b2a02fd9a77.jpeg", name: "White Hoodie", category: "Shirts", price: 32000, description: "A classic polo shirt for a smart-casual look." },
    { id: 8, photo: "photos/photo-1685354218016-3899c9ef79ad.jpeg", name: "Premium Veloria Hoodie", category: "Shirts", price: 15000, description: "A sleeveless tank top for hot weather." },
    { id: 9, photo: "photos/photo-1759572095384-1a7e646d0d4f.jpeg", name: "Henley Shirt", category: "Shirts", price: 26000, description: "A henley shirt with a buttoned placket." },
    { id: 10, photo: "photos/photo-1761792579442-bd9eb607c62f.jpeg", name: "Raglan Tee", category: "Shirts", price: 23000, description: "A raglan t-shirt with contrasting sleeves." },
    { id: 11, photo: "photos/premium_photo-1673356302067-aac3b545a362.jpeg", name: "Tie-Dye Tee", category: "Shirts", price: 27000, description: "A colorful tie-dye t-shirt for a fun look." },
    { id: 12, photo: "photos/premium_photo-1673827311290-d435f481152e.jpeg", name: "Premium Hoodie", category: "Shirts", price: 21000, description: "A cropped t-shirt for a trendy style." },
    { id: 13, photo: "photos/home-Shoe.jpeg", name: "Everyday Sneaker", category: "Shoes", price: 35000, description: "A comfortable sneaker for everyday wear." },
    { id: 14, photo: "photos/photo-1525966222134-fcfa99b8ae77.jpeg", name: "Canvas Low Top", category: "Shoes", price: 28000, description: "A lightweight canvas shoe with a timeless shape." },
    { id: 15, photo: "photos/photo-1543508282-6319a3e2621f.jpeg", name: "Court Classic", category: "Shoes", price: 39000, description: "A clean court-inspired sneaker made to go anywhere." },
    { id: 16, photo: "photos/photo-1595950653106-6c9ebd614d3a.jpeg", name: "Weekend Runner", category: "Shoes", price: 42000, description: "A cushioned runner for all-day comfort." },
    { id: 17, photo: "photos/photo-1600185365483-26d7a4cc7519.jpeg", name: "Retro Trainer", category: "Shoes", price: 37000, description: "A retro-inspired trainer with a modern fit." },
    { id: 18, photo: "photos/photo-1606107557195-0e29a4b5b4aa.jpeg", name: "Everyday Runner", category: "Shoes", price: 45000, description: "A versatile running shoe for busy days." },
    { id: 19, photo: "photos/Home-watch.jpeg", name: "Modern Watch", category: "Accessories", price: 35000, description: "A timeless finishing touch for every occasion." },
    { id: 20, photo: "photos/photo-1523170335258-f5ed11844a49.jpeg", name: "Classic Watch", category: "Accessories", price: 40000, description: "A refined everyday watch with a clean profile." },
    { id: 21, photo: "photos/photo-1524805444758-089113d48a6d.jpeg", name: "Minimal Watch", category: "Accessories", price: 32000, description: "Understated design that pairs with everything." },
    { id: 22, photo: "photos/photo-1542496658-e33a6d0d50f6.jpeg", name: "Heritage Watch", category: "Accessories", price: 48000, description: "A distinctive timepiece with a classic feel." },
    { id: 23, photo: "photos/photo-1579586337278-3befd40fd17a.jpeg", name: "Everyday Timepiece", category: "Accessories", price: 38000, description: "A considered essential, designed to last." },
    { id: 24, photo: "photos/photo-1622434641406-a158123450f9.jpeg", name: "Statement Watch", category: "Accessories", price: 49000, description: "A bold finishing touch for your everyday look." },
]

export default Products