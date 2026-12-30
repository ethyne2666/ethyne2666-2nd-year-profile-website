export const articles = [
  {
    slug: "react-state",
    title: "A practical guide to React state",
    category: "React",
    summary: "Choose where state belongs and keep derived values in sync.",
    sections: [
      { heading: "Start with the component", text: "Keep state in the smallest component that needs to change it. A search box can own its input value, while a parent can own the selected item when multiple children need it." },
      { heading: "Derive what you can", text: "If a list and a search query already exist, calculate the filtered list during rendering. Storing a second copy creates another value that can fall out of sync." },
      { heading: "Update from the previous value", text: "When the next value depends on the current one, use a functional update such as setCount(count => count + 1). This keeps repeated updates predictable." }
    ]
  },
  {
    slug: "responsive-layouts",
    title: "Building responsive layouts with CSS",
    category: "CSS",
    summary: "A mobile-first approach to flexible grids and readable content.",
    sections: [
      { heading: "Start narrow", text: "Begin with a single column that works on a small screen. Give text comfortable line lengths and allow controls enough room for touch." },
      { heading: "Let content guide the grid", text: "CSS Grid can distribute cards with repeat(auto-fit, minmax(min(100%, 16rem), 1fr)). The cards wrap as space becomes available, while the minimum prevents them from becoming too narrow." },
      { heading: "Check real content", text: "Test long titles, zoomed text and landscape screens. A layout that handles realistic content is more useful than one tuned to a single screenshot." }
    ]
  },
  {
    slug: "vite-deployment",
    title: "From Vite to a deployed portfolio",
    category: "Deployment",
    summary: "A checklist for shipping a static React site on Vercel.",
    sections: [
      { heading: "Build locally", text: "Run npm ci and npm run build. Vite writes the production files to dist. Use npm run preview to inspect the generated site locally." },
      { heading: "Configure the project", text: "In Vercel, select the Vite preset and confirm the build command is npm run build and the output directory is dist. Connect the repository to create preview deployments for branches." },
      { heading: "Verify the preview", text: "Open the homepage and refresh a nested route. Check links, images and contact behavior before merging. Confirm your custom domain points to the intended Vercel project." }
    ]
  }
] as const;
