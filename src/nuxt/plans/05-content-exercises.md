# Phase 5: Content & Exercises (Parts 1-7)

## Overview

This phase focuses on creating the deep coverage curriculum content for Parts 1-7. Each part includes 3-5 lessons with theory, demos, and hands-on exercises.

---

## Parts to Implement

| Part | Title | Lessons | Pokemon Features |
|------|-------|---------|-----------------|
| 1 | Sources Panel | 3-5 | Pokemon search, list loading, file navigation |
| 2 | Breakpoints | 3-5 | Type filter, stat calculation, DOM updates |
| 3 | Stepping | 3-5 | Damage calculator, evolution chain lookup |
| 4 | Call Stack | 3-5 | Fetch chain, team validation, async traces |
| 5 | Scope & Watch | 3-5 | Object inspection, stat modification |
| 6 | Console | 3-5 | Live expressions, utilities ($0, copy, table) |
| 7 | Exceptions | 3-5 | API errors, try-catch, stack traces |

---

## What Each Lesson Contains

1. **Theory Content** - Vue component with explanation of the DevTools concept
2. **Demo Component** - Interactive Pokemon feature demonstrating the concept
3. **Exercise** - Hands-on debugging challenge with:
   - Bug toggle system
   - Progressive hints
   - Solution reveal

---

## Files to Create

- `src/nuxt/data/curriculum.ts` - Full curriculum structure
- `src/nuxt/data/bugs/part-{1-7}.ts` - Bug definitions for each part
- `src/nuxt/app/pages/part-{1-7}/` - Vue lesson pages with Theory/Demo/Exercise tabs
- Demo and exercise components for each lesson

---

## Implementation Notes

- Define curriculum structure in `data/curriculum.ts`
- Create bug definitions that can be toggled on/off
- Write theory content as Vue components in lesson pages
- Build interactive demo components using Pokemon data
- Design exercises that teach specific DevTools skills
