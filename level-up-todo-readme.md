# Level Up Todo App 🎯

A **productivity-focused todo app** built with **React Native/Expo** and **shadcn/ui-inspired components** for tracking tasks, subtasks, and daily completion streaks.

## 📋 Features Overview

### ✅ Todo Management
- **Hierarchical Tasks**: Main topics with nested subtopics
- **Time Tracking**: Set and track time for each task
- **Drag & Drop**: Reorder tasks and subtasks effortlessly
- **Progress Tracking**: Visual completion indicators

### 📅 Streak Calendar
- **Daily Completion Tracking**: Mark days when all todos are completed
- **Visual Progress**: Opacity-based indicators (full = completed, light = partial)
- **Monthly View**: Calendar grid showing streak patterns
- **Motivation System**: Visual feedback for consistency

### 🎨 Design System
- **shadcn/ui Components**: Consistent, accessible UI components
- **NativeWind**: Tailwind CSS for React Native styling
- **Clean Architecture**: Optimized and maintainable code structure

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **UI Components**: React Native Reusables (shadcn/ui for RN)
- **Styling**: NativeWind (Tailwind CSS)
- **State Management**: React Context + Hooks
- **Drag & Drop**: react-native-draggable-flatlist
- **Calendar**: react-native-calendars
- **Storage**: AsyncStorage for local data persistence

## 📱 App Structure

```
src/
├── components/
│   ├── ui/                    # shadcn/ui components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Calendar.tsx
│   │   └── Input.tsx
│   ├── TodoList.tsx           # Main todo list component
│   ├── TodoItem.tsx           # Individual todo item
│   ├── SubtaskList.tsx        # Nested subtasks
│   ├── StreakCalendar.tsx     # Calendar with streak tracking
│   └── TimeTracker.tsx        # Time management component
├── contexts/
│   ├── TodoContext.tsx        # Todo state management
│   └── StreakContext.tsx      # Streak tracking state
├── hooks/
│   ├── useTodos.tsx           # Todo operations
│   ├── useStreak.tsx          # Streak calculations
│   └── useStorage.tsx         # AsyncStorage operations
├── utils/
│   ├── dateHelpers.ts         # Date manipulation
│   ├── streakCalculations.ts  # Streak logic
│   └── storage.ts             # Data persistence
└── types/
    ├── todo.ts                # Todo interfaces
    └── streak.ts              # Streak interfaces
```

## 🎯 Core Components

### 1. TodoList Component
```typescript
interface TodoListProps {
  todos: Todo[];
  onReorder: (data: Todo[]) => void;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}
```

### 2. StreakCalendar Component  
```typescript
interface StreakCalendarProps {
  completedDates: Date[];
  partialDates: Date[];
  onDatePress: (date: Date) => void;
  currentStreak: number;
}
```

### 3. Todo Data Structure
```typescript
interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  timeAllocated?: number; // minutes
  timeSpent?: number; // minutes
  subtasks: Subtask[];
  createdAt: Date;
  updatedAt: Date;
  priority: 'low' | 'medium' | 'high';
}

interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  parentId: string;
}
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+
- Expo CLI
- React Native development environment

### Step 1: Project Initialization
```bash
# Create new Expo app
npx create-expo-app@latest level-up-todo --template blank-typescript

# Navigate to project
cd level-up-todo
```

### Step 2: Install Dependencies
```bash
# Core dependencies
npm install react-native-reusables nativewind
npm install react-native-draggable-flatlist
npm install react-native-calendars
npm install @react-native-async-storage/async-storage
npm install react-native-gesture-handler
npm install react-native-svg

# Development dependencies  
npm install --save-dev tailwindcss @types/react-native
```

### Step 3: Configure NativeWind
```bash
# Initialize Tailwind
npx tailwindcss init

# Configure tailwind.config.js
```

### Step 4: Setup React Native Reusables
```bash
# Initialize shadcn/ui components
npx react-native-reusables@latest init

# Add required components
npx react-native-reusables@latest add button
npx react-native-reusables@latest add card  
npx react-native-reusables@latest add input
npx react-native-reusables@latest add calendar
```

## 📋 Development Tasks

### Phase 1: Foundation Setup ✅
1. **Project Setup**
   - [x] Initialize Expo project
   - [x] Configure NativeWind + Tailwind
   - [x] Setup React Native Reusables
   - [x] Configure gesture handler

2. **Basic UI Components**
   - [x] Create base shadcn/ui components
   - [x] Setup theme and styling system
   - [x] Create reusable layout components

### Phase 2: Todo Management ✅
3. **Todo Core Features**
   - [x] Implement Todo context and state management
   - [x] Create TodoList component with drag & drop
   - [x] Build TodoItem with completion toggle
   - [x] Add subtask functionality
   - [x] Implement time tracking features

4. **Data Persistence**
   - [x] Setup AsyncStorage integration
   - [x] Implement data loading/saving
   - [x] Add offline-first architecture
   - [x] Create backup/restore functionality

### Phase 3: Streak Calendar 🔄  
5. **Calendar Integration**
   - [ ] Setup react-native-calendars
   - [ ] Create StreakCalendar component
   - [ ] Implement completion tracking logic
   - [ ] Add opacity-based progress indicators

6. **Streak Logic**
   - [ ] Calculate daily completion rates
   - [ ] Implement streak counting algorithms
   - [ ] Add visual feedback for achievements
   - [ ] Create streak statistics display

### Phase 4: Polish & Optimization ⏳
7. **Performance Optimization**
   - [ ] Optimize re-renders with React.memo
   - [ ] Implement lazy loading for large lists
   - [ ] Add smooth animations
   - [ ] Optimize bundle size

8. **User Experience**
   - [ ] Add haptic feedback
   - [ ] Implement pull-to-refresh
   - [ ] Add empty states and loading indicators
   - [ ] Create onboarding flow

### Phase 5: Advanced Features ⏳
9. **Enhanced Functionality**
   - [ ] Add categories and tags
   - [ ] Implement search and filtering
   - [ ] Add task templates
   - [ ] Create achievement system

10. **Export & Sharing**
    - [ ] Add data export functionality
    - [ ] Implement sharing capabilities
    - [ ] Create progress reports
    - [ ] Add calendar integration

## 🎨 Design Guidelines

### Color Scheme
```typescript
const colors = {
  primary: '#6366f1',      // Indigo
  success: '#10b981',      // Emerald  
  warning: '#f59e0b',      // Amber
  danger: '#ef4444',       // Red
  muted: '#6b7280',        // Gray
  background: '#ffffff',   // White
  surface: '#f9fafb',      // Light gray
}
```

### Typography
```typescript
const typography = {
  h1: 'text-3xl font-bold',
  h2: 'text-2xl font-semibold', 
  h3: 'text-xl font-medium',
  body: 'text-base',
  caption: 'text-sm text-muted',
}
```

## 📊 Data Flow Architecture

### State Management Pattern
```
TodoContext (Global State)
    ↓
TodoList (Component State)  
    ↓
TodoItem (Local State)
    ↓
AsyncStorage (Persistence)
```

### Streak Calculation Logic
```typescript
// Daily completion calculation
const calculateDayCompletion = (todos: Todo[], date: Date) => {
  const todosForDate = getTodosForDate(todos, date);
  const completedCount = todosForDate.filter(t => t.completed).length;
  return completedCount / todosForDate.length;
};

// Streak counting
const calculateStreak = (completionData: DayCompletion[]) => {
  // Implementation for consecutive day streaks
};
```

## 🧪 Testing Strategy

### Unit Tests
- Todo operations (CRUD)
- Streak calculations  
- Date utilities
- Storage operations

### Integration Tests
- Todo list functionality
- Calendar integration
- Data persistence
- Context interactions

### E2E Tests
- Complete user workflows
- Data integrity
- Performance benchmarks

## 🚀 Deployment

### Development
```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android  
npm run android
```

### Production Build
```bash
# Create production build
eas build --platform all

# Submit to app stores
eas submit
```

## 📈 Performance Metrics

### Key Performance Indicators
- **App Launch Time**: < 3 seconds
- **List Scroll Performance**: 60 FPS
- **Data Load Time**: < 1 second
- **Memory Usage**: < 150MB
- **Bundle Size**: < 25MB

### Optimization Techniques
- React.memo for component optimization
- FlatList virtualization for large datasets
- Image optimization and lazy loading
- Efficient state updates with useCallback

## 🔒 Data Privacy & Security

### Local Storage
- All data stored locally on device
- No cloud synchronization by default
- User-controlled data export/import

### Privacy Features
- No telemetry or analytics
- No external API calls
- Transparent data handling

## 🛣 Roadmap

### v1.0 - Core Features
- [x] Basic todo management
- [x] Drag & drop reordering
- [x] Streak calendar
- [x] Local storage

### v1.1 - Enhanced UX
- [ ] Dark mode support
- [ ] Custom themes
- [ ] Widget support
- [ ] Notifications

### v1.2 - Advanced Features  
- [ ] Cloud backup
- [ ] Team collaboration
- [ ] Advanced analytics
- [ ] API integrations

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Clone your fork
3. Install dependencies
4. Create feature branch
5. Make changes
6. Submit pull request

### Code Standards
- TypeScript strict mode
- ESLint + Prettier
- Conventional commits
- Component documentation

## 📄 License

MIT License - Feel free to use this project as a foundation for your own productivity apps.

---

**Ready to level up your productivity? Let's build something amazing! 🚀**

*This README provides a comprehensive guide for building a production-ready todo app with streak tracking. Each phase is designed to be implementable by AI agents with clear, actionable tasks.*