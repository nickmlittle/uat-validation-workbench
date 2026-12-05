# Development principles

- Keep the workbench standalone and runnable on a developer machine.
- Use HTML, CSS, and JavaScript. Keep dependencies and tooling minimal.
- Use synthetic financial risk data only. Never add credentials, external API dependencies, or proprietary data.
- Wait for the product specification before choosing an application architecture, interaction model, or visual design.
- Avoid placeholder product UI and speculative abstractions.
- Keep code and documentation clear, focused, and easy to replace as requirements become known.

## Visual verification

- Run the local development server and verify the relevant page in a real browser at desktop size after UI changes.
- Check the browser console and terminal for errors.
- Capture a screenshot for visual comparison when reviewing a UI change; save evidence under an ignored output location such as `screenshots/` or `test-results/`.
- Do not treat a successful build or server response as visual verification.
