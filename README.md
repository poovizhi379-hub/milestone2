# Forma — E-Commerce Storefront

A responsive e-commerce storefront built with React, JavaScript, HTML and CSS. Product information is fetched from the free [Fake Store API](https://fakestoreapi.com).

## Features
- Product listing fetched from the API
- Loading and error states with retry
- Product details route
- Search by product title
- Category filter and price sorting
- Shopping cart with increase, decrease and remove actions
- Live cart item badge and accurate totals
- Cart saved in localStorage
- Responsive layout and custom CSS
- React Router navigation and 404 page

## Tech stack
- React 18 with functional components and hooks
- React Router
- Context API
- JavaScript (ES6+), HTML5 and CSS3
- Vite

## Run locally
1. Install [Node.js](https://nodejs.org/).
2. Extract this ZIP and open the project folder in a terminal.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL shown in the terminal (usually http://localhost:5173).

Create a production build with `npm run build`.

## Deployment
Push the project to a public GitHub repository. Import the repository into Vercel or Netlify.
- Build command: `npm run build`
- Output directory: `dist`

## Suggested meaningful commit plan
1. Initialize Vite React project
2. Add global styles and responsive layout
3. Create navigation component
4. Add product API service
5. Build product card component
6. Build product listing page
7. Add search and category filtering
8. Add price sorting
9. Add product details route
10. Create cart context
11. Add cart quantity and remove actions
12. Persist cart using localStorage
13. Add loading, error and empty states
14. Add README and deployment configuration

## AI usage note
AI assistance was used to help scaffold the project, organize components, and explain/debug implementation. Review and understand each file before submission, and update this note to accurately describe the help you used.

## Before submission
- Add your own desktop and mobile screenshots to this README.
- Create at least 12 real commits in Git; do not fabricate commit history.
- Deploy the site and paste your live URL above.
- Test the app on mobile, tablet and desktop.
