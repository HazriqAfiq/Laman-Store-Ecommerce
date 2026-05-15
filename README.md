# Laman Store 🌟

A premium, high-conversion E-commerce platform built with **Laravel 12** and **React + Vite**. Featuring a modern "Yellow/Amber" theme, sharp minimal design, and a highly responsive user experience.

## 🚀 Features

- **Premium Design**: Modern storefront inspired by high-end boutique aesthetics.
- **Dynamic Header**: Transparent-to-solid sticky navigation for maximum hero impact.
- **Optimized UI**: Minimal rounded corners (`rounded-md`) for a sharp, professional look.
- **Full Stack Integration**: React frontend powered by a robust Laravel API.
- **Advanced Cart**: Real-time cart management with slide-out drawer functionality.
- **Categorized Shopping**: Dynamic category filtering and product discovery.

## 🛠 Tech Stack

### Frontend
- **React 18** + **Vite**
- **Tailwind CSS v4** (Utility-first styling)
- **Framer Motion** (Smooth animations)
- **Zustand** (State management)
- **Lucide React** (Premium icons)

### Backend
- **Laravel 12**
- **MySQL** (Database)
- **Eloquent ORM**
- **Sanctum** (API Authentication)

## 📦 Installation

### 1. Clone the repository
```bash
git clone https://github.com/HazriqAfiq/Laman-Store-Ecommerce.git
cd laman_store
```

### 2. Setup Backend (Laravel)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

### 3. Setup Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

## 📸 Design Philosophy
The store utilizes a **Yellow-500** primary brand color paired with **Slate-900** for a high-contrast, premium feel. The layout focuses on high-density information display and immersive photography.

---
Built with ❤️ by [Hazriq Afiq](https://github.com/HazriqAfiq)
