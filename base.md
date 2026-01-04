# Calculator Project - Base Requirements

## Project Overview
A fully-featured calculator application built with React, TypeScript, and Vite using functional components and modern React patterns.

## Technology Stack
- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **State Management**: TanStack Query (React Query)
- **Testing**: Jest + React Testing Library
- **Test Coverage**: 80% minimum
- **Styling**: None (plain HTML/CSS structure only)

## Features

### Basic Operations
- Addition (+)
- Subtraction (-)
- Multiplication (*)
- Division (/)
- Equals (=)
- Clear (C / AC)

### Advanced Operations
- Percentage (%)
- Square Root (√)
- Square (x²)
- Parentheses support
- Decimal point (.)

### Additional Features
- Calculation history (view previous calculations)
- Memory functions (M+, M-, MR, MC)
- Keyboard support (full keyboard input)
- Error handling (division by zero, invalid operations)

## Project Structure

```
calculator/
├── src/
│   ├── components/          # UI Components
│   │   ├── Calculator.tsx   # Main calculator container
│   │   ├── Button.tsx       # Reusable button component
│   │   ├── Display.tsx      # Display/output component
│   │   ├── HistoryPanel.tsx # History display component
│   │   └── index.ts         # Component exports
│   │
│   ├── hooks/               # Custom React Hooks
│   │   ├── useCalculator.ts # Main calculator logic hook
│   │   ├── useKeyboard.ts   # Keyboard input handling
│   │   ├── useHistory.ts    # Calculation history management
│   │   └── index.ts         # Hook exports
│   │
│   ├── logic/               # Business Logic (Pure Functions)
│   │   ├── calculator.ts    # Core calculation functions
│   │   ├── operators.ts     # Operator definitions and mappings
│   │   ├── parser.ts        # Expression parsing logic
│   │   ├── validator.ts     # Input validation
│   │   └── index.ts         # Logic exports
│   │
│   ├── types/               # TypeScript Type Definitions
│   │   ├── calculator.ts    # Calculator-related types
│   │   └── index.ts         # Type exports
│   │
│   ├── utils/               # Utility Functions
│   │   ├── format.ts        # Number formatting utilities
│   │   └── index.ts         # Utility exports
│   │
│   ├── __tests__/           # Test Files
│   │   ├── components/      # Component tests
│   │   ├── hooks/           # Hook tests
│   │   ├── logic/           # Logic tests
│   │   └── utils/           # Utility tests
│   │
│   ├── App.tsx              # Root component
│   └── main.tsx             # Application entry point
│
├── public/                  # Static assets
├── package.json
├── tsconfig.json
├── vite.config.ts
├── jest.config.js
└── base.md                  # This file
```

## Component Architecture

### Components
- **Calculator.tsx**: Main container, orchestrates all calculator functionality
- **Button.tsx**: Reusable button component with type variants (number, operator, function, etc.)
- **Display.tsx**: Shows current input and result
- **HistoryPanel.tsx**: Displays calculation history (toggleable)

### Hooks
- **useCalculator**: Manages calculator state, operations, and calculations
- **useKeyboard**: Handles keyboard input mapping and event listeners
- **useHistory**: Manages calculation history using TanStack Query

### Logic Layer
- **calculator.ts**: Pure functions for mathematical operations
- **operators.ts**: Operator definitions, precedence, and evaluation
- **parser.ts**: Expression parsing (handles parentheses, order of operations)
- **validator.ts**: Input validation and error checking

## State Management Strategy

### TanStack Query Usage
- **History Storage**: Use TanStack Query for managing calculation history
- **Caching**: Cache recent calculations
- **Persistence**: Consider localStorage integration for history persistence

### Local State
- Current input/display value
- Current operation state
- Memory value
- UI state (history panel visibility, etc.)

## Testing Requirements

### Test Coverage (80% minimum)
- **Logic Tests**: All calculation functions, operators, parser, validator
- **Hook Tests**: useCalculator, useKeyboard, useHistory
- **Component Tests**: All components with user interaction scenarios
- **Integration Tests**: Full calculator workflows

### Testing Tools
- Jest for test runner
- React Testing Library for component testing
- Coverage reporting with jest --coverage

## Keyboard Support

### Key Mappings
- Numbers: 0-9
- Operators: +, -, *, /
- Enter/Return: Equals
- Escape: Clear
- Backspace: Delete last digit
- Period/Dot: Decimal point
- Parentheses: ( and )
- Special: % for percentage, r for square root, ^ for square

## Development Guidelines

### Code Style
- Functional components only (no class components)
- TypeScript strict mode enabled
- ESLint + Prettier for code formatting
- Meaningful variable and function names

### Best Practices
- Separation of concerns (UI, logic, state)
- Pure functions for calculations
- Comprehensive error handling
- Accessible HTML structure (semantic HTML, ARIA labels)

## Next Steps
1. Initialize Vite + React + TypeScript project
2. Set up TanStack Query
3. Configure Jest + React Testing Library
4. Create folder structure
5. Implement core logic layer
6. Build components
7. Add hooks
8. Implement keyboard support
9. Add tests to reach 80% coverage
10. Final polish and error handling

