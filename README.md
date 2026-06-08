# Fridge Raider

## What it does

Fridge Raider is a simple application that helps you find recipe suggestion easily. The goal is simple: reduce food waste and learn new recipes.

## How recommendations work

The recipe builder asks for:

1. A cuisine
2. A filter type and value

The filter can be based on either:

- ingredient
- category

The app intersects those result sets, chooses one matching meal, then fetches the full recipe details for the final result.

## Getting started

### Prerequisites

- Node.js 20 or newer recommended
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal, usually `http://localhost:5173`.

## Data sources and persistence

### External API

Recipe metadata and meal details come from TheMealDB:

- Base URL: `https://www.themealdb.com/api/json/v1/1`

### Local storage

The app stores user feedback locally in the browser using these keys:

- `recipe-history-v1`
- `recipe-rating-stats-v1`

No server-side database or authentication is used.

## Current behavior

- A successful search returns a single recommended meal card.
- If recipe details fail to load or the API is unavailable, the builder shows an error message.
- Rating a recipe stores the decision in history and updates aggregate likes/dislikes.

Note: the TheMealDB data is not well sanitised and requires a good amount of manipulation in order to make it work properly within the app.
Considering this is a prototype, I prioritised functionality over consistency, therefore many results may not return any recipe. Some good combinations I used for prototyping are:

- Chinese / Chicken
- Mexican / Avocado
- Russian / Potatoes

## License

This project is licensed under the MIT License.
