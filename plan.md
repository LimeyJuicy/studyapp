# AP Biology Flashcard Website

## Status

This is the agreed implementation plan. Implementation began but was paused at the user's request. Initial project, parser, Firebase, and configuration files exist. The application is incomplete, has not been fully tested, and has not been deployed. Saving this plan does not resume implementation.

## Summary

Build a Chrome website for about 15 students using HTML, CSS, JavaScript, and Firebase. Students install nothing.

The main workflow is **paste notes → preview cards → edit → publish**. Card creation uses predictable JavaScript rules, with no AI.

Anyone can study published decks. Approved creators sign in with email and password and can edit only their own decks. Use Firebase Authentication and Firestore Security Rules to enforce access.

## Core Experience

- **Deck library:** Show deck titles, AP Bio unit labels, and card counts. Let visitors open a deck or copy its study link.
- **Creator access:** Provide registration, email verification, sign-in, sign-out, and password reset. The project owner approves creators by adding their Firebase user IDs to a protected allowlist through the Firebase console. No administration screen in this release.
- **Card import:** Accept one `Term: definition` entry per line. Split at the first colon, preserve later colons, trim surrounding whitespace, and ignore blank lines.
- **Editable preview:** Put the term on the front and definition on the back. Flag lines missing a colon, term, or definition. Let creators correct, add, or remove cards before publishing.
- **Publishing:** Require a title and at least one valid card. Publishing makes the deck publicly readable. Keep preview content in the browser until publishing succeeds.
- **Editing:** Owners can update or delete their decks. Confirm deletion. Show clear save errors and preserve unsaved work when a request fails.
- **Studying:** Provide flip, next, previous, shuffle, and card-position controls. Moving to another card always shows its front. Include keyboard controls and usable phone layouts.

## Implementation

- Use vanilla JavaScript modules with Vite for local development and production builds.
- Use Firebase Hosting, Authentication, and Cloud Firestore. Start on the Spark plan and stay within its no-cost usage limits.
- Store deck metadata separately from ordered card records. Metadata includes title, optional unit label, owner ID, card count, and timestamps. Each card contains front text, back text, and position.
- Limit decks to 100 cards, titles to 120 characters, and each card side to 2,000 characters. Save deck changes atomically.
- Enforce creator approval, verified email, ownership, and field validation in Firestore rules. Allow public deck reading, protect the approval list, and prevent ownership changes.
- Render notes and cards as plain text to prevent pasted HTML from running.
- Add documented development, build, lint, and test commands, a dependency lockfile, and setup instructions.
- Update the context map and project notes with confirmed architecture, commands, decisions, and deployment steps.

## Validation and Two-Week Schedule

1. **Days 1–3:** Set up the project, implement parsing and preview editing, and test with the user's actual notes.
2. **Days 4–7:** Add accounts, creator approval, deck storage, sharing, and permission tests.
3. **Days 8–10:** Build study controls, keyboard support, and responsive layouts.
4. **Days 11–14:** Pilot with classmates, fix problems, and deploy.

Test parsing with extra colons, blank lines, missing values, duplicates, and oversized input. Use the Firebase Emulator to verify anonymous reading, rejected unapproved writes, owner editing, and blocked edits by other creators. Test the complete publish-and-study workflow in Chrome, including failed saves and direct deck links.

Success means the user can turn 20 correctly formatted note lines into 20 editable cards in one paste, publish them, and have a classmate study through a link without signing in.

## Agreed Boundaries

No AI, paragraph interpretation, PDF import, images, quizzes, saved study progress, or spaced repetition in the first release. Biology accuracy remains the creator's responsibility. Public decks must contain material the creators are comfortable sharing openly.

## Reference Documentation

- [Firebase Security Rules](https://firebase.google.com/docs/rules/get-started)
- [Firebase pricing plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans)

