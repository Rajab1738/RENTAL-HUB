# Rental Marketplace Monorepo

This workspace contains a React + Tailwind frontend in `client/` and a Node.js + Express backend in `backend/`.

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
# update .env values
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

## Features

- JWT authentication with role-based access
- Tenant, landlord, agent, caretaker, admin accounts
- Property listing uploads and admin approval
- Search + filter-ready listing pages
- Dashboard layouts with analytics cards
- Google Maps property embeds
- Socket.IO chat scaffolding
- Cloudinary image upload utility
- Property viewing booking system
- Real-time chat between users
- Favorites functionality
- Responsive dark UI with emerald accents

## API Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/properties` - List properties (with filters)
- `POST /api/properties` - Create property (landlords/agents)
- `POST /api/bookings` - Request property viewing
- `GET /api/chat` - Get chat messages
- `POST /api/chat` - Send chat message
- `GET /api/reviews` - Get property reviews
- `POST /api/reviews` - Create review

## User Roles

- **Tenant**: Browse listings, request viewings, chat, save favorites
- **Landlord**: Upload properties, manage listings, respond to bookings
- **Agent**: Upload/manage properties, assist with transactions
- **Caretaker**: Property maintenance and reporting
- **Admin**: Approve users/properties, oversee platform

## Notes

- Admin panel is available at `/admin`
- Auth pages are at `/auth`
- Listing pages are at `/listings`
- Dashboard is at `/dashboard`
- Chat uses Socket.IO for real-time messaging
- Property uploads use placeholder images (configure Cloudinary for production)
