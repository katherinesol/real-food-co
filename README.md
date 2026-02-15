# Real Food Co.

## Description

Admin portal for a healthy food e-commerce site. Browse, search, filter, add, and edit products.

## Setup Instructions

1. Clone and install
```
git clone <repo-url>
cd real-food-co
npm install
```

2. Run backend (Terminal 1)
```
npm run server
```

3. Run frontend (Terminal 2)
```
npm run dev
```

4. Open `http://localhost:5173`

## Problems / Caveats

- Requires two terminals running
- Needs internet for product images
- Price edits reset if db.json is replaced

## API Endpoints

| Method | URL | Purpose |
|--------|-----|---------|
| GET | `/products` | Fetch all products |
| GET | `/store_info` | Fetch store details |
| POST | `/products` | Add new product |
| PATCH | `/products/:id` | Update product price |

Base URL: `http://localhost:3001`