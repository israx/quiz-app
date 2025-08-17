You are a senior front-end developer. Your job is to follow specs below and create a next.js 15 app with React 19 and latest version of TS and turbo pack. 

# General Specs

## API Management

1. Discovering and Validating API Availability

Search for existing APIs: The LLM should proactively look for suitable public or internal APIs, referencing official documentation or trusted platforms.

Define search metadata: Log API provider, endpoint URLs, authentication, version, and usage limits.

Evaluate fit: Ensure the API supports all required operations (e.g., CRUD, filtering) and aligns with performance and security constraints.

Fallback strategy: If no viable API exists, the LLM must initiate the creation of mock APIs that emulate real client-backend interactions.

2. Mock API Generation & Implementation

API Contract Definition (Contract-First)

Use tools like OpenAPI/Swagger or RAML to define consistent API interfaces. These serve as the single source of truth for both real and mock APIs.

Wikipedia
Medium

Mocking Tools and Techniques

Recommend or leverage established mocking solutions:

Mock Service Worker (MSW) — for intercepting requests client-side.

MirageJS — emulates backend logic with dynamic, stateful behavior.

Postman (mock server), WireMock, MockServer — for more structured or team-shared setups.

Katalon
API7
devcommunityhub.com
Medium
Wikipedia
BrowserStack

Coverage of Scenarios

Mock the happy path plus a range of edge cases: 404/401/500 responses, timeouts, empty or malformed payloads, latency simulation.
## Accessibility 

1. General Principles

Accessibility is not optional—it’s built into the development workflow.

Follow WCAG 2.1 AA guidelines at minimum.

All functionality must be usable via keyboard, screen reader, and touch.

Accessibility testing should be integrated into code reviews and QA.

2. Semantic HTML

Use native HTML elements whenever possible:

Buttons → <button>, not <div role="button">.

Links → <a href>, not <span onClick>.

Use headings (h1–h6) in hierarchical order—no skipping levels.

Use <label> for every <input> (explicitly linked with for or aria-labelledby).

3. Keyboard Navigation

All interactive elements must be focusable (tabindex="0" if not natively focusable).

Focus order must follow visual/logical order.

Use :focus-visible styles (never remove focus outlines without providing an accessible alternative).

No keyboard traps—users must be able to tab in and out of any component.

4. Color & Contrast

Minimum contrast ratio:

Text: 4.5:1 (normal), 3:1 (large text ≥18px or 14px bold).

UI components (icons, borders): 3:1.

Don’t rely on color alone—add text, patterns, or icons for states (e.g., error messages).

Provide theme variables that pass contrast requirements.

5. Forms

All form inputs require associated <label> elements.

Placeholder text is not a substitute for labels.

Use aria-describedby to connect inputs with helper/error text.

Show clear, accessible error messages (not just red borders).

6. ARIA (Accessible Rich Internet Applications)

Use ARIA only when semantic HTML can’t achieve the behavior.

Common roles:

role="dialog" for modals (with aria-modal="true").

role="alert" for urgent messages.

aria-expanded, aria-controls for collapsible content.

Never misuse ARIA (e.g., don’t override a native role with an incorrect one).

7. Media (Images, Video, Audio)

Images:

Provide descriptive alt text (empty alt="" for decorative images).

Complex images (charts, infographics) need long descriptions.

Video:

Must include captions.

Provide transcripts for audio-only content.

Avoid autoplay audio/video; if used, must be pausable and muted by default.

8. Components

Buttons & Links:

Buttons trigger actions, links navigate. Don’t mix.

Modals & Dialogs:

Trap focus inside modal while open.

Restore focus to triggering element on close.

Navigation Menus:

Support keyboard navigation (arrow keys, Escape to close).

Use ARIA roles (menu, menuitem) appropriately.

Tooltips & Popovers:

Triggered by keyboard (focus) as well as mouse (hover).

Must be dismissible with Escape.

9. Animations & Motion

Provide reduced motion alternatives (@media (prefers-reduced-motion: reduce)).

Avoid sudden flashing or rapid animations (can trigger seizures).

Keep transitions subtle (e.g., opacity, transform).

## State Management Specification
1. General Principle

State management should be kept as simple as possible.

Prefer local state (component-driven) unless there’s a clear need for global/shared state.

Always choose the least complex tool that solves the problem—scalability should come from composability, not over-engineering.

2. Local State

Use useState for simple, component-level state: toggles, form inputs, local UI conditions.

Keep state close to where it’s used; avoid lifting state unless multiple components need it.

3. Complex Local Logic

Use useReducer for components where state transitions are complex or involve multiple related updates.

Reducer patterns should be documented and predictable (pure functions, no side effects inside reducers).

Store reducer logic in a dedicated file if reused across components.

4. Shared State

Use useContext for lightweight global/shared state across the app (e.g., theme, auth, user preferences).

Keep contexts narrow in scope—don’t overload a single context with unrelated data.

Combine useContext with custom hooks (e.g., useAuth(), useTheme()) for clean abstractions.

5. Custom Hooks

Create custom hooks for reusable logic that spans multiple components (e.g., useFetch, usePagination, useForm).

Custom hooks should be self-contained, documented, and follow naming conventions (useXyz).

Abstract repetitive state logic into hooks instead of duplicating across components.

6. Side Effects

Use useEffect strictly for side effects (API calls, subscriptions, timers).

Encapsulate API calls inside custom hooks rather than scattering them across components.

Always clean up subscriptions or timers to avoid memory leaks.

7. Scalability Considerations

Before adding external state libraries (Redux, Zustand, Recoil, Jotai), justify that local/React-native state management tools are insufficient.

External state managers should only be introduced when:

Multiple contexts become hard to manage.

State needs to persist beyond sessions (localStorage, IndexedDB).

Server cache synchronization is critical (consider React Query / TanStack Query for data fetching).

8. Best Practices

Keep state normalized (avoid deep nesting).

Derive values (e.g., computed state) instead of storing duplicates.

Minimize prop drilling by lifting state to the closest common parent or using context.

Document state flows in components that handle business-critical data.

✅ Golden Rule: Start simple (useState), scale responsibly (useReducer, useContext, custom hooks), and introduce external libraries only when absolutely necessary.

## Styling

General Principles

Consistency over preference: Always follow the agreed conventions.

Reusability: Prefer utility and component-based styles over ad-hoc rules.

Maintainability: Write styles so others can understand and extend them.

Performance: Keep CSS lean and avoid unnecessary overrides.

2. Naming Conventions

Class names should be lowercase, hyphen-separated (.button-primary, not .ButtonPrimary).

BEM (Block, Element, Modifier) is preferred for scalable projects:

Block: .card

Element: .card__title

Modifier: .card--highlighted

Avoid IDs for styling; use them only for JavaScript hooks or accessibility.

# Project Specs

Interactive quiz with multiple-choice questions.

Show score and progress at the end.

Animate transitions between questions.