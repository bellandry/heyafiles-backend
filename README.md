# 📚 NestJS Backend HeyaFile API

A robust backend API built with **NestJS**, designed to manage files with file uploads and real-time updates.

---

## 🚀 Features

- **Complete CRUD**: Create, Read, Delete files
- **MongoDB & Mongoose**: file metadata persistence
- **File Uploads**: Integration with **UploadThing** for cloud storage
- **Real-time updates**: Uses **Socket.IO** to notify clients instantly
- **Public API**: Open access (no authentication required)

---

## 🛠️ Tech Stack

- **Framework**: NestJS
- **Database**: MongoDB (via Mongoose)
- **Storage**: UploadThing
- **WebSockets**: Socket.IO

---

## ⚙️ Installation

### **Prerequisites**

- Node.js **v18+** (recommended)
- MongoDB instance (local or Atlas)
- UploadThing account + app token

---

### **1. Install Dependencies**

```bash
npm install
```

### **2. Environment Configuration**

Create a .env file at the root:

```bash
PORT=3002
MONGO_URI=mongodb://localhost:27017/nest-heyama-test
UPLOADTHING_TOKEN=your_uploadthing_token_here
```

### **3. Start the Server**

```bash
npm run start:dev
npm run start:prod
```

Server runs on: http://localhost:3002

## 🖥️ Server Information

The server starts by default at:  
👉 **http://localhost:3002**

---

# 📡 REST API Documentation

## **Documents**

| Method | Endpoint     | Description                         | Body / Params              |
| ------ | ------------ | ----------------------------------- | -------------------------- |
| GET    | `/files`     | Retrieves all files                 | —                          |
| GET    | `/files/:id` | Retrieves a specific document       | `id` (MongoID)             |
| POST   | `/files`     | Creates a document + file upload    | `multipart/form-data`      |
|        |              |                                     | - `title: string`          |
|        |              |                                     | - `description: string`    |
|        |              |                                     | - `file: File` (image/PDF) |
| DELETE | `/files/:id` | Deletes a document & its cloud file | `id` (MongoID)             |

---

# 🔌 WebSocket Documentation (Socket.IO)

Clients connect to:  
👉 **http://localhost:3002**

---

## **Server Emitted Events**

| Event          | Payload                  | Description                        |
| -------------- | ------------------------ | ---------------------------------- |
| `file_added`   | `FileItem` (full object) | Emitted when a new file is created |
| `file_deleted` | `string` (file ID)       | Emitted when a file is deleted     |

---

## **Client Implementation Example (JS / React)**

```js
import { io } from 'socket.io-client';

const socket = io('http://localhost:3002');

socket.on('connect', () => {
  console.log('Connected to WebSocket server');
});

socket.on('document_added', (newDoc) => {
  console.log('New file received:', newDoc.title);
});
```

## 📂 Project Structure

```tree
src/
├── app.module.ts              # Root Module (Mongo Imports & Config)
├── main.ts                    # Entry Point (Port 3000, CORS)
└── files/
    ├── files.controller.ts    # HTTP Routes (GET, POST, DELETE)
    ├── files.service.ts       # Business Logic (UploadThing, Mongoose)
    ├── files.gateway.ts       # WebSocket Logic (Socket.IO)
    ├── schemas/
    │   └── file.schema.ts     # Mongoose Model
    └── dto/
        └── create-file.dto.ts # Data Validation
```
