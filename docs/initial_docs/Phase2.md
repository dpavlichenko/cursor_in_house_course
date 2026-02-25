# Phase 2

## Objectives

1. Create complex layouts with Tailwind CSS
2. Implement dark mode support
3. Build responsive dashboards with multiple components
4. Use Tailwind utilities for animations and transitions

## Step 1: Building a Task Management Dashboard

### Prompt to use

```
Create a responsive dashboard for a task management application. Include a 
sidebar navigation, main content area with task cards, statistics widgets, 
and a header with user menu. Use Tailwind CSS for styling with proper 
responsive breakpoints, dark mode support, and accessibility features.
```

### What CursorAI will generate

#### Component Structure

```
src/
├── components/
│   ├── Dashboard/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── TaskCard.tsx
│   │   ├── StatWidget.tsx
│   │   ├── DarkModeToggle.tsx
│   │   └── Dashboard.tsx
│   └── types/
│       └── dashboard.ts
```

#### Key Features

- **Sidebar Navigation:** Collapsible on mobile, fixed on desktop
- **Header:** User menu dropdown, notifications
- **Task Cards:** Color-coded priorities, status indicators
- **Statistics Widgets:** Real-time metrics display
- **Dark Mode Toggle:** Smooth theme transitions

#### Dark Mode Implementation

- Tailwind's `dark:` utility classes
- Theme switching with localStorage persistence
- Smooth color transitions
- Proper contrast ratios for accessibility

#### Responsive Breakpoints

- **Mobile (< 640px):** Stacked layout, hamburger menu
- **Tablet (640px – 1024px):** Side-by-side with condensed sidebar
- **Desktop (> 1024px):** Full layout with expanded sidebar

## Step 2: Build a Settings Panel

### Objective

Create a comprehensive settings panel with multiple tabs and form inputs.

### Suggested Prompt

```
Create a settings panel component with tabs for Profile, Notifications, Privacy, 
and Appearance. Include form inputs, toggle switches, dropdowns, and save buttons. 
Use Tailwind CSS with dark mode support. Make it responsive and accessible.
```

### Components to build

- SettingsPanel.tsx
- SettingsTabs.tsx
- ToggleSwitch.tsx
- Form input components

### Features to implement

- Tab navigation
- Form validation placeholders
- Dark mode support
- Responsive layout
- Save/Cancel actions

## Step 3: Create a Data Visualization Dashboard

### Objective

Build a dashboard with charts and data visualization components.

### Suggested Prompt

```
Create a data analytics dashboard with chart placeholders, KPI cards, and data 
tables. Include filter controls and date range selectors. Use Tailwind CSS for 
styling with a modern, professional design. Support dark mode.
```

### Additional functionality

- Add mock chart components (use placeholders for actual charts)
- Implement filter functionality
- Create responsive grid layouts
- Add loading states
