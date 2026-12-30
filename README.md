# Charan Kumar | Portfolio

A React and TypeScript portfolio for projects, skills, educational videos and technical notes.

- [Live website](https://charankumar.com)
- [GitHub repository](https://github.com/ethyne2666/ethyne2666-2nd-year-profile-website)
- [YouTube channel](https://www.youtube.com/@charankumar-c1c/videos)

## Features

- Responsive portfolio with section navigation and an interactive playground
- Project and skills sections, contact form and social links
- YouTube topic discovery and a link to the channel’s videos
- Technical blog with individual article routes
- Privacy Policy and Terms of Use pages
- Google AdSense verification script and root-level ads.txt

## Local development

Install Node.js 20 or newer and npm, then run

```sh
npm ci
npm run dev
```

Open http://localhost:5173. To check a production build, run

```sh
npm run build
npm run preview
```

Vite outputs the production site to `dist/`. The contact form uses the existing backend configuration. Set `VITE_API_BASE_URL` to the deployed contact backend URL when building if that service is available. Without it, use the email link for contact.

## AdSense setup

The supplied publisher script is in the head of `index.html`. The publisher declaration is in `public/ads.txt` and is copied to the root of the build. The static policy pages contain no ad tags.

1. Deploy a reviewed change to the production Vercel project.
2. Confirm https://charankumar.com/ads.txt serves the publisher line and the homepage source contains the supplied script.
3. In AdSense, verify the site and request review. Approval and ad delivery are controlled by Google.
4. Configure Auto ads and preview placements in the AdSense dashboard, or add a manually created ad unit using its actual slot ID. Keep ads away from navigation and interactive controls.
5. Configure applicable consent messages and a Google-certified CMP where required before serving ads. Review the privacy policy against the actual services and applicable laws. See [Google’s site setup guide](https://support.google.com/adsense/answer/7584263) and [publisher policies](https://support.google.com/adsense/answer/10502938).

Earnings depend on eligible ad activity and traffic. Never click your own ads or ask visitors to click them. Set up payments and complete the verification steps shown in AdSense when eligible. [Payment thresholds](https://support.google.com/adsense/answer/1709871) vary by account currency.

## Ethyne and ad placements

The latest video cards use direct links from the Ethyne Videos tab. Update their IDs and titles in `src/lib/ethyneVideos.ts` when new uploads are published. The channel logo is in `src/assets/ethyne-logo.png`.

Optional responsive ad placements are available after the projects section and before the blog. Create display ad units in AdSense and set `VITE_ADSENSE_PROJECTS_SLOT` and `VITE_ADSENSE_BLOG_SLOT` to their numeric slot IDs in Vercel. Rebuild after changing the values. Empty values leave the placements hidden. Review consent requirements and avoid placing ads near interactive controls.

## Content and deployment

Article content lives in `src/lib/articles.ts`. Add a unique slug and sections to publish a new article. The policy pages and shared stylesheet live in `public/`. Review the policies when data handling or services change.

The app uses Vite, React Router, TypeScript, Tailwind CSS and Lucide. On Vercel, use the Vite preset with `npm run build` and output directory `dist`. The Vercel configuration supports direct navigation to app routes. Check the homepage, article routes, policy pages, ads.txt and the contact flow in a preview before merging.

## Technology logos

The carousel uses locally stored [Devicon](https://devicon.dev/) logos under the MIT license. The license is included in `public/logos/devicon/LICENSE`. Technology names and marks belong to their respective owners.

## Project details

Project summaries live in `src/lib/projects.ts`. The fitness and banking architecture diagrams, domain fields, requirements and documented routes live in `src/lib/projectDesigns.ts`. The diagrams summarize the linked project READMEs and domain models. Banking cross-service workflows and Kafka integration are described as roadmap work in its README.

The original illustrative thumbnails are in `public/project-art/`. Expand a project card to view its details and source link.
