# Phase 4

## Objectives

1. Integrate multiple components into cohesive views
2. Implement state management across components
3. Build complex, production-ready interfaces
4. Apply best practices for maintainable code

## Step 1: Team Collaboration Dashboard

### Prompt to use

```
Build a complete task management dashboard for a team collaboration tool. 
Include a project overview, team member avatars, task progress charts, 
recent activity feed, and quick action buttons. Integrate all components 
into a cohesive interface with proper state management and responsive design.
```

### What CursorAI will generate

#### Component Architecture

```
src/
├── components/
│   ├── TeamDashboard/
│   │   ├── ProjectOverview.tsx
│   │   ├── TeamMembers.tsx
│   │   ├── ProgressChart.tsx
│   │   ├── ActivityFeed.tsx
│   │   ├── QuickActions.tsx
│   │   ├── ProjectCard.tsx
│   │   └── TeamDashboard.tsx
│   ├── shared/
│   │   ├── Avatar.tsx
│   │   ├── Badge.tsx
│   │   └── Card.tsx
│   └── types/
│       ├── team.ts
│       ├── project.ts
│       └── activity.ts
```

#### Key Features

**Project Overview**

- Real-time metrics display
- Progress indicators
- Status badges
- Trend indicators

**Team Members Section**

- Team member avatars
- Online status indicators
- Role badges
- Quick contact actions

**Progress Charts**

- Task completion visualization
- Project milestones
- Timeline view

**Activity Feed**

- Recent team activities
- Timestamp display
- Activity type icons
- User attribution

**Quick Actions**

- Create new task
- Add team member
- Generate report
- Schedule meeting

#### State Management Patterns

- Local state with `useState` for UI interactions
- Context API for shared state (theme, user)
- Props drilling for component communication
- Event handlers for user interactions

#### Integration Points

- When task is completed → Update stats + Progress chart + Activity feed
- When team member added → Update team section + Activity feed
- Theme toggle → Update all components

## Step 2: Build a Project Management Board

### Objective

Create a Kanban-style board with drag-and-drop functionality placeholders.

### Suggested Prompt

```
Create a Kanban board component with columns for Todo, In Progress, and Done. 
Include task cards with assignees, due dates, and priority labels. Add placeholders 
for drag-and-drop functionality. Use TypeScript and Tailwind CSS with dark mode support.
```

### Components to Build

- KanbanBoard.tsx
- BoardColumn.tsx
- TaskCard.tsx
- AddTaskModal.tsx (placeholder)

### Features

- Multiple board columns
- Task cards with metadata
- Add new task functionality
- Drag-and-drop placeholders
- Filter and search

### Advanced Challenge

- Implement actual drag-and-drop with a library
- Add task editing modal
- Save state to localStorage
- Add task assignment feature

## Step 3: Create a Social Media Feed

### Objective

Build a comprehensive social media feed with posts, comments, and interactions.

### Suggested Prompt

```
Create a social media feed component with post cards showing user info,
content, images, like/comment/share buttons, and comment threads. Include
infinite scroll placeholder and post creation form. Use modern design with
Tailwind CSS.
```

### Components

- Feed.tsx
- PostCard.tsx
- CommentSection.tsx
- CreatePost.tsx
- UserAvatar.tsx

### Interactions

- Like/unlike posts
- Comment on posts
- Share functionality placeholder
- Create new posts
