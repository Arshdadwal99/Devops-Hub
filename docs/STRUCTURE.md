# DevOps Hub — Structure, Flow & Design

## Pages
1. Login / Signup — email + Google
2. Dashboard — health cards, recent deployments, live activity, cost summary
3. Repositories — GitHub repo list, search, Deploy button
4. Deploy — repo → instance/region/env settings → Cost Guard estimate → Deploy with live logs
5. Deployments — history, live logs, restart, rollback
6. AWS Infrastructure — EC2 Manager, S3 Browser, CloudWatch graphs, Cost Dashboard
7. Deployment Doctor — failed-deploy explanation in simple English + one-click auto-fix
8. Settings — GitHub, AWS keys, Jenkins (optional), notifications

## Flow
Login → Connect GitHub + AWS → Pick repository → Deploy to EC2 with Docker
→ Live logs → Success URL → Monitor / Restart / Rollback.
If deployment fails → Deployment Doctor explains and offers auto-fix.
Cost Guard warns before deploy and protects from surprise bills.
Jenkins is optional; core deploy works without it.

## Design system (new, replaces old design)
- Dark glass theme: deep navy background, cyan→emerald gradient accents
- Glass cards: translucent white, soft border, blur, rounded-2xl
- Typography: Space Grotesk headings, Manrope body
- Status pills: green success, amber warning, red failure, cyan running
- Sidebar: glass, gradient active item; primary buttons gradient with glow shadow
- Consistent spacing, hover lift on cards, smooth transitions

## Design reference: vavensoft.com (Arsh, 2026-12-21)
Arsh shared https://vavensoft.com/ as the design/animation reference and
asked for the same colour combination. He found earlier dark-glow concepts
"too over". Final direction: light, calm, professional.
- Colours: off-white #F7F9FC background, white cards, near-black #0B1220
  text/buttons, azure blue #0B76E1 accent, soft blue #E8F2FD highlights,
  grey #64748B secondary text, green/red only for status.
- Pill buttons: black primary (hover fills blue, arrow nudges), outlined secondary.
- Flat cards, thin borders, minimal shadow, generous white space.
- Animations (smooth ease-out, no bounce): gentle fade+rise on page/section
  load, nav underline grows on hover, buttons black→blue 200ms, accordion
  expand/collapse, progress bars filling, live log/checklist ticks one by one,
  deployment stages auto-advance with segmented progress, numbers/cards settle
  quickly. No custom cursor, no magnetic buttons, no heavy glow.
