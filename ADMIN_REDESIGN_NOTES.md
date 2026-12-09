# Zentrix Admin redesign

This is a presentation-focused redesign of the existing Zentrix administration frontend.

## Visual direction
- Deep navy operations sidebar with restrained blue and gold accents.
- Bright, calm workspace surfaces with clearer page hierarchy.
- More legible tables, search controls, data panels, and edit forms.
- A redesigned secure admin sign-in layout.
- Responsive desktop, tablet, and mobile navigation layouts.

## Behaviour and integration
- Existing React screens, route paths, Redux actions/reducers, API requests, form fields, validation, and transaction/account/user operations are retained.
- The sidebar now highlights the current route (including nested detail routes); it continues to navigate to the same existing paths.
- No runtime dependency or backend change was introduced.

## Updated files
- `src/admin-redesign.css` — complete shared visual layer.
- `src/component/adminscreencomp/sidebar.js` — current-route visual state only; existing destinations and navigation remain unchanged.
- The archive also contains the matching nested `admin/` project copy, updated in the same way.

## Run
```bash
npm install
npm start
```

A production build should be run in the deployment environment after installing the project's locked dependencies.
