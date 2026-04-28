# 💧 Drinko Parallax Landing Page

An immersive, premium e-commerce landing page designed to showcase high-fidelity scroll-driven animations. Built with React and Framer Motion, this project focuses on an Awwwards-style experience where a single product image seamlessly travels and transforms throughout the entire user journey.

## ✨ Technologies

- React
- Framer Motion
- Vanilla CSS (Glassmorphism & Advanced Layouts)
- Vite

## 🚀 Features

- **Continuous Scroll Animation**: A single product (bottle) smoothly scales, rotates, and translates across multiple sections.
- **Synchronized Parallax Background**: Background imagery pans dynamically in sync with the user's scroll progress.
- **Cinematic Typography Overlaps**: Precise Z-index and layout orchestration allowing the product to interact directly with giant typography.
- **Frosted Glass UI**: Modern glassmorphism techniques applied to navigation menus, product cards, and footers.
- **Responsive Fluid Layout**: Animations and coordinates that adapt beautifully across both desktop and mobile screens.

## 📍 The Process

This project was built to explore how high-impact motion design can elevate a traditional e-commerce interface. Instead of rendering static product images in each section, I wanted to create a narrative where the product itself guides the user down the page.

The main challenge was orchestrating Framer Motion's `useScroll` and `useTransform` hooks to map specific scroll breakpoints to complex visual states (opacity, scale, rotation, and exact vertical/horizontal placement). Fine-tuning the Z-index layering so the bottle could seamlessly weave in front of specific text elements, while the background pushed backwards, was crucial to achieving that premium, editorial look.

This project served as the perfect playground to turn advanced React animation concepts into a highly polished, interactive portfolio piece.

## 🎯 What I Learned

- How to harness Framer Motion's `useScroll` to build scroll-linked animation timelines.
- Mapping complex numerical arrays (`useTransform`) to coordinate seamless, physics-defying transitions.
- Mastering CSS stacking contexts (`z-index`) to mix fixed parallax elements with standard DOM flows.
- Applying modern glassmorphism (`backdrop-filter`) and elegant typography to achieve an Awwwards-level aesthetic.

## 📸 Preview

*(Feel free to drop in the screen recordings or screenshots we created here!)*
