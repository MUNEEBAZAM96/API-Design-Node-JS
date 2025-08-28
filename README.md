# 🚀 Course API Design - Node.js & TypeScript

A full-stack API project built with Node.js, TypeScript, Express, and Prisma ORM. This project demonstrates modern API design patterns, authentication, database management, and includes a beautiful testing interface.

## ✨ Features

- **🔐 JWT Authentication** - Secure user registration and login
- **📦 Product Management** - Full CRUD operations for products
- **🔄 Update Tracking** - Product updates with status management
- **👥 User Management** - User CRUD operations with role-based access
- **🗄️ SQLite Database** - Prisma ORM with SQLite for development
- **🎨 Beautiful UI** - Modern testing interface for all API endpoints
- **🔒 Protected Routes** - Middleware-based authentication
- **✅ Input Validation** - Express-validator for request validation
- **📝 TypeScript** - Full type safety and modern JavaScript features
- **🔄 Hot Reload** - Nodemon for development convenience

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js, TypeScript
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: Bcrypt
- **Validation**: Express-validator
- **Logging**: Morgan HTTP request logger
- **Development**: Nodemon, ts-node
- **Frontend**: HTML5, CSS3, Vanilla JavaScript

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Git

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd Course-api-design
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key-here"
```

### 4. Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# (Optional) View database in Prisma Studio
npx prisma studio --port 5556
```

### 5. Start Development Server
```bash
# Development with hot reload
npm run dev:watch

# Or specify custom port
PORT=4000 npm run dev:watch
```

### 6. Build and Run Production
```bash
# Build TypeScript
npm run build

# Start production server
npm start

# Or with custom port
PORT=4000 npm start
```

## 🌐 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/user` | Create new user | ❌ |
| `POST` | `/signin` | User login | ❌ |

### Users
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/user` | Get current user | ✅ |
| `GET` | `/users` | Get all users | ✅ |

### Products
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/api/product` | Get user's products | ✅ |
| `POST` | `/api/product` | Create new product | ✅ |
| `GET` | `/api/product/:id` | Get specific product | ✅ |
| `PUT` | `/api/product/:id` | Update product | ✅ |
| `DELETE` | `/api/product/:id` | Delete product | ✅ |

### Updates
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/api/update` | Get user's updates | ✅ |
| `POST` | `/api/update` | Create new update | ✅ |
| `GET` | `/api/update/:id` | Get specific update | ✅ |
| `PUT` | `/api/update/:id` | Update update | ✅ |
| `DELETE` | `/api/update/:id` | Delete update | ✅ |

## 🔐 Authentication

### JWT Token Format
```
Authorization: Bearer <your-jwt-token>
```

### User Registration
```bash
curl -X POST http://localhost:3001/user \
  -H "Content-Type: application/json" \
  -d '{"username": "newuser", "password": "password123"}'
```

### User Login
```bash
curl -X POST http://localhost:3001/signin \
  -H "Content-Type: application/json" \
  -d '{"username": "newuser", "password": "password123"}'
```

## 🗄️ Database Schema

### User Model
```prisma
model User {
  id        String   @id @default(cuid())
  username  String   @unique
  password  String
  createdAt DateTime @default(now())
  products  Product[]
}
```

### Product Model
```prisma
model Product {
  id          String   @id @default(cuid())
  name        String
  createdAt   DateTime @default(now())
  belongsTo   User     @relation(fields: [belongsToId], references: [id])
  belongsToId String
  updates     Update[]
  @@unique([id, belongsToId])
}
```

### Update Model
```prisma
model Update {
  id        String        @id @default(cuid())
  createdAt DateTime      @default(now())
  updatedAt DateTime      @updatedAt
  title     String
  body      String
  status    UPDATE_STATUS @default(IN_PROGRESS)
  version   String?
  productId String
  product   Product       @relation(fields: [productId], references: [id])
  updatePoints UpdatePoint[]
}
```

### UpdatePoint Model
```prisma
model UpdatePoint {
  id          String   @id @default(cuid())
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  name        String
  description String
  updateId    String
  update      Update   @relation(fields: [updateId], references: [id])
}
```

## 🎨 Testing Interface

The project includes a beautiful web interface for testing all API endpoints:

1. **Open your browser** and navigate to `http://localhost:3001`
2. **Create a user** or **sign in** with existing credentials
3. **Test all endpoints** with the intuitive UI
4. **View real-time responses** with success/error styling

### Sample Test Credentials
- **User 1**: `user1` / `password1`
- **User 2**: `user2` / `password2`
- **User 3**: `user3` / `password3`

## 📁 Project Structure

```
Course-api-design/
├── src/
│   ├── handlers/          # Request handlers
│   │   ├── product.ts     # Product CRUD operations
│   │   ├── update.ts      # Update CRUD operations
│   │   └── user.ts        # User authentication & management
│   ├── modules/           # Utility modules
│   │   ├── auth.ts        # JWT authentication & middleware
│   │   └── middleware.ts  # Custom middleware functions
│   ├── types/             # TypeScript type definitions
│   │   └── express.d.ts   # Express Request augmentation
│   ├── db.ts              # Prisma client initialization
│   ├── index.ts           # Application entry point
│   ├── router.ts          # API route definitions
│   └── server.ts          # Express app configuration
├── prisma/
│   └── schema.prisma      # Database schema definition
├── public/
│   └── index.html         # Testing interface
├── dist/                  # Compiled JavaScript (generated)
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── .env                   # Environment variables
```

## 🚀 Available Scripts

```json
{
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "ts-node src/index.ts",
    "dev:watch": "nodemon --exec ts-node src/index.ts"
  }
}
```

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production server
- `npm run dev` - Run development server
- `npm run dev:watch` - Run with hot reload

## 🔧 Configuration

### Port Configuration
The server runs on port 3001 by default. You can override this using the `PORT` environment variable:

```bash
PORT=4000 npm run dev:watch
```

### Database Configuration
The project uses SQLite by default. To switch to PostgreSQL:

1. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

2. Update your `.env` file with PostgreSQL connection string
3. Run `npx prisma db push`

## 🧪 Testing Examples

### Create a Product
```bash
curl -X POST http://localhost:3001/api/product \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{"name": "My Awesome Product"}'
```

### Get User's Products
```bash
curl -H "Authorization: Bearer <your-token>" \
  http://localhost:3001/api/product
```

### Create an Update
```bash
curl -X POST http://localhost:3001/api/update \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Feature Release",
    "body": "Added amazing new features!",
    "status": "SHIPPED",
    "version": "v2.0.0",
    "productId": "<product-id>"
  }'
```

## 🚀 Deployment

### Render Deployment

This project is configured for easy deployment to Render. See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

**Quick Deploy:**
1. Push your code to GitHub
2. Connect your repository to Render
3. Create a PostgreSQL database
4. Deploy your web service

**Production Environment Variables:**
```env
NODE_ENV=production
PORT=10000
JWT_SECRET=[auto-generated]
DATABASE_URL=[from-render-postgres]
```

### Local Production Testing

Test your production build locally:
```bash
# Build the project
npm run build

# Start production server
npm start

# Test health endpoint
curl http://localhost:3001/health
```

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Kill process on specific port
   lsof -ti:3001 | xargs kill -9
   ```

2. **Database Connection Issues**
   ```bash
   # Reset database
   npx prisma db push --force-reset
   npx prisma generate
   ```

3. **TypeScript Compilation Errors**
   ```bash
   # Check for errors
   npx tsc --noEmit
   
   # Clean and rebuild
   rm -rf dist/ && npm run build
   ```

### Prisma Studio
View and edit your database directly:
```bash
npx prisma studio --port 5556
```
Then open `http://localhost:5556` in your browser.

## 📚 Learning Resources

This project demonstrates several important concepts:

- **RESTful API Design** - Proper HTTP methods and status codes
- **Authentication & Authorization** - JWT tokens and protected routes
- **Database Design** - Relational data modeling with Prisma
- **Input Validation** - Request validation and error handling
- **TypeScript Integration** - Type safety in Node.js applications
- **Middleware Patterns** - Custom Express middleware functions
- **Error Handling** - Proper error responses and status codes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of a course on API Design with Node.js. Feel free to use this code for learning and educational purposes.

## 🙏 Acknowledgments

- Built as part of a comprehensive Node.js API Design course
- Special thanks to the Express.js and Prisma communities
- Inspired by modern API design best practices

---

**Happy Coding! 🎉**

For questions or support, please refer to the course materials or create an issue in the repository.
# API-Design-Node-JS
# API-Design-Node-JS
