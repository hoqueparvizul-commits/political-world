# App assets

GitHub Pages serves precompiled CSS, the local Lucide 0.460.0 bundle, and versioned JavaScript. No runtime Tailwind CDN or build step is needed on the host.

When adding Tailwind utility classes to the app, rebuild its stylesheet with the pinned CLI:

    npx --yes tailwindcss@3.4.17 -c tailwind.config.cjs -i tailwind.input.css -o app-shell-v65.css --minify

When shell assets change, use fresh versioned asset names (or change their explicit query version) in index.html and update sw.js so installed copies receive them. Keep notes data separate from shell caches, and avoid forcing a refresh while someone is reading.
