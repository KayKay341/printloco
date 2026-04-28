# Printloco - Distributed Manufacturing Network

A production-ready MVP web application for a local-first, two-sided marketplace connecting users who need physical objects made with nearby machine owners (any machine type).

## 🚀 Features

### Core Concept
- **Local-first**: Distance matters for routing
- **Automated**: System decides everything, users never pick machines
- **Simple**: Abstracted complexity for non-technical users
- **Extensible**: Designed to support any machine type

### User Roles

#### Customer
- Upload files (STL, SVG, DXF, etc.) OR describe requests in text
- Select simple preferences: Speed (Fast/Standard/Budget), Finish (Rough/Standard/Premium), Material category
- Get instant price and ETA
- Place orders and track progress

#### Maker (Machine Owner)
- Register machines of any type with capabilities
- Define supported file types, materials, size limits
- Set location and availability
- Receive jobs automatically via smart routing
- Complete jobs and get paid

### System Features

#### Universal Pricing Engine
- Works across different machine types
- Factors: production time, material, machine type, speed, finish, platform fee
- Returns instant estimates in cents precision

#### Universal Job Routing System
- Detects required machine type from file type or description
- Filters machines by compatibility, size, material support
- Scores by distance, availability, reliability, efficiency
- Assigns jobs automatically

#### Job Lifecycle
- Pending → Assigned → In Progress → Completed → Failed → Reassigned

#### File + Request Handling
- Stores uploaded files
- For text requests: stores description with manual interpretation fallback

#### Payments
- Escrow model with Stripe integration (mocked in MVP)
- Release on completion

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS
- **Backend**: Node.js with Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **File Storage**: Local (for MVP) - easily adaptable to S3/cloud storage
- **Authentication**: JWT-based (placeholders in MVP)

## 📁 Project Structure

```
printloco/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── machines/      # Machine management
│   │   ├── jobs/          # Job creation and management
│   │   └── orders/        # Order processing
│   ├── components/        # Reusable UI components
│   ├── dashboard/         # User dashboard
│   ├── make-request/      # Request creation flow
│   ├── machines/          # Machine management UI
│   ├── job-queue/         # Maker job queue
│   └── order-confirmation/ # Order confirmation
├── lib/                   # Utility functions and services
│   ├── prisma.ts          # Prisma client singleton
│   └── services.ts        # Pricing engine and routing logic
├── prisma/                # Prisma schema and migrations
│   └── schema.prisma      # Database schema
├── public/                # Static assets
├── styles/                # CSS files
└── package.json           # Dependencies and scripts
```

## 🗄️ Database Schema

Designed for flexibility across machine types:

### Users
- id, email, name, role (customer/maker), passwordHash, rating

### Machines
- id, ownerId, type (string), capabilities (JSON), location coordinates, availability, autoAccept, rating

### Jobs
- id, inputType (file/text), fileUrl/description, requiredMachineType, status, price, estimatedTime, customer/maker relations

### Orders
- id, jobId, paymentStatus, amount

### Files (optional)
- id, url, key, mimeType, size, uploader

## ⚙️ Setup Instructions

### Prerequisites
- Node.js 18+
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd printloco
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
Create a `.env.local` file in the root directory:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/printloco"
JWT_SECRET="your-secret-key-here"
```

4. Run database migrations
```bash
npx prisma migrate dev
```

5. Start the development server
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🧪 MVP Strategy

While the system supports all machine types, the MVP prioritizes:
1. 3D printing as the initial focus
2. Laser cutting as secondary
3. Other machine types extensible through the flexible schema

**Important**: No 3D-printing-specific logic is hardcoded - all routing and pricing is machine-agnostic.

## 🎯 Success Criteria

✅ User submits request (file or description)  
✅ System generates instant price and ETA  
✅ System assigns a machine automatically  
✅ Maker completes job  
✅ Payment completes  

## 🔮 Future Enhancements

- Real geo-spatial queries with PostGIS for accurate distance-based routing
- Advanced file processing for automatic complexity analysis
- Integrated Stripe payments
- Machine learning for improved job routing and pricing
- Reviews and rating system
- Notifications (email/SMS)
- Mobile-responsive enhancements
- Admin dashboard for platform oversight

## 📝 Design Principles

1. **Users NEVER pick a machine** - System handles all routing
2. **Users NEVER browse listings** - No marketplace browsing
3. **Complexity is hidden from users** - Simple interfaces only
4. **Extensible architecture** - New machine types added without code changes
5. **Production-ready patterns** - Scalable, maintainable code

---
*Built with Claude Code*