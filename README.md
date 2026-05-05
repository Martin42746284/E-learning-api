API REST pour une plateforme e-learning — gestion des étudiants, formateurs, cours et inscriptions.

**Stack :** Node.js · Express · PostgreSQL · JWT · OpenAI

---

## ⚙️ Installation

### 1. Cloner et installer
```bash
git clone <repo-url>
cd elearning-api
npm install
```

### 2. Configurer l'environnement
```bash
cp .env.example .env
```

Remplir le `.env` :
```env
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/elearning_db
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
OPENAI_API_KEY=your_openai_api_key_here
WEBHOOK_SECRET=secret_examen_2026
```

### 3. Créer la base de données
```bash
psql -h localhost -U postgres -c "CREATE DATABASE elearning_db;"

psql -h localhost -U postgres -d elearningdb -f database/schema.sql

# Exécuter les données de test (optionnel)
psql -h localhost -U postgres -d elearningdb -f database/seeds.sql
```

### 4. Lancer le serveur
```bash
npm run dev      # développement (nodemon)
npm start        # production
```

Serveur disponible sur `http://localhost:3000`

---

## 🔐 Authentification

L'API utilise **JWT (Bearer Token)**. Les routes protégées nécessitent le header :
Authorization: Bearer <token>

### Obtenir un token
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "admin@email.com",
  "password": "password"
}
```

---

## 📡 Endpoints

> **Format de réponse uniforme :** `{ success, data, message }`

### 🔑 Auth

| Méthode | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/auth/login` | Non | Connexion — retourne un token JWT |

---

### 👨‍🎓 Students

| Méthode | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/students` | Oui | Liste des étudiants (pagination + filtre nom) |
| POST | `/api/v1/students` | Oui | Créer un étudiant |
| GET | `/api/v1/students/:id` | Oui | Détail étudiant + ses enrollments |
| PUT | `/api/v1/students/:id` | Oui | Modifier un étudiant |
| DELETE | `/api/v1/students/:id` | Oui | Supprimer (204 si succès) |

**Query params GET /students?page=1&limit=10&name=Alice**

---

### 🎓 Instructors

| Méthode | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/instructors` | Non | Liste des formateurs |
| POST | `/api/v1/instructors` | Oui | Créer un formateur |

---

### 📖 Courses

| Méthode | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/courses` | Non | Liste des cours (filtre + tri par price) |
| POST | `/api/v1/courses` | Oui | Créer un cours |
| GET | `/api/v1/courses/:id` | Non | Détail cours + instructor + nb enrollments |
| PUT | `/api/v1/courses/:id` | Oui | Modifier un cours |
| DELETE | `/api/v1/courses/:id` | Oui | Supprimer un cours |
| POST | `/api/v1/courses/:id/generate-description` | Oui | Générer une description via OpenAI |
| GET | `/api/v1/courses/:id/description` | Non | Récupérer la description générée |

**Query params GET /courses?instructor_id=1&sort=price**

---

### 📝 Enrollments

| Méthode | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/v1/enrollments` | Oui | Liste (filtre status, payment_status) |
| POST | `/api/v1/enrollments` | Oui | Inscrire un étudiant à un cours |
| PATCH | `/api/v1/enrollments/:id/complete` | Oui | Passer le statut à `completed` |

**Query params GET /enrollments?status=active&payment_status=paid**

---

### 🔔 Webhook

| Méthode | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/v1/webhooks/payment` | Signature HMAC | Confirmation de paiement |

**Header requisX-Webhook-Sign**

**Payload :**
```json
{
  "event": "payment.succeeded",
  "data": {
    "enrollment_id": 3,
    "amount": 5000,
    "currency": "eur",
    "paid_at": "2026-04-23T10:00:00Z"
  }
}
```

---

## 🗄️ Structure du projet
elearning-api/
├── database/
│   ├── schema.sql
│   └── seeds.sql
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── instructorController.js
│   │   ├── courseController.js
│   │   └── enrollmentController.js
│   ├── middlewares/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── userModel.js
│   │   ├── studentModel.js
│   │   ├── instructorModel.js
│   │   ├── courseModel.js
│   │   └── enrollmentModel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── instructorRoutes.js
│   │   ├── courseRoutes.js
│   │   └── enrollmentRoutes.js
│   ├── app.js
│   └── server.js
├── .env
├── .env.example
├── package.json
└── README.md

---

## 🗃️ Modèle de données

| Table | Champs |
|-------|--------|
| `users` | id, name, email, password, created_at |
| `students` | id, name, email, phone, enrolled_at, created_at |
| `instructors` | id, name, email, specialty, created_at |
| `courses` | id, title, description, price, duration_hours, instructor_id, created_at |
| `enrollments` | id, student_id, course_id, status, payment_status, created_at |

**Valeurs status :** `pending` · `active` · `completed`
**Valeurs payment_status :** `unpaid` · `paid`

---

## 🤖 Intégration OpenAI

Le endpoint `POST /api/v1/courses/:id/generate-description` génère automatiquement une description marketing en utilisant le titre, la durée et la spécialité du formateur.

- Si une description existe déjà → retournée sans appel API (économie de tokens)
- Si OpenAI est indisponible → réponse `503`
- Clé API dans `.env` uniquement — jamais dans le code

---

## 🧪 Test rapide

```bash
# 1. Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@email.com","password":"password"}'

# 2. Liste des cours (public)
curl http://localhost:3000/api/v1/courses

# 3. Liste des étudiants (auth requis)
curl http://localhost:3000/api/v1/students \
  -H "Authorization: Bearer <token>"
```
