<<<<<<< HEAD
# 🛍️ MHS E-commerce Store

A premium, modern e-commerce platform for selling T-shirts with a stunning dark theme and glassmorphism design.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4.1-38B2AC?style=for-the-badge&logo=tailwind-css)

---

## ✨ Features

- 🎨 **Premium Dark Theme** - Luxurious black & gold color palette
- 🌟 **Glassmorphism Design** - Modern, sleek UI with frosted glass effects
- 🛒 **Shopping Cart** - Full cart functionality with localStorage persistence
- 📱 **Responsive Design** - Works perfectly on all devices
- ⚡ **Fast Performance** - Built with Next.js 16 and React 19
- 🎭 **Smooth Animations** - Framer Motion for fluid interactions
- 💾 **Client-Side Storage** - No database required, uses localStorage
- 👔 **Admin Panel** - Easy product management interface
- 🔍 **Product Categories** - Men, Women, and Unisex sections
- 📦 **Order Management** - Complete checkout and order tracking

---

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/MHS-Ecom.git
   cd MHS-Ecom
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
MHS-Ecom/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── shop/              # Shop page
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout page
│   ├── admin/             # Admin panel
│   │   └── upload/        # Product upload
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   └── ui/               # UI components (Button, etc.)
├── context/              # React Context (CartContext)
├── lib/                  # Utility functions
├── public/               # Static assets
└── tailwind.config.ts    # Tailwind configuration
```

---

## 🎨 Tech Stack

### Frontend
- **Framework:** Next.js 16.1.6 (App Router)
- **UI Library:** React 19.2.3
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3.4.1
- **Animations:** Framer Motion 12.29.2
- **Icons:** Lucide React

### State Management
- **Cart:** React Context API
- **Storage:** Browser localStorage

### UI Components
- **Radix UI:** Accessible component primitives
- **Custom Components:** Built with Tailwind variants

---

## 💡 Key Features Explained

### 1. **Admin Product Upload**
- Navigate to `/admin/upload`
- Add product name, price, image URL, category, and sizes
- Products are stored in localStorage
- Instantly visible on the home page

### 2. **Shopping Cart**
- Add products to cart
- Adjust quantities
- Remove items
- Persistent across page refreshes (localStorage)

### 3. **Checkout System**
- Customer information form
- Order summary
- Order confirmation page
- Order details stored locally

### 4. **Featured Products**
- Products can be marked as "featured"
- Featured products appear on home page
- Admin can toggle featured status

---

## 🎯 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero section + Featured products |
| Shop | `/shop` | All products grid |
| Cart | `/cart` | Shopping cart overview |
| Checkout | `/checkout` | Order placement form |
| About | `/about` | Brand story |
| Contact | `/contact` | Contact information |
| Admin Upload | `/admin/upload` | Add new products |
| Order Success | `/order-success` | Order confirmation |

---

## 🛠️ Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

### Environment Variables

**No environment variables required!** This project uses client-side localStorage instead of a database.

---

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme:
```typescript
colors: {
  primary: "#FFBF00",  // Gold
  background: "#0A0A0A", // Dark background
  // ... more colors
}
```

### Fonts
The project uses Geist font family, optimized with `next/font`.

---

## 📦 Data Storage

All data is stored in browser's **localStorage**:

- **Products:** `mhs_products` key
- **Cart:** Managed by CartContext
- **Orders:** Client-side only

**Note:** Data is browser-specific and will be lost if localStorage is cleared.

---

## 🚀 Deployment

### Deploy on Vercel (Recommended)

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Deploy with one click!

### Deploy on Netlify

1. Push code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Import repository
4. Build command: `npm run build`
5. Publish directory: `.next`

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**MHS E-commerce**

- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)

---

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting and deployment
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- Radix UI for accessible components

---

## 📞 Support

For support, email your-email@example.com or open an issue on GitHub.

---

**Made with ❤️ and ☕ by MHS Team**
=======
# T-shirt-E-coomerce-project
>>>>>>> a75db0b7e8b53eb1387588967da54d43f8fa9fed
