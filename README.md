# 🎬 Movie Review App

A full-stack movie review application built with the MERN stack (MongoDB, Express, React, Node.js).

## ✨ Features

- 🔐 User authentication (Register/Login)
- 🎥 Browse and search movies
- ⭐ Rate and review movies
- 📝 Edit and delete your own reviews
- 🔍 Filter movies by genre
- 📱 Responsive design

## 🛠️ Tech Stack

**Frontend:**

- React.js (Vite)
- React Router
- Tailwind CSS
- Axios

**Backend:**

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Bcrypt.js

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- MongoDB account (MongoDB Atlas) or local MongoDB
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/movie-review-app.git
cd movie-review-app
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create `.env` file in the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📁 Project Structure

```
movie-review-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── context/      # Context API
│   │   ├── services/     # API calls
│   │   └── App.jsx
│   └── package.json
├── server/                # Express backend
│   ├── config/           # Database config
│   ├── controllers/      # Route controllers
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   └── server.js
└── README.md
```

## 🔑 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Movies

- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get single movie
- `POST /api/movies` - Create movie
- `PUT /api/movies/:id` - Update movie
- `DELETE /api/movies/:id` - Delete movie

### Reviews

- `GET /api/movies/:movieId/reviews` - Get movie reviews
- `POST /api/movies/:movieId/reviews` - Create review (Protected)
- `PUT /api/reviews/:id` - Update review (Protected)
- `DELETE /api/reviews/:id` - Delete review (Protected)

## 🎯 Usage

1. Register a new account or login
2. Browse through available movies
3. Click on a movie to see details
4. Write a review and rate the movie (1-5 stars)
5. Edit or delete your reviews anytime

## 📸 Screenshots

(Add screenshots of your app here)

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Tony - [Your GitHub Profile](https://github.com/YOUR_USERNAME)

## 🙏 Acknowledgments

- Movie data inspired by TMDB
- Built as a learning project for full-stack development

---

⭐ If you found this project helpful, please give it a star!
