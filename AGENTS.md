# Repository Guidelines

## Project Structure & Module Organization

This repository is currently an empty project scaffold. No application code, tests, assets, or dependency manifests have been added. Keep the root focused on project configuration and documentation as implementation begins.

When introducing the application, organize source code in `src/`, automated tests in `tests/` or alongside the modules they exercise, and static assets in `public/` or `assets/`, according to the chosen framework. Document the actual layout in `README.md` once established.

## Build, Test, and Development Commands

No build system, package manager, or development commands are configured yet. Do not assume commands such as `npm test` or `npm run build` exist.

When adding tooling, provide documented commands for local development, production builds, linting, and tests. Commit the appropriate dependency lockfile and specify required runtime versions and setup steps in `README.md`.

## Coding Style & Naming Conventions

No language, formatter, or linting standard has been selected. Follow the chosen language's conventions and configure formatting and linting with the first implementation. Use consistent indentation within each file, descriptive names, and focused modules. Avoid unrelated formatting changes.

## Testing Guidelines

No testing framework or coverage threshold exists yet. Add tests for new behavior and bug fixes when application code is introduced. Use descriptive test names that state the expected behavior, and follow the selected framework's file naming convention. Document how contributors can run the suite.

## Commit & Pull Request Guidelines

There is no commit history from which to infer conventions. Use concise, imperative commit subjects, such as `Add study session model`, and keep commits focused.

Pull requests should describe the change, its purpose, and validation performed. Link relevant issues and include screenshots for visible interface changes. Explain any setup changes or checks that could not be run.

## Security & Configuration

Never commit credentials or local secrets. If environment variables become necessary, document their names in an example configuration file containing placeholder values and ignore local configuration files.

## Collaboration & Communication

- Fact-check the user's factual claims against reliable evidence. Clearly explain when a claim is wrong and provide supporting evidence. If a claim cannot be verified, say so and distinguish facts from uncertainty.
- Be candid and respectful. Do not agree just to please the user or offer empty praise.
- When a decision is risky or an alternative deserves consideration, explain the concrete tradeoffs and provide recommendations or suggestions.
- When proceeding would require an assumption, ask one question at a time and wait for the user's approval, denial, or input before proceeding with work that depends on the answer. Offer clear options and a recommendation when helpful. Do not treat silence as approval.
- Use plain language that a twelfth-grade high school student can understand. Explain necessary technical terms, keep responses clear, and do not use em dashes.

## Project Context & Session Startup

- At the start of each new Codex session, read `context/README.md`, the context map, then read the files relevant to the task before starting work.
- Keep application knowledge in Markdown files under `context/`. Record confirmed discoveries, architecture, setup steps, and accepted decisions as the project develops. Label unresolved questions clearly instead of presenting assumptions as facts.
- Update the relevant context files whenever new knowledge is confirmed or existing information changes. Include evidence such as file paths or verification commands when useful, and replace outdated information.
- Maintain `context/README.md` as a context map with links and brief descriptions for each context file. Update it whenever files are added, renamed, or removed.
- Keep context concise and useful across sessions. Do not store credentials, secrets, or unnecessary personal information.
