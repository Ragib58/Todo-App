# Todo App - Full Stack Setup Guide

এই প্রজেক্টটি একটি সম্পূর্ণ stack todo অ্যাপ্লিকেশন যা **Next.js** (Frontend + Backend) এবং **MongoDB** ডাটাবেস দিয়ে তৈরি।

## 📁 File Structure এবং Changes

### নতুন ফাইল যা তৈরি করা হয়েছে:

#### 1. **Database Configuration**
- `lib/mongodb.ts` - MongoDB সংযোগ এবং connection pooling

#### 2. **Database Model**
- `models/Todo.ts` - Mongoose Todo schema with validation

#### 3. **Type Definitions**
- `lib/types.ts` - TypeScript interfaces for Todo

#### 4. **API Routes** (Backend)
- `app/api/todos/route.ts` - GET (সব todos), POST (নতুন todo যোগ করা)
- `app/api/todos/[id]/route.ts` - GET, PUT (update), DELETE একটি specific todo এর জন্য

#### 5. **Updated Files**
- `app/page.tsx` - সম্পূর্ণ todo app UI (frontend)
- `app/layout.tsx` - metadata update করা হয়েছে
- `package.json` - mongoose dependency যোগ করা হয়েছে
- `.env.local.example` - environment variables setup guide

## 🚀 কিভাবে Setup করতে হবে

### Step 1: MongoDB Setup করুন

1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) এ যান
2. একটি ফ্রি account তৈরি করুন
3. একটি নতুন cluster তৈরি করুন
4. "Databases" → "Connect" ক্লিক করুন
5. "Connect your application" বাছুন
6. Connection string copy করুন

**Example Connection String:**
```
mongodb+srv://username:password@cluster.mongodb.net/todo-app?retryWrites=true&w=majority
```

### Step 2: Environment Variables Setup করুন

প্রজেক্ট root এ একটি `.env.local` ফাইল তৈরি করুন:

```bash
MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/todo-app?retryWrites=true&w=majority
```

> **⚠️ গুরুত্বপূর্ণ:** `<password>` কে আপনার actual password দিয়ে replace করুন

### Step 3: Dependencies Install করুন

```bash
npm install
```

এটি automatically `mongoose` সহ সব dependencies install করবে।

### Step 4: Development Server চালু করুন

```bash
npm run dev
```

আপনার এপ্লিকেশন চলবে: [http://localhost:3000](http://localhost:3000)

## 📦 Features

✅ **Create** - নতুন todo যোগ করুন title এবং description সহ  
✅ **Read** - সব todos দেখুন  
✅ **Update** - todo complete/incomplete করুন  
✅ **Delete** - todo delete করুন  
✅ **Statistics** - total tasks এবং completed tasks দেখুন  
✅ **Responsive UI** - Tailwind CSS দিয়ে beautiful design  

## 🔌 API Endpoints

### GET `/api/todos`
সব todos fetch করুন।

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "My Task",
      "description": "Task description",
      "completed": false,
      "createdAt": "2024-01-01T10:00:00Z",
      "updatedAt": "2024-01-01T10:00:00Z"
    }
  ]
}
```

### POST `/api/todos`
নতুন todo তৈরি করুন।

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Optional description"
}
```

### PUT `/api/todos/[id]`
একটি todo update করুন।

**Request Body:**
```json
{
  "completed": true,
  "title": "Updated Title",
  "description": "Updated description"
}
```

### DELETE `/api/todos/[id]`
একটি todo delete করুন।

## 📚 Technology Stack

- **Frontend:** React 19 + Next.js 16
- **Backend:** Next.js API Routes
- **Database:** MongoDB
- **ORM:** Mongoose
- **Styling:** Tailwind CSS
- **Language:** TypeScript

## 🛠️ Troubleshooting

### "Cannot connect to MongoDB"
- `.env.local` এ সঠিক `MONGODB_URI` আছে কিনা check করুন
- MongoDB Atlas এ cluster চলছে কিনা দেখুন
- IP whitelist আপনার IP address থাকে কিনা verify করুন

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

হ্যাপি কোডিং! 🎉
