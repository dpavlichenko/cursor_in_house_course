# Architecture

## 1. Architecture Overview

The application is a React Single Page Application (SPA) built with TypeScript, Vite, and Tailwind CSS. It combines social media, e-commerce, and task management UI patterns into one codebase.

```mermaid
flowchart TB
    subgraph client [Client Layer]
        ReactApp[React SPA]
    end
    
    subgraph features [Feature Modules]
        UserProfile[User Profile]
        ProductCard[Product Card]
        Navbar[Navigation]
        Dashboard[Task Dashboard]
        Settings[Settings Panel]
        TeamDashboard[Team Dashboard]
        Kanban[Kanban Board]
        Feed[Social Feed]
    end
    
    subgraph shared [Shared Layer]
        Contexts[Contexts]
        Types[Types]
        Hooks[Hooks]
        UI[UI Components]
    end
    
    ReactApp --> features
    features --> shared
    features --> features
```

### Tech Stack Rationale

| Technology | Rationale |
|------------|-----------|
| **Vite** | Fast HMR, optimized builds, native ESM |
| **Tailwind CSS** | Utility-first styling, consistent design, dark mode |
| **TypeScript** | Type safety, better tooling, fewer runtime errors |
| **Playwright** | Reliable E2E tests, multi-browser support |

---

## 2. Project Structure

```
src/
├── components/
│   ├── ui/                  # Reusable atoms and primitives
│   │   ├── Avatar.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   └── Button.tsx
│   ├── UserProfile/         # Phase 1
│   │   ├── UserProfile.tsx
│   │   ├── StatItem.tsx
│   │   └── Avatar.tsx
│   ├── ProductCard/         # Phase 1
│   │   ├── ProductCard.tsx
│   │   └── RatingStars.tsx
│   ├── Navbar/              # Phase 1
│   │   ├── Navbar.tsx
│   │   ├── MobileMenu.tsx
│   │   └── UserDropdown.tsx
│   ├── Dashboard/           # Phase 2
│   │   ├── Dashboard.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── TaskCard.tsx
│   │   ├── StatWidget.tsx
│   │   └── DarkModeToggle.tsx
│   ├── Settings/            # Phase 2
│   │   ├── SettingsPanel.tsx
│   │   ├── SettingsTabs.tsx
│   │   └── ToggleSwitch.tsx
│   ├── TeamDashboard/       # Phase 4
│   │   ├── TeamDashboard.tsx
│   │   ├── ProjectOverview.tsx
│   │   ├── TeamMembers.tsx
│   │   ├── ProgressChart.tsx
│   │   ├── ActivityFeed.tsx
│   │   └── QuickActions.tsx
│   ├── Kanban/              # Phase 4
│   │   ├── KanbanBoard.tsx
│   │   ├── BoardColumn.tsx
│   │   └── TaskCard.tsx
│   └── Feed/                # Phase 4
│       ├── Feed.tsx
│       ├── PostCard.tsx
│       ├── CommentSection.tsx
│       └── CreatePost.tsx
├── contexts/
│   ├── ThemeContext.tsx     # Dark/light mode
│   └── UserContext.tsx      # Current user (optional)
├── types/
│   ├── user.ts
│   ├── product.ts
│   ├── dashboard.ts
│   ├── team.ts
│   ├── project.ts
│   └── activity.ts
├── hooks/
│   ├── useTheme.ts
│   └── useMediaQuery.ts
├── utils/
│   └── helpers.ts
├── assets/
├── pages/
│   └── demos/
└── main.tsx

e2e-tests/
├── fixtures/
├── helpers/
├── tests/
└── playwright.config.ts
```

---

## 3. Component Architecture

### Component Hierarchy

```mermaid
flowchart TD
    subgraph pages [Pages]
        DemoPage[Demo Page]
        DashboardPage[Dashboard Page]
    end
    
    subgraph layout [Layout]
        Navbar[Navbar]
        Sidebar[Sidebar]
    end
    
    subgraph feature [Feature Components]
        UserProfile[UserProfile]
        ProductCard[ProductCard]
        TaskCard[TaskCard]
        PostCard[PostCard]
    end
    
    subgraph ui [UI Primitives]
        Avatar[Avatar]
        Badge[Badge]
        Card[Card]
        Button[Button]
    end
    
    DemoPage --> UserProfile
    DemoPage --> ProductCard
    DashboardPage --> Sidebar
    DashboardPage --> TaskCard
    UserProfile --> Avatar
    UserProfile --> Card
    TaskCard --> Badge
    TaskCard --> Card
```

### Shared vs Feature Components

- **Shared (ui/):** Avatar, Badge, Card, Button. Reused across features.
- **Feature:** UserProfile, ProductCard, TaskCard, etc. Encapsulate domain logic.
- **Layout:** Navbar, Sidebar, Header. Provide page structure.

### Props and Event Flow

- **Down:** Props for configuration and data.
- **Up:** Callbacks (e.g. `onFollow`, `onAddToCart`) for user actions.
- **Side:** Context for theme and user when many components need it.

---

## 4. State Management

```mermaid
flowchart LR
    subgraph local [Local State - useState]
        UIState[UI toggles]
        FormState[Form inputs]
    end
    
    subgraph context [Context API]
        ThemeContext[ThemeContext]
        UserContext[UserContext]
    end
    
    subgraph components [Components]
        Dashboard[Dashboard]
        Settings[Settings]
        Navbar[Navbar]
    end
    
    UIState --> Dashboard
    FormState --> Settings
    ThemeContext --> components
    UserContext --> components
```

### Patterns

| Use Case | Pattern | Example |
|----------|---------|---------|
| UI toggles, form inputs | `useState` | Modal open, tab index |
| Theme (dark/light) | `ThemeContext` | `dark` class on `html` |
| Current user | `UserContext` (optional) | Name in header |
| Cross-component events | Props + callbacks | `onTaskComplete` |
| Complex shared state | Not required for Phase 1–4 | — |

---

## 5. Styling Architecture

### Tailwind Usage

- Utility classes for styling
- `dark:` for dark mode (e.g. `bg-white dark:bg-gray-900`)
- Responsive breakpoints: `sm:`, `md:`, `lg:`, `xl:`

### Design Tokens

Configured in `tailwind.config.js`:

- **Colors:** Primary, secondary, background, text
- **Spacing:** 4px base scale
- **Breakpoints:** 640px, 768px, 1024px, 1280px

### Dark Mode

- **Strategy:** `class` on `html` (not `media`)
- **Toggle:** `DarkModeToggle` updates `document.documentElement.classList`
- **Persistence:** `localStorage` key (e.g. `theme`)
- **Fallback:** System preference or default `light`

---

## 6. TypeScript Strategy

### Centralized Types

All shared interfaces live in `src/types/`:

- `user.ts` — User, UserStats
- `product.ts` — Product, Rating
- `dashboard.ts` — Task, TaskStatus, TaskPriority
- `team.ts` — TeamMember, Team
- `project.ts` — Project, ProjectStatus
- `activity.ts` — Activity, ActivityType

### Configuration

- `strict: true` in `tsconfig.json`
- No implicit `any`
- Props interfaces for all components

---

## 7. Testing Strategy

```mermaid
flowchart TB
    subgraph e2e [E2E Tests - Playwright]
        AuthTests[Auth]
        TaskTests[Tasks]
        NavTests[Navigation]
        A11yTests[Accessibility]
        ResponsiveTests[Responsive]
    end
    
    subgraph unit [Unit Tests - Optional]
        Vitest[Vitest]
    end
    
    AuthTests --> RealApp
    TaskTests --> RealApp
    NavTests --> RealApp
    A11yTests --> RealApp
    ResponsiveTests --> RealApp
    Vitest --> Components
    RealApp[Running App]
    Components[Components]
```

### E2E (Playwright)

- **Location:** `e2e-tests/`
- **Fixtures:** Auth and common setup
- **Helpers:** Shared selectors and utilities
- **Scenarios:** Auth, tasks, navigation, accessibility, responsive

### Unit Tests (Optional)

- **Framework:** Vitest
- **Target:** Business logic and complex components

---

## 8. Accessibility and Responsiveness

### Accessibility

- Semantic HTML (nav, main, article, etc.)
- ARIA labels where needed
- Keyboard navigation for interactive elements
- Color contrast meeting WCAG AA
- Focus indicators visible

### Responsiveness

- Mobile-first layout
- Breakpoints: 640px, 768px, 1024px, 1280px
- Touch targets ≥ 44×44px on mobile
- Content scales without horizontal scroll

---

## 9. Build and Deployment

### Vite Build

- **Command:** `npm run build`
- **Output:** `dist/` (static assets)
- **Optimization:** Code splitting, minification, tree-shaking

### Output Structure

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [chunk]-[hash].js
└── ...
```

### Environment Variables

- Prefix: `VITE_` (e.g. `VITE_API_URL`)
- Usage: `import.meta.env.VITE_*`
- `.env` for local config (not committed)
