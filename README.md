# 🎮 Real-Time Multiplayer Quiz Platform

A **cloud-based real-time multiplayer quiz application** with synchronized gameplay, adaptive scoring, gamified UI, and analytics.

---

## 🚀 Features

* 🎮 **Multiplayer Lobby System**

  * Create / Join rooms with unique codes
  * Live player list with avatars

* ⏱️ **Real-Time Synchronized Quiz**

  * Timer-based questions
  * Auto question switching

* ⚡ **Dynamic Scoring System**

  * Correct answer → points
  * Faster response → bonus points

* 🎯 **Gamification**

  * Kahoot-style UI (grid layout)
  * Instant correct/wrong feedback
  * Sound effects 🔊

* 🏆 **Leaderboard & Podium**

  * Real-time ranking
  * Top 3 winners display

* 📊 **Analytics (Basic)**

  * Performance tracking
  * Accuracy insights

* 🎉 **Extras**

  * Confetti animation
  * Fully responsive (mobile + desktop)

---

## 🧠 Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript (ES6)
* **Backend (Realtime):** Firebase Firestore
* **Cloud:** Google Firebase
* **Visualization:** Chart.js
* **Version Control:** Git & GitHub

---

## 📁 Project Structure

```
quiz-app/
│── index.html
│── style.css
│── script.js
│── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```
git clone https://github.com/your-username/quiz-app.git
cd quiz-app
```

---

### 2️⃣ Setup Firebase

Go to **Firebase Console**:

* Create project
* Enable Firestore Database

---

### 3️⃣ Replace Config in `script.js`

```
firebase.initializeApp({
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT"
});
```

---

### 4️⃣ Run Project

Just open:

```
index.html
```

OR use Live Server in VS Code.

---

## 🎮 How to Use

1. Enter your name
2. Create or join a room
3. Host starts the game
4. Answer questions quickly
5. Check leaderboard & podium 🏆

---

## 📸 Screens

* 🎮 Lobby Screen
* 🧠 Quiz Interface
* 🏆 Result Podium

---

## 🔒 Limitations

* Basic anti-cheat (frontend-controlled)
* Limited scalability (Firebase free tier)
* AI generation requires API key

---

## 🚀 Future Improvements

* 🔐 Secure backend scoring (Node.js)
* 🧠 AI-generated quizzes (backend protected)
* 📊 Advanced analytics dashboard
* 📱 Mobile app version
* 🌍 Deployment with custom domain

---

## 🤝 Contributing

Pull requests are welcome!
For major changes, open an issue first.

---

## 📄 License

This project is for **educational purposes**.

---

## 👨‍💻 Author

Developed as part of a **real-time systems & web engineering project**.

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
