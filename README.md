# Telegram Bot Admin Dashboard

A modern, professional, and scalable admin dashboard built with React for managing Telegram bot moderation. Features a clean SaaS-style interface with comprehensive user management, role-based access control, warning system, and keyword moderation.

## 🚀 Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better DX
- **Vite** - Lightning-fast build tool
- **TanStack Query (React Query)** - Powerful server state management
- **Zustand** - Lightweight client state management
- **React Router** - Client-side routing
- **shadcn/ui** - Beautiful, accessible UI components
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Axios** - HTTP client
- **React Hook Form + Zod** - Form handling and validation
- **Sonner** - Beautiful toast notifications
- **date-fns** - Date formatting utilities

## ✨ Features

### 1️⃣ User Management
- View all users in a searchable and filterable table
- View muted and banned users
- Unmute and unban users
- Detailed user information display:
  - Username
  - Telegram ID
  - Join date
  - Status (Active, Muted, Banned, Permanently Muted)
  - Warning count
  - Warning history

### 2️⃣ Admin Permission Management
- View admin list with role badges
- Granular permission system:
  - Can Ban Users
  - Can Mute Users
  - Can Manage Warnings
  - Can Manage Keywords
  - Can Manage Admins
- Toggle permissions with real-time updates
- Role-based badges (Super Admin, Moderator, Junior Mod)

### 3️⃣ Warning System
- Issue warnings to users
- View warning history for each user
- Visual warning level indicators
- Automatic permanent mute at 3 warnings
- Track admin who issued warnings
- Keyword-triggered warning tracking

### 4️⃣ Keyword Moderation
- Add forbidden words
- Remove forbidden words
- Search and filter keywords
- Display all restricted keywords
- Auto-moderation triggers warnings when forbidden words are used

## 🎨 UI/UX Highlights

- Modern dashboard layout with collapsible sidebar
- Professional SaaS-style color palette
- Smooth animations and transitions
- Fully responsive design
- Toast notifications for user feedback
- Confirmation dialogs for destructive actions
- Loading states and empty states
- Clean typography with proper hierarchy
- Soft shadows and rounded corners

## 📁 Project Structure

```
src/
├── api/                 # API client and endpoints
│   ├── client.ts        # Axios configuration
│   ├── users.ts         # Users API
│   ├── admins.ts        # Admins API
│   ├── warnings.ts      # Warnings API
│   └── keywords.ts      # Keywords API
├── components/
│   ├── layout/          # Layout components
│   │   ├── DashboardLayout.tsx
│   │   ├── Sidebar.tsx
│   │   └── TopBar.tsx
│   └── ui/              # shadcn/ui components
├── pages/               # Page components
│   ├── DashboardPage.tsx
│   ├── UsersPage.tsx
│   ├── AdminsPage.tsx
│   ├── WarningsPage.tsx
│   └── KeywordsPage.tsx
├── stores/              # Zustand stores
│   ├── auth.ts          # Auth state
│   └── sidebar.ts       # Sidebar state
├── types/               # TypeScript types
│   └── index.ts
├── lib/                 # Utilities
│   └── utils.ts
├── App.tsx              # Main app component
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## 🛠️ Installation

1. **Install dependencies:**
   ```powershell
   npm install
   ```

2. **Create environment file:**
   ```powershell
   cp .env.example .env
   ```

3. **Start development server:**
   ```powershell
   npm run dev
   ```

4. **Build for production:**
   ```powershell
   npm run build
   ```

5. **Preview production build:**
   ```powershell
   npm run preview
   ```

## 🔧 Configuration

Update the `.env` file with your API URL:

```env
VITE_API_URL=http://localhost:3001/api
```

## 🎯 Key Design Decisions

### State Management
- **TanStack Query** for server state (caching, refetching, optimistic updates)
- **Zustand** for client state (sidebar, auth)
- Separation of concerns between server and client state

### UI Components
- **shadcn/ui** for accessible, customizable components
- Build-your-own-component-library approach
- Full control over styling and behavior

### Architecture
- Feature-based organization
- API layer abstraction
- Type-safe with TypeScript
- Reusable hooks and components

### Performance
- Code splitting with lazy loading
- Optimized re-renders with React Query
- Efficient bundle size with Vite

## 🚦 API Integration

The dashboard expects the following API endpoints:

### Users
- `GET /api/users` - Get all users (paginated)
- `GET /api/users/:id` - Get single user
- `POST /api/users/:id/ban` - Ban user
- `POST /api/users/:id/unban` - Unban user
- `POST /api/users/:id/mute` - Mute user
- `POST /api/users/:id/unmute` - Unmute user

### Admins
- `GET /api/admins` - Get all admins
- `GET /api/admins/:id` - Get single admin
- `PATCH /api/admins/:id/permissions` - Update permissions
- `POST /api/admins` - Add new admin
- `DELETE /api/admins/:id` - Remove admin

### Warnings
- `GET /api/warnings` - Get all warnings
- `GET /api/warnings/user/:userId` - Get user warnings
- `POST /api/warnings` - Add warning
- `DELETE /api/warnings/:id` - Remove warning

### Keywords
- `GET /api/keywords` - Get all keywords
- `POST /api/keywords` - Add keyword
- `DELETE /api/keywords/:id` - Remove keyword

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎨 Customization

### Colors
Edit `src/index.css` to customize the color palette:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96.1%;
  /* ... */
}
```

### Components
All UI components are in `src/components/ui/` and can be customized freely.

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. If you have access and want to contribute:

1. Create a feature branch
2. Make your changes
3. Submit a pull request
4. Wait for review

## 🐛 Known Issues

- Mock API integration (backend not included)
- Some features require actual Telegram bot backend

## 🔮 Future Enhancements

- Real-time updates with WebSocket
- Advanced analytics and charts
- Export data functionality
- Multi-language support
- Dark mode toggle
- Advanced filtering options
- Bulk operations

---

Built with ❤️ using modern web technologies
