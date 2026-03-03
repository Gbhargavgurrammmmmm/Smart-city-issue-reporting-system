# Smart City Complaint Management Web Application

## Step 1 Deliverables
- ✅ Project folder structure
- ✅ MySQL database schema
- ✅ Node.js + Express server setup

## Run locally
1. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create database tables:
   ```bash
   mysql -u <user> -p < config/schema.sql
   ```
4. Start development server:
   ```bash
   npm run dev
   ```

## API starter endpoint
- `GET /api/health`
