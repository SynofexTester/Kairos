# KAIROS AI Portfolio - API Contracts

## Frontend-Backend Integration Plan

### Current State
- **Frontend**: Fully functional with MOCK data from `/app/frontend/src/mock.js`
- **Backend**: Basic FastAPI setup with MongoDB
- **Mock Data Location**: All portfolio data currently in `mock.js`

---

## API Endpoints to Implement

### 1. GET /api/portfolio/hero
**Purpose**: Fetch hero section data  
**Current Mock**: `mockData.hero`  
**Response**:
```json
{
  "name": "KAIROS",
  "fullName": "Knowledge Adaptive Intelligent Response Operating System",
  "poweredBy": "BOTVEE AI",
  "tagline": "I analyze. I learn. I respond.",
  "image": "string (URL)"
}
```

### 2. GET /api/portfolio/about
**Purpose**: Fetch about section data  
**Current Mock**: `mockData.about`  
**Response**:
```json
{
  "description": "string",
  "image": "string (URL)"
}
```

### 3. GET /api/portfolio/capabilities
**Purpose**: Fetch all capabilities  
**Current Mock**: `mockData.capabilities`  
**Response**:
```json
[
  {
    "id": 1,
    "title": "string",
    "description": "string"
  }
]
```

### 4. GET /api/portfolio/what-i-do
**Purpose**: Fetch what I do section  
**Current Mock**: `mockData.whatIDo`  
**Response**:
```json
{
  "title": "string",
  "description": "string",
  "features": [
    {
      "id": 1,
      "title": "string",
      "description": "string"
    }
  ]
}
```

### 5. GET /api/portfolio/demo
**Purpose**: Fetch live demo data  
**Current Mock**: `mockData.liveDemo`  
**Response**:
```json
{
  "title": "string",
  "subtitle": "string",
  "capabilities": [
    {
      "id": 1,
      "label": "string",
      "example": "string",
      "response": "string"
    }
  ]
}
```

### 6. GET /api/portfolio/core-system
**Purpose**: Fetch core system info  
**Current Mock**: `mockData.coreSystem`  
**Response**:
```json
{
  "title": "string",
  "description": "string",
  "specs": [
    {
      "label": "string",
      "value": "string"
    }
  ]
}
```

### 7. GET /api/portfolio/use-cases
**Purpose**: Fetch all use cases  
**Current Mock**: `mockData.useCases`  
**Response**:
```json
[
  {
    "id": 1,
    "title": "string",
    "description": "string",
    "benefits": ["string"],
    "image": "string (URL)"
  }
]
```

### 8. GET /api/portfolio/system-info
**Purpose**: Fetch system information  
**Current Mock**: `mockData.systemInfo`  
**Response**:
```json
{
  "engine": "string",
  "system": "string",
  "version": "string",
  "lastUpdate": "string (date)",
  "architecture": "string",
  "framework": "string"
}
```

### 9. GET /api/portfolio/contact
**Purpose**: Fetch contact info  
**Current Mock**: `mockData.contact`  
**Response**:
```json
{
  "email": "string",
  "description": "string"
}
```

---

## MongoDB Schema

### Collection: `portfolio_data`
```javascript
{
  _id: ObjectId,
  section: "hero" | "about" | "capabilities" | "what-i-do" | "demo" | "core-system" | "use-cases" | "system-info" | "contact",
  data: Object, // Flexible schema matching the mock data structure
  createdAt: Date,
  updatedAt: Date
}
```

---

## Backend Implementation Steps

1. **Create Portfolio Model** (`/app/backend/models/portfolio.py`)
   - Define Pydantic models for each section

2. **Create Portfolio Routes** (`/app/backend/routes/portfolio.py`)
   - Implement all GET endpoints
   - Add error handling

3. **Seed Database** (`/app/backend/seed.py`)
   - Script to populate MongoDB with initial data from mock.js

4. **Update server.py**
   - Include portfolio routes

---

## Frontend Integration Steps

1. **Create API Service** (`/app/frontend/src/services/api.js`)
   - Centralized API calls using axios
   - Use `REACT_APP_BACKEND_URL` from .env

2. **Update Home.jsx**
   - Replace mock data imports with API calls
   - Add loading states
   - Add error handling

3. **Remove mock.js** (after successful integration)

---

## Testing Checklist

- [ ] All API endpoints return correct data
- [ ] Frontend successfully fetches from backend
- [ ] Loading states work properly
- [ ] Error handling displays correctly
- [ ] No console errors
- [ ] All sections render with real data
