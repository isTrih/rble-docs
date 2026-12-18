# Safe rich text

Upstream desktop HTML and CSS rules are migration references. Rble [channel messages](doc:messages) use restricted Markdown. The server emits typed runs so clients render the same structure.

## Supported input

```text
**Bold** *italic* ~~struck~~
> Quoted text
`Inline code` and [project](https://github.com/isTrih/rble)
```

Fenced code and line breaks are supported. Headings, lists, HTML, scripts and Markdown images are rejected. Links must use HTTP or HTTPS with a host and no embedded credentials. Text is limited to 4000 characters, 8192 bytes and 100 lines after tab expansion. The parser permits up to 12 nesting levels and 192 runs.

## Display on a client

Edit `content.text` and render `content.runs` using the text, bold, italic, strike, code, quote and URL fields. Keep emoji grapheme clusters intact. Avoid automatic external fetches and expose the real destination before a member opens a link. A future web client should create text nodes and validate each link too.
