# Project Overview

## Confirmed State

- The repository is named `studyapp`.
- The application is an AP Biology flashcard website for about 15 students, intended to run in Chrome without student installs.
- The priority is fast conversion of typed notes into cards using `Term: definition` parsing. No AI is permitted in the site.
- The agreed plan is saved in [plan.md](../plan.md). It uses HTML, CSS, JavaScript, Vite, and Firebase.
- Anyone can study published decks. Approved creators use email/password accounts and edit only their own decks.
- Initial scaffolding exists, including `package.json`, `index.html`, `src/cards.js`, `src/firebase.js`, `src/demo.js`, and Firebase, ESLint, and Playwright configuration. A dependency lockfile exists.
- Code kept: the partial implementation and [plan.md](../plan.md) are preserved in commit `d73095e` (`Initial flashcard app scaffold, parser, and plan`).
- Implementation is incomplete and paused at the user's request. No deployment or successful full validation has been confirmed. Do not resume coding without a new instruction.
- Scripts have been declared, but their presence does not mean their corresponding features or tests are complete.

## Open Questions

- Firebase project configuration and approved creator user IDs still need to be supplied before live use.
- Dependency installation and all required checks need verification when implementation resumes.

## Maintaining This File

Replace these initial observations as implementation progresses. Record accepted decisions and link to the relevant source or configuration files so future sessions can verify the current state.
