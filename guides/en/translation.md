# Translation and terminology

Pair identically named files in `guides/zh` and `guides/en`. Retained upstream Qt translations apply only to the original desktop software. Rble clients maintain their own interface text.

## Change a guide in both languages

Update both files. Begin with one title and a one-paragraph introduction, then use corresponding second-level headings in the same order. Keep the same `doc:` destinations, commands, protocol fields, bit numbers and units. Register new pages in `site/catalog.mjs`.

```sh
bun install --frozen-lockfile --ignore-scripts
bun run test
bun run preview
```

## Review the result

Use “Channel” for a room, “Section” for a non-joinable heading and “Pin” for a public channel pin. Check long titles on phones, code copying, same-section language switching and search. Preserve the [license](doc:license) and original link when adapting upstream content.
