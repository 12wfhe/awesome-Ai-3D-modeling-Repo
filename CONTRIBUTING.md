# Contributing

Suggest a public project with a clear use in AI-assisted 3D modeling, CAD, generation, reconstruction, or a downstream 3D workflow. Prefer the upstream repository or the project's official page. Check for an existing entry and choose the category that best matches the project's primary purpose.

For a suggestion, open an issue with the project URL, suggested category, and a short description of what the project does. To submit a pull request, follow these steps.

1. Edit the `catalog-data` block in [the standalone HTML directory](doc/ai-3d-modeling-repos.html). Include the project name, canonical URL, category ID, public release year, relevant tags, and short descriptions in English and Simplified Chinese. Use `null` for an unknown GitHub star count. For an official page outside GitHub, set `isGithub` to `false`.
2. From the repository root, run `node scripts/sync-readme.mjs` to regenerate the English list. Use `node scripts/sync-readme.mjs --check` to verify it is up to date.
3. Open `doc/ai-3d-modeling-repos.html` in a browser and search for the project in both languages. Include the HTML and README changes in the same pull request.

## Publishing the directory

Under **Settings → Pages**, choose **GitHub Actions** as the publishing source. Run **Deploy directory to GitHub Pages** from the **Actions** tab for the initial deployment. Later pushes to the default branch deploy automatically.
