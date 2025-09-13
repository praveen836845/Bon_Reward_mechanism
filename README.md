# BON Reward System

A production-ready TypeScript backend system that rewards users with gift cards for consistently paying their credit card bills on time. Built for the BON coding challenge.

## 🎯 Challenge Requirements

✅ **User receives a mock gift card reward only if they've paid their last 3 bills on time**

✅ **Clean API that accepts bill payments**

✅ **Track each bill's due date and payment date**

✅ **Logic to check if last 3 bills were paid on or before the due date**

✅ **Generate mock rewards (e.g., "$10 Amazon Gift Card")**

## 🏗️ Architecture

### Core Models
- **User**: Basic user information (email, name)
- **Bill**: Bill tracking with due dates, payment dates, and status
- **Reward**: Gift card rewards with provider, amount, and unique codes

### Key Components
- **Controllers**: Handle HTTP requests and responses
- **Services**: Business logic for payments and reward eligibility
- **Repositories**: Data access layer with MongoDB integration
- **Middleware**: Error handling, rate limiting, validation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Clone and install dependencies
npm install

# Build the project
npm run build
```

### Running Tests
```bash
# Run comprehensive flow test
npm run test:flow

# Run reward eligibility test
npm run test:reward
```

### Development Server
```bash
# Start development server (requires MongoDB)
npm run dev
```

## 📋 API Endpoints

### Bills
- `GET /api/bills/:userId` - Get all bills for a user
- `POST /api/bills/pay` - Pay a bill

### Rewards  
- `GET /api/rewards/:userId` - Get all rewards for a user

### Health Check
- `GET /health` - System health status

## 🧪 Testing the Reward Flow

The system includes comprehensive test scripts that demonstrate the complete reward flow:

### Test Flow 1: Basic Payment Processing
```bash
npm run test:flow
```

**What it demonstrates:**
- Creates a user with 4 bills (2 paid on time, 2 pending)
- Processes payment for one pending bill
- Shows reward eligibility logic (user needs 3 consecutive on-time payments)
- Displays comprehensive results

### Test Flow 2: Reward Eligibility
```bash
npm run test:reward
```

**What it demonstrates:**
- Creates a user with 2 bills already paid on time
- Adds a 3rd pending bill
- Processes payment on time (triggers reward eligibility)
- Issues actual reward with gift card details

## 💳 Payment Processing

```typescript

// Example payment request
curl --location 'http://localhost:3000/api/bills/68c521513fab75fc4577cdd0'

curl --location 'http://localhost:3000/api/bills/pay' \
--header 'Content-Type: application/json' \
--data '


{
    "billId": "68c521513fab75fc4577cdde", 
    "userId" : "68c521513fab75fc4577cdd0",
    "amount" : 225
}

'


curl --location 'http://localhost:3000/api/rewards/68c521513fab75fc4577cdd0'
```
```

## 🎁 Reward Logic

**Eligibility Criteria:**
1. User must have at least 3 bills in their history
2. Last 3 bills must all be paid on or before their due dates
3. Bills must have `status: 'paid'` and valid `paymentDate`

**Reward Details:**
- **Type**: Gift Card
- **Amount**: $10
- **Providers**: Amazon, Starbucks, Target (randomly selected)
- **Code**: Unique BON-prefixed code (e.g., "BON-ABC123XY")

## 🏛️ Project Structure

```
src/
├── config/           # Database configuration
├── controllers/      # HTTP request handlers
├── middleware/       # Express middleware
├── models/          # MongoDB schemas
├── repositories/    # Data access layer
├── routes/          # API route definitions
├── scripts/         # Test and seed scripts
├── services/        # Business logic
├── types/           # TypeScript interfaces
└── utils/           # Utilities (logging, etc.)
```

## 🔧 Key Features

### Production Ready
- **Error Handling**: Comprehensive error middleware
- **Logging**: Winston-based structured logging
- **Security**: Helmet, CORS, rate limiting
- **Validation**: Joi schema validation
- **TypeScript**: Full type safety

### Testing
- **In-Memory Database**: MongoDB Memory Server for isolated testing
- **Mock Payment Processing**: 95% success rate simulation
- **Comprehensive Test Scenarios**: Multiple user flows

### Scalability
- **Repository Pattern**: Clean data access abstraction
- **Service Layer**: Separated business logic
- **Dependency Injection**: Loosely coupled components

## 🎯 Business Logic Highlights

### Payment Processing
1. Validates payment request
2. Checks bill exists and is unpaid
3. Processes payment through mock service
4. Updates bill status and payment date
5. Checks reward eligibility automatically
6. Issues reward if criteria met

### Reward Eligibility Check
```typescript
async isEligibleForReward(userId: string): Promise<boolean> {
  const lastThreeBills = await this.billRepository.findLastBillsByUserId(userId, 3);
  
  if (lastThreeBills.length < 3) return false;
  
  return lastThreeBills.every(bill => {
    return bill.status === 'paid' && 
           bill.paymentDate && 
           bill.paymentDate <= bill.dueDate;
  });
}
```

## 🚀 Deployment Ready

The system is designed for easy deployment with:
- Environment-based configuration
- Health check endpoints
- Graceful shutdown handling
- Production logging
- Docker-ready structure

## 🧠 AI Development Process

This system was built using AI assistance with focus on:
- **Clean Architecture**: Separation of concerns and SOLID principles
- **Type Safety**: Comprehensive TypeScript implementation
- **Testing**: Automated test scenarios for validation
- **Production Quality**: Error handling, logging, security
- **Documentation**: Clear code and comprehensive README

## 📊 Test Results

The test scripts demonstrate:
- ✅ Bill creation and tracking
- ✅ Payment processing with transaction IDs
- ✅ Reward eligibility logic (3 consecutive on-time payments)
- ✅ Automatic reward generation with unique codes
- ✅ Comprehensive logging and error handling

## 🎬 Demo Flow

1. **User Setup**: Creates user account
2. **Bill Management**: Tracks bills with due dates
3. **Payment Processing**: Handles bill payments
4. **Reward Calculation**: Checks last 3 bills automatically
5. **Reward Issuance**: Generates gift card with unique code

---

**Built for BON's coding challenge - demonstrating production-ready TypeScript development with comprehensive testing and clean architecture.**
