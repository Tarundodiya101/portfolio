# Architecture rules
- Use semantic HSL tokens for the light/dark portfolio themes through the class-based next-themes provider; dark is the default, and every motion effect must respect reduced-motion preferences.
- Store contact requests through the validated, rate-limited submit-inquiry function; anonymous visitors must never read submitted personal information.
- Keep admin roles in protected user_roles, and validate sessions with getUser before loading the inbox; client display guards never replace database policies.
- Grant the owner role only after the configured owner's email is verified; never trust user-editable metadata for privileges.
- Build project thumbnails as data-driven UI summaries; use project-scoped asset pointers for actual media, and never present an illustration as a live website screenshot.
- Construct Three.js scene nodes with createElement rather than tagged JSX; editor data attributes are interpreted as nested Three.js properties and crash the renderer.
