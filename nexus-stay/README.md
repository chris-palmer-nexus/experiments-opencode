# Nexus Stay - Hotel Broker Service

Nexus Stay is a hotel booking broker service that provides an agent dashboard for managing hotel suppliers, customer businesses, creating booking requests, matching requests to suppliers, and tracking metrics/profitability.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server (runs TypeScript directly)
npm run dev

# Or build and run
npm run build
npm start
```

The application runs on http://localhost:3000

---

## Architecture Overview

### Tech Stack

- **Backend**: Express.js with TypeScript
- **Frontend**: Vanilla HTML/CSS/JS (embedded in index.html)
- **Data Storage**: In-memory (no database - data resets on server restart)
- **API**: RESTful JSON API

### Project Structure

```
nexus-stay/
├── src/
│   ├── index.ts           # Main Express server entry point
│   ├── types.ts            # TypeScript interfaces/type definitions
│   ├── routes/
│   │   ├── index.ts       # Route exports
│   │   ├── suppliers.ts   # Supplier API routes
│   │   ├── customers.ts   # Customer API routes
│   │   ├── requests.ts    # Booking request API routes
│   │   ├── bookings.ts    # Booking API routes
│   │   ├── match.ts       # Supplier matching API
│   │   └── metrics.ts     # Analytics/metrics API
│   ├── data/
│   │   ├── index.ts       # Data store exports
│   │   ├── store.ts       # In-memory data store class
│   │   ├── suppliers.ts   # Initial supplier data
│   │   ├── customers.ts   # Initial customer data
│   │   └── bookings.ts    # Initial booking data
│   └── utils/
│       └── helpers.ts     # Utility functions (calculations, etc.)
├── public/
│   └── index.html         # Frontend dashboard (HTML + CSS + JS)
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

---

## Data Models

All data models are defined in `src/types.ts` and explained below.

### Supplier

Represents a hotel or accommodation provider.

```typescript
interface Supplier {
  id: string;                    // Unique identifier (e.g., "sup_001")
  name: string;                  // Hotel name (e.g., "Grand Plaza Hotel")
  type: 'hotel' | 'inn' | 'boutique' | 'hostel';  // Property type
  location: {
    city: string;                // City name (London, Manchester, etc.)
    state: string;               // State/region (empty for UK)
    country: string;              // Always "UK"
  };
  rating: number;                // Star rating (1-5, e.g., 4.5)
  contactEmail: string;          // Booking contact email
  markupPercent: number;         // Commission percentage (4-15%)
  amenities: string[];           // Array of amenities (wifi, gym, etc.)
  rooms: Room[];                 // Array of available room types
}
```

**Example Supplier:**
```javascript
{
  id: 'sup_001',
  name: 'Grand Plaza Hotel',
  type: 'hotel',
  location: { city: 'London', state: '', country: 'UK' },
  rating: 4.5,
  contactEmail: 'bookings@grandplaza.co.uk',
  markupPercent: 8,              // 8% commission on bookings
  amenities: ['wifi', 'gym', 'restaurant', 'parking'],
  rooms: [
    { id: 'r001', type: 'Standard', pricePerNight: 150, bedType: 'double', available: 10, promoBonus: 0 },
    { id: 'r002', type: 'Deluxe', pricePerNight: 250, bedType: 'king', available: 5, promoBonus: 0 },
    { id: 'r003', type: 'Suite', pricePerNight: 450, bedType: 'king', available: 2, promoBonus: 50 }
  ]
}
```

### Room

Represents a room type within a supplier's inventory.

```typescript
interface Room {
  id: string;           // Unique room ID within the supplier
  type: string;        // Room type name (Standard, Deluxe, Suite, etc.)
  pricePerNight: number;  // Supplier's base price per night (in pounds)
  bedType: string;      // Bed type (single, double, queen, king)
  available: number;   // Number of rooms available
  promoBonus: number;  // Bonus amount for selling this room (extra commission)
}
```

### Customer

Represents a business customer (the end-client who books rooms).

```typescript
interface Customer {
  id: string;           // Unique customer ID (e.g., "cust_001")
  name: string;         // Business name
  industry: string;     // Industry sector (technology, healthcare, etc.)
  contactName: string; // Primary contact person
  contactEmail: string; // Contact email
  phone: string;       // Contact phone
  settings: {
    minPrice: number;   // Minimum price per night preference
    maxPrice: number;  // Maximum price per night preference
    overridePrice: boolean;  // Whether to ignore customer pricing rules
  };
}
```

### BookingRequest

Represents a customer's request for hotel rooms.

```typescript
interface BookingRequest {
  id: string;           // Request ID (e.g., "req_abc123")
  customerId: string;   // ID of the requesting customer
  city: string;         // Desired city
  checkIn: string;     // Check-in date (YYYY-MM-DD)
  checkOut: string;    // Check-out date (YYYY-MM-DD)
  rooms: number;       // Number of rooms needed
  budget?: number;      // Maximum budget per night
  minPrice?: number;    // Minimum price per night
  bedType?: string;    // Preferred bed type
  amenities?: string[]; // Required amenities
  status: string;      // Request status (open, matched, booked)
  createdAt: string;  // ISO timestamp
  overrideDefault?: boolean;  // Ignore customer's pricing settings
}
```

### Booking

Represents a confirmed hotel booking.

```typescript
interface Booking {
  id: string;           // Booking ID (e.g., "book_001")
  requestId?: string;   // Original request ID (if applicable)
  supplierId: string;  // ID of the booked supplier
  supplierName: string; // Hotel name
  customerId: string;  // ID of the customer
  customerName: string; // Customer business name
  roomId: string;      // ID of the booked room type
  roomType: string;    // Room type name
  bedType: string;     // Bed type
  checkIn: string;     // Check-in date
  checkOut: string;    // Check-out date
  numberOfRooms: number;   // Number of rooms booked
  totalPrice: number;  // Total price (customer pays)
  status: string;      // Booking status (confirmed, cancelled, etc.)
  createdAt: string;  // ISO timestamp
}
```

---

## API Endpoints

All API endpoints are prefixed with `/api/`.

### Suppliers

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/suppliers` | Get all suppliers |
| GET | `/api/suppliers/:id` | Get a specific supplier |
| POST | `/api/suppliers` | Create a new supplier |
| PUT | `/api/suppliers/:id` | Update a supplier |
| DELETE | `/api/suppliers/:id` | Delete a supplier |

**POST /api/suppliers - Request Body:**
```json
{
  "name": "New Hotel",
  "type": "hotel",
  "location": { "city": "London", "state": "", "country": "UK" },
  "rating": 4.0,
  "contactEmail": "book@newhotel.co.uk",
  "markupPercent": 10,
  "amenities": ["wifi", "parking"],
  "rooms": [
    { "type": "Standard", "pricePerNight": 100, "bedType": "double", "available": 10, "promoBonus": 0 }
  ]
}
```

### Customers

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/customers` | Get all customers |
| GET | `/api/customers/:id` | Get a specific customer |
| POST | `/api/customers` | Create a new customer |
| PUT | `/api/customers/:id` | Update a customer |
| DELETE | `/api/customers/:id` | Delete a customer |

### Booking Requests

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/requests` | Get all requests |
| GET | `/api/requests/:id` | Get a specific request |
| POST | `/api/requests` | Create a new request |
| PUT | `/api/requests/:id` | Update a request |
| DELETE | `/api/requests/:id` | Delete a request |

### Supplier Matching

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/match-request?requestId=:id` | Find matching suppliers for a request |

This endpoint analyzes all suppliers and returns those with suitable rooms, sorted by match score. The scoring algorithm:
- +50 points if supplier is in requested city
- +20 points if supplier rating >= 4.5
- +10 points if supplier rating >= 4.0
- +5 points per matching amenity

### Bookings

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/bookings` | Get all bookings |
| POST | `/api/bookings` | Create a new booking |

**POST /api/bookings - Request Body:**
```json
{
  "requestId": "req_abc123",
  "supplierId": "sup_001",
  "customerId": "cust_001",
  "roomId": "r001",
  "checkIn": "2026-03-01",
  "checkOut": "2026-03-03",
  "numberOfRooms": 2
}
```

When a booking is created:
1. The total price is calculated: `room.pricePerNight × numberOfRooms × nights`
2. The booking is added to the bookings array
3. The room's `available` count is decreased

### Metrics

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/metrics` | Get business metrics and analytics |

**Response includes:**
- `totalBookings`: Total number of bookings
- `totalRevenue`: Sum of all booking prices
- `avgBookingValue`: Average booking value
- `totalProfit`: Total commission earned (markup % × supplier price)
- `totalBonus`: Total promo bonuses earned
- `bookingsByCity`: Bookings grouped by city
- `bestHotel`: Top performing hotel by revenue
- `bestRoomType`: Most popular room type
- `mostCommonBookingType`: Most common room/night combination
- `topCustomers`: Top 5 customers by booking count
- `hotelPerformance`: Performance data for each hotel
- `roomPerformance`: Performance data for each room type

---

## Business Logic

### Pricing and Commission

When a booking is made, Nexus Stay earns money in two ways:

1. **Markup (Commission)**: A percentage of the supplier's base price
   - Each supplier has a `markupPercent` (4-15%)
   - Example: If supplier price is £100 and markup is 10%, Nexus Stay earns £10

2. **Promo Bonus**: Additional bonus for selling specific rooms
   - Some rooms have a `promoBonus` value
   - Example: A "Suite" room might have promoBonus of £50 per night

**Profit Calculation:**
```typescript
const supplierPrice = room.pricePerNight * numberOfRooms * nights;
const commission = supplierPrice * (supplier.markupPercent / 100);
const bonus = room.promoBonus * numberOfRooms * nights;
const totalProfit = commission + bonus;
```

### Customer Pricing

Each customer has pricing settings (`minPrice`, `maxPrice`). When creating a booking request:
- If `overrideDefault` is false (default): The request inherits the customer's price range
- If `overrideDefault` is true: The request uses the explicitly provided budget/minPrice

### Room Availability

Room availability decreases when a booking is confirmed:
```typescript
supplier.rooms[roomIndex].available -= numberOfRooms;
```

Currently, there is no logic to restore availability if a booking is cancelled.

---

## UK Cities Coverage

Nexus Stay currently covers 6 UK cities:

| City | Number of Suppliers |
|------|---------------------|
| London | 3 |
| Manchester | 2 |
| Birmingham | 2 |
| Edinburgh | 3 |
| Liverpool | 3 |
| Glasgow | 2 |

**Total: 17 suppliers with 34 room types**

---

## Frontend Dashboard

The frontend is a single-page application embedded in `public/index.html`. It includes:

### Navigation
- Side menu with collapsible submenus:
  - **Dashboard** - Overview metrics
  - **Bookings** - Create requests, view matches, confirm bookings
  - **Suppliers** - Manage hotel suppliers
  - **Customers** - Manage business customers
  - **Reports** - View metrics and analytics

### Key Features

1. **Dashboard**: Shows key metrics (total bookings, revenue, profit, customers, suppliers)

2. **Create Booking Request**:
   - Select customer
   - Choose city (UK cities dropdown)
   - Select dates (check-in/check-out)
   - Specify number of rooms
   - Optionally: budget, bed type, amenities

3. **Supplier Matching**:
   - After creating a request, see ranked list of matching suppliers
   - Each match shows: name, rating, city, amenities, available rooms
   - "Select & Book" button to confirm booking

4. **Manage Suppliers**:
   - View all suppliers with expandable room list
   - Add new supplier with form
   - Edit existing supplier
   - Delete supplier

5. **Manage Customers**:
   - View all customers
   - Add new customer with pricing settings
   - Edit customer
   - Delete customer

6. **Reports/Metrics**:
   - Total bookings and revenue
   - Bookings by city (bar chart style display)
   - Best performing hotel
   - Best room type
   - Profit breakdown (commission + bonuses)
   - Hotel performance table with profit margins

---

## Extending the Application

### Adding a New API Endpoint

In `src/index.ts`, add a new route:

```typescript
// Example: Get bookings by customer
app.get('/api/customers/:customerId/bookings', (req: Request, res: Response) => {
  const customerBookings = bookings.filter(b => b.customerId === req.params.customerId);
  res.json(customerBookings);
});
```

### Adding a New Data Field

1. Add the field to the appropriate interface in `src/types.ts`
2. Update the frontend to handle the new field (in `public/index.html`)
3. Rebuild if using TypeScript compilation

### Adding a New City

1. Add city to dropdown in frontend (search for city options in index.html)
2. Optionally add sample suppliers for that city in `src/index.ts`

### Changing the Data Store

Currently, data is stored in-memory. To persist data:

1. **Option A - JSON file**: Write/Read to a JSON file on each operation
2. **Option B - Database**: Integrate SQLite, PostgreSQL, or MongoDB
3. **Option C - In-memory with initial load**: Load from JSON file on startup, write on shutdown

---

## Common Issues

### "Cannot read property 'x' of undefined"
This usually means the frontend is trying to access a property on an object that doesn't exist. Check:
- Is the API returning the expected data?
- Are you using the correct property name? (e.g., `pricePerNight` vs `price`)

### Server won't start
- Check port 3000 isn't already in use
- Ensure all dependencies are installed: `npm install`
- Check for TypeScript compilation errors: `npm run build`

### Data disappears on restart
This is expected! The application uses in-memory storage. See "Changing the Data Store" above to persist data.

---

## Code Tour for New Developers

### Where to Start Reading

1. **`src/types.ts`** - Start here to understand the data structures
2. **`src/index.ts:1-50`** - Basic Express setup
3. **`src/index.ts:234-340`** - Initial data (suppliers, customers, bookings)
4. **`src/index.ts:342-640`** - API route handlers

### Key Functions

- **`app.get('/api/match-request')`** (line ~435) - The supplier matching algorithm
- **`app.post('/api/bookings')`** (line ~486) - Booking creation logic
- **`app.get('/api/metrics')`** (line ~526) - Metrics calculation

### Frontend Key Functions

In `public/index.html`, look for these JavaScript functions:

- **`fetchData()`** - Loads all data from APIs
- **`renderSuppliers()`** - Displays supplier cards with rooms dropdown
- **`createRequest()`** - Creates a new booking request
- **`matchRequest()`** - Calls the matching API and displays results

---

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload (TypeScript) |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run the compiled production build |
| `npm run clean` | Remove the dist folder |

---

## License

MIT
