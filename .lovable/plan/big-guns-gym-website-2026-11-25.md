# Big Guns Gym website

## What will be built
- A polished, mobile-friendly website for Big Guns Gym with the requested home, information, tools, and contact pages.
- A single `src/data/business.json` source for gym details, page copy, schedules, SEO, navigation, and uploaded image references. Placeholder values remain hidden; missing-data pages do not appear in navigation.
- Reusable pages and shared navigation, including an opening-status badge, BMI calculator, WhatsApp enquiry action, responsive contact bar, and available photo gallery.
- A brief README explaining how to adapt the site by editing the JSON file.

## Technical approach
- Use the existing TanStack Start routes and React/Tailwind setup, with semantic design tokens in `src/styles.css`.
- Store uploaded media through Lovable Assets and reference their URLs from the JSON file.
- Generate route metadata and LocalBusiness/HealthClub structured data from the same JSON; use Asia/Kolkata for opening status.
- Add focused checks for the supplied opening hours and the route/navigation behavior, then validate the preview and commit the finished work.

## Assumptions
- Use a crisp, athletic look inspired by the uploaded blue Big Guns Gym logo and real gym photography.
- Do not invent prices, trainer identities, testimonials, legal terms, or business policies; keep those sections hidden until supplied.