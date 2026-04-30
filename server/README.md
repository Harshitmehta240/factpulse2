# FactPulse Backend API

## 📁 Folder Structure
```
factpulse-backend/
├── server.js                  ← Entry point
├── .env                       ← Environment variables
├── package.json
├── config/
├── controllers/
│   ├── authController.js      ← Register, Login, Profile
│   ├── newsController.js      ← CRUD for articles
│   ├── commentController.js   ← Comments
│   └── adminController.js     ← Admin dashboard
├── middleware/
│   ├── auth.js                ← JWT protect + role authorize
│   └── upload.js              ← Multer file uploads
├── models/
│   ├── User.js
│   ├── News.js
│   ├── Comment.js
│   └── Category.js
├── routes/
│   ├── authRoutes.js
│   ├── newsRoutes.js
│   ├── commentRoutes.js
│   ├── categoryRoutes.js
│   ├── adminRoutes.js
│   └── uploadRoutes.js
└── public/uploads/            ← Static image files
```

## 🚀 Setup & Run

### 1. Install dependencies
```bash
cd factpulse-backend
npm install
```

### 2. Configure .env
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/factpulse
JWT_SECRET=factpulse_super_secret_key_2024
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Start server
```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

## 📮 API Endpoints

| Method | Route                          | Access       | Description              |
|--------|-------------------------------|--------------|--------------------------|
| POST   | /api/auth/register            | Public       | Register new user        |
| POST   | /api/auth/login               | Public       | Login + get token        |
| GET    | /api/auth/me                  | Private      | Get profile              |
| PUT    | /api/auth/update              | Private      | Update profile           |
| PUT    | /api/auth/change-password     | Private      | Change password          |
| PUT    | /api/auth/save/:newsId        | Private      | Save/unsave article      |
| GET    | /api/news                     | Public       | Get all news             |
| GET    | /api/news/featured            | Public       | Get featured news        |
| GET    | /api/news/:id                 | Public       | Get single article       |
| POST   | /api/news                     | Admin/Editor | Create article           |
| PUT    | /api/news/:id                 | Admin/Editor | Update article           |
| DELETE | /api/news/:id                 | Admin        | Delete article           |
| PUT    | /api/news/:id/like            | Private      | Like/unlike article      |
| GET    | /api/comments/:newsId         | Public       | Get comments             |
| POST   | /api/comments/:newsId         | Private      | Add comment              |
| DELETE | /api/comments/:id             | Private      | Delete comment           |
| GET    | /api/categories               | Public       | Get all categories       |
| POST   | /api/categories               | Admin        | Create category          |
| GET    | /api/admin/stats              | Admin        | Dashboard stats          |
| GET    | /api/admin/users              | Admin        | All users                |
| PUT    | /api/admin/users/:id/role     | Admin        | Change user role         |
| DELETE | /api/admin/users/:id          | Admin        | Delete user              |
| POST   | /api/upload                   | Admin/Editor | Upload image             |

## 📮 Postman Setup
1. Open Postman → Import → select `FactPulse.postman_collection.json`
2. Register a user first → Login → token auto-saves to `{{TOKEN}}`
3. To make admin: manually update role in MongoDB Compass or use the update role endpoint
