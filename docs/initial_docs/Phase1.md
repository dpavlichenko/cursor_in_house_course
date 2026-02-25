# Phase 1

## Objectives

1. Set up a React project with TypeScript, Vite, and Tailwind CSS using AI
2. Build functional components with proper prop typing
3. Create reusable UI components with AI-generated code
4. Implement responsive design pattern

## Step 1: Project Setup

### Prompt to use

```
Create a new React project with TypeScript, Vite, and Tailwind CSS configured. 
Set up the basic folder structure for components.
```

### What CursorAI will generate

- package.json with necessary dependencies
- vite.config.ts configuration
- tailwind.config.js with proper settings
- Basic folder structure: src/components/, src/assets/, etc.
- TypeScript configuration files
- Initial component examples

### Expected output

- Fully configured React + TypeScript + Vite + Tailwind CSS project
- Development server ready to run with `npm run dev`

## Step 2: Building User Profile Component

### Prompt to use

```
Create a comprehensive user profile component for a social media application. 
Include user avatar, name, bio, stats (followers, following, posts), and action 
buttons (follow, message, edit profile). Use TypeScript for props and Tailwind CSS for styling. Make it responsive and accessible.
```

### What CursorAI will generate

- TypeScript Interface (src/types/user.ts)
- User Profile Component (src/components/UserProfile.tsx)
- Stat Item Component (src/components/StatItem.tsx)
- Avatar Component (src/components/Avatar.tsx)

### Key features to review

- TypeScript interfaces for props
- Tailwind CSS classes for responsive design
- Accessibility attributes (aria-labels, roles)
- Interactive elements with hover effects
- Responsive breakpoints (mobile, tablet, desktop)

## Step 3: Creating Demo Page

### Prompt to use

```
Create a demo page that showcases the UserProfile component with sample data. 
Include a few different user profiles to demonstrate the component.
```

### Commands to run

```bash
npm run dev
```

### What to observe

- Multiple user profiles displayed
- Responsive behavior when resizing browser
- Interactive button states
- Clean, professional styling

## Step 4: Build a Product Card Component

### Objective

Create a reusable product card component for an e-commerce application.

### Instructions

1. Use CursorAI to generate a product card component
2. Include: product image, title, price, rating, and "Add to Cart" button
3. Make it responsive and include hover effects
4. Use TypeScript for all props

### Suggested Prompt

```
Create a ProductCard component for an e-commerce application. Include product 
image, title, description, price, star rating, and an "Add to Cart" button. 
Use TypeScript for props and Tailwind CSS for styling. Make it responsive 
with smooth hover effects and animations. Include accessibility features.
```

### Expected Components

- ProductCard.tsx — Main card component
- RatingStars.tsx — Star rating display
- TypeScript interfaces for props
- Demo page with multiple products

### Acceptance Criteria

- Component displays all product information
- Responsive design (mobile, tablet, desktop)
- Hover effects on card and button
- Proper TypeScript typing
- Accessibility attributes present

## Step 5: Create a Navigation Bar Component

### Objective

Build a responsive navigation bar with dropdown menus.

### Suggested Prompt

```
Create a responsive navigation bar component with logo, menu items, search bar, 
and user profile dropdown. Include mobile hamburger menu. Use TypeScript and 
Tailwind CSS. Make it sticky on scroll with smooth animations.
```

### Components to create

- Navbar.tsx
- MobileMenu.tsx
- UserDropdown.tsx
- Navigation types interface

### Additional tasks

- Add search functionality placeholder
- Implement smooth scroll behavior
- Add active link highlighting
