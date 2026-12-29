# Paul Amedjonekou

French-language portfolio built with Astro, TypeScript and Tailwind CSS.

## Local development

Requires the Node.js version in `.nvmrc`.

```sh
npm ci
npm run dev
```

## Checks

```sh
npm run format:check
npm run check
npm run build
npx playwright install chromium
npm test
```

The tests run against `dist/`, so build first.

## Contributing

`main` only accepts pull requests with passing checks. Changes are planned in `openspec/`.

`.github/rulesets/protect-main.json` is a copy of the branch rules. GitHub does not read it: after editing it, the repository owner must update the ruleset under Settings → Rules.

This repository is public. Do not commit phone numbers, home addresses, original CVs, or photos of other people.
