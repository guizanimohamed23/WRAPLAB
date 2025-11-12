# Wrap Lab

## Setup

### Backend
1. Install dependencies:
   ```sh
   cd backend
   npm install express mysql2 dotenv cors bcryptjs jsonwebtoken multer nodemailer
   ```
2. Create MySQL database and run `schema.sql`.
3. Set DB credentials in `.env`.
4. Start server:
   ```sh
   node app.js
   ```

### Frontend
1. Install dependencies:
   ```sh
   cd frontend
   npm install react-router-dom axios tailwindcss
   npx tailwindcss init
   ```
2. Add Tailwind to `src/index.css`:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
3. Start React app:
   ```sh
   npm start
   ```

---

- Backend: Node.js/Express, REST API, MySQL
- Frontend: React.js, Tailwind CSS, Axios, React Router
- Admin: JWT auth, product upload/edit/delete
- Contact: Form to backend
- Mobile responsive
