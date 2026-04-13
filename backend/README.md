# FarmChainX Backend

This backend provides a simple Express API for FarmChainX.

## Setup

1. Open the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the example env file:
   ```bash
   cp .env.example .env
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

## Endpoints

- `GET /` - health check
- `POST /api/auth/login` - login
- `POST /api/auth/register` - register
- `GET /api/products` - list products
- `GET /api/orders` - list orders
- `GET /api/traceability/:id` - trace an item
- `POST /api/scan` - scan a product code
- `POST /api/feedback` - submit feedback

## Notes

This backend uses simple in-memory storage for demo purposes. For production, replace it with a real database.
