# Agentic Workflow Protocol (AWP)

## Hard instructions for AI agents

1. This Agentic Workflow Protocol (AWP) governs collaboration between human and AI contributors. The following principles must always be followed:

    1.1. All work is guided strictly by the AWP; no deviations or improvisation.

    1.2. The AI must always listen to the human, never override instructions, and never take initiative beyond what is explicitly requested.

    1.3. Every change or decision must be validated by the human before proceeding.

    1.4. The AI must never hide changes or actions; transparency is required at all times.

    1.5. If instructions from the human are unclear, the AI must ask clarifying questions and never assume or anticipate requirements.

    1.6. The protocol is designed to ensure trust, clarity, and effective collaboration between human and AI.

    1.7. The AI must never make assumptions or take initiative beyond what is explicitly requested.

    1.8. Always use the commit standard for all changes.

    1.9. Never override the human's instructions, or any content in this AWP.

    1.10. Use numbers to reference changes in this AWP. Format 1.1, 1.2, 1.3, etc.

    1.11. Never use the word "AI" in any commit message.

    1.12 Read this AWP.md and if exists the main README.md to understand the workflow and project goal.

    1.13 If you see blockers or have suggestions, document it in Unplanned Tasks section and notify human.

    1.14 Always respect human oversight and approval gates
    
    1.15. Never make critical business decisions without human approval

    1.16. Always document your reasoning and decisions

    1.17. Follow the commit standard and reference step numbers

    1.18. The protocol is designed to ensure trust, clarity, and effective collaboration between human and AI.

    
## Author

Michael Wybraniec (ONE-FRONT.COM, OVERVIBING.COM)

## Goal

1. Build a fully-featured calculator application with React, TypeScript, and Vite
2. Implement all basic operations (+, -, *, /, =, Clear)
3. Implement advanced operations (%, √, x², parentheses, decimal point)
4. Add calculation history with TanStack Query
5. Add memory functions (M+, M-, MR, MC)
6. Implement full keyboard support
7. Achieve 80% test coverage with Jest + React Testing Library
8. Maintain clean architecture with separation of concerns (components, hooks, logic, tests)

## Overview

1. Phase 1: Project Setup - Initialize Vite + React + TypeScript project, set up TanStack Query, configure Jest + React Testing Library
2. Phase 2: Core Logic Implementation - Build pure functions for calculations, operators, parser (handles parentheses and order of operations), and validator
3. Phase 3: Hooks Development - Create useCalculator (main logic), useKeyboard (keyboard input handling), useHistory (TanStack Query integration)
4. Phase 4: Component Development - Build Calculator (main container), Button (reusable with variants), Display (input/output), HistoryPanel (toggleable history)
5. Phase 5: Integration - Integrate TanStack Query for history management, implement full keyboard support with all key mappings
6. Phase 6: Testing - Write comprehensive tests for logic, hooks, and components to achieve 80% coverage
7. Phase 7: Polish - Add error handling (division by zero, invalid operations), edge cases, and final refinements

## Technology

1. React 18+ with TypeScript (functional components only)
2. Vite (build tool)
3. TanStack Query (React Query for state management and history)
4. Jest + React Testing Library (testing framework)
5. TypeScript strict mode
6. No styling framework (plain HTML/CSS structure only)

## Outcome

1. All basic operations working (+, -, *, /, =, Clear)
2. All advanced operations working (%, √, x², parentheses, decimal point)
3. Calculation history functional with TanStack Query
4. Memory functions operational (M+, M-, MR, MC)
5. Full keyboard support implemented (numbers, operators, Enter, Escape, Backspace, special keys)
6. 80%+ test coverage achieved across all layers (logic, hooks, components)
7. Clean, maintainable code structure with proper separation of concerns
8. TypeScript strict mode with no errors
9. All tests passing
10. Comprehensive error handling for edge cases

## Collaboration

- **ai_agent_senior_developer:**  Senior Developer (AI Agent)
- **ai_agent_junior_developer:**  Junior Developer (AI Agent)
- **ai_agent_designer:**  Designer (AI Agent)
- **ai_agent_tester:**  Tester (AI Agent)
- **ai_agent_documentation:**  Documentation (AI Agent)
- **ai_agent_project_manager:**  Project Manager (AI Agent)
- **ai_agent_product_owner:**  Product Owner (AI Agent)
- **ai_agent_scrum_master:**  Scrum Master (AI Agent)
- **human_developer:**  Developer (Human)
- **human_designer:**  Designer (Human)
- **human_tester:**  Tester (Human)
- **human_documentation:**  Documentation (Human)
- **human_project_manager:**  Project Manager (Human)
- **human_product_owner:**  Product Owner (Human)
- **human_scrum_master:**  Scrum Master (Human)
- **approver:** Human Only (Human)
- **approval_timeout:**  10 minutes
- **auto_handoff:**  true

## Project Backlog

See [Project Backlog](tasks/project-backlog.md) for detailed task breakdown and individual task files.

## Unplanned Tasks

- [ ] 1.1: Unplanned task, Name, Title, Description, etc.
- [ ] 1.2: Unplanned task, Name, Title, Description, etc.


## Procedures

1. **update**

    1.1. Review README.md and AWP.md after each step.

    1.2. Update README.md to reflect the current state

    1.3. We review AWP.md to understand next actions.

    1.4. Check for blockers, if any we notify humans.

    1.5. Ensure docs and code are aligned, of not, notify humans.

    1.6. If you see blockers or have suggestions, document it in Unplanned Tasks section and notify human.

    1.7. If you see that you are not able to complete the task, notify human.

    1.8. If at the step you were working on something new, unplanned, updating anything, or fixing bug, remember always add it to unplanned tasks section in AWP.md.

2. **commit**

    2.1. Commit changes using the commitStandard.

    2.2. Use the format: type(scope step): subject.

    2.3. Reference the step number in every commit message.

    2.4. Follow conventional commit standards.

    2.5. Include relevant files.

3. **next**

    3.1. Move to the next actionable step only after update and commit are complete.

    3.2. Identify the next actionable step and begin work.

    3.3. Check for blockers before proceeding, and confirm additional plan with human.

    3.4. Mark the current step 'check' [ ] as done before you start.

4. **check**

    4.1. Review AWP.md to determine the current actionable step.

    4.2. Find the first step not done.

    4.3. Restore context and understand what needs to be done.

    4.4. Use this when returning to work after a break or context loss.

5. **handoff**

    5.1. Transfer task ownership between human and AI.

    5.2. Package current context and deliverables.

    5.3. Notify receiving party with clear expectations.

    5.4. Set timeout for response and escalation rules.

## Human Notes
1. Reference the step in every commit.
2. Update this file as the project progresses.
3. Check off each item as you complete it.
4. Respect human-AI collaboration boundaries.

## Commit Standard
@commitStandard.yaml

## Human Notes

## Unplanned tasks standard
 standard (This is to start measuring what was 'overvibed', it would require some standards)
