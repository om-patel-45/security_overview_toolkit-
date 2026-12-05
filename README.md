SENTINELLAB — CYBERSECURITY PORTFOLIO FRONT-END

Run locally
1. Extract this folder.
2. Open it in Visual Studio Code.
3. Open index.html with Live Server (recommended), or open index.html in a browser.
4. No npm install, backend, API key, or build step is required.

Files
- index.html  Semantic page structure and accessible forms/table.
- style.css   Responsive dashboard layout, theme variables, components and breakpoints.
- script.js   Threat feed rendering, search/filter, IOC lookup, password demo, CSV export, theme persistence and mobile navigation.

Project concept
A Security Operations Center (SOC) dashboard called SentinelLab. It demonstrates a front-end interface a junior cybersecurity analyst might use to review alerts and basic security posture.

Important limitations
- Every alert, metric, chart and indicator is fictional sample data.
- IOC lookup checks only the six hard-coded demo records. It is not a reputation service.
- The password checker runs in the browser and is an educational heuristic, not a full password audit. Never type a real password into a demo page.
- No port scanning, exploitation, network requests, authentication or real security monitoring is performed.

Skills demonstrated
HTML: semantic header/nav/main/section/article/footer, headings, table, forms, labels, inputs, buttons, meta viewport and accessible names.
CSS: custom properties, box model, Grid, Flexbox, pseudo-classes, transitions, responsive media queries and dark/light theme styling.
JavaScript: const/let, arrays/objects, filter/find/forEach, functions, DOM selection and creation, textContent, event listeners, form handling, Blob download, localStorage and classList.

Suggested portfolio upgrades
1. Replace the demo feed with a trusted threat-intelligence API through a small backend (never expose private API keys in front-end JavaScript).
2. Add a real backend, authentication and role-based authorization.
3. Add unit tests and document security decisions.
4. Publish the static demo with GitHub Pages and link the repository in your portfolio.
