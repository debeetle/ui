# UI optimization

Local Web UI plugin for DeepSeek Harness. It injects one stylesheet with
transcript typography and body-wide font faces; the Host half does nothing.

## What it changes

1. **Denser spacing.** Paragraph margins 16px → 10px, assistant block gap 16px → 8px
   (reasoning rows 4px), heading margins 32px → 12px/10px, list and table rhythm
   tightened, code/terminal block margins 16px → 8px. Markdown line height 24px →
   `1.25rem` (20px).
2. **One text size, default code size.** Headings, body text, lists, tables and
   secondary transcript text render at 14px; headings keep their bold weight as the
   only level cue. Code and terminal text keep the DSH default code size (11px, or
   whatever Settings → 代码字号 selects); inline code is pinned to the same
   `--dsh-code-font-size` so block and inline code always match.
3. **Readable code blocks.** Code and terminal blocks get a 1px border mixed from the
   theme's secondary label color, 0.5rem side/bottom padding on the code body, and a
   Source Code Pro code stack. The fence banner keeps 0.5rem side padding only, and the
   code body has no top padding, so banner and first code line sit flush inside the 24px
   icon hit area; the banner label itself stays 14px/`1.25rem`.
4. **Adwaita Sans for English, WenQuanYi Zen Hei for Chinese.** The interface text
   stack is `"Adwaita Sans", "WenQuanYi Zen Hei", sans-serif`. The code font is left to
   the separate Source Code Pro rule.

The brand row is left to upstream: the official whale mark and the "DeepSeek Harness"
wordmark both render. This plugin no longer hides `sidebar.brand.name`; to go back to a
whale-only row, add
`'[data-slot="sidebar.brand.name"]{display:none!important}'`
to the stylesheet array.

## Hooks used (why this survives upgrades)

The stylesheet no longer targets CSS-module hashes such as `_markdown_13jw0_5` or
`XNZzAa_body`. Those hashes are build output: DSH 0.3.0-alpha.1 renamed every one of
them, which left the 0.2.2-pinned version of this file silently inert (the style tag
was still injected; nothing matched it). The current rules use only stable surfaces:

| Surface | Selector |
| --- | --- |
| transcript roots | `[data-conversation-scroll] > :not([data-composer-seat])` |
| assistant flow | `[data-slot="conversation.chat.flow"]` (via transcript-root scope) |
| markdown fences | `.md-code-block`, `[data-code-block-banner]` |
| terminal output | `[data-terminal]`, `[data-terminal-banner]`, `[data-terminal-output]` |
| type scale | `--dsw-font-markdown-*`, `--dsh-content-font-*`, `--dsh-code-font-*` |
| code chrome | `--dsl-code-block-*`, `--dsl-terminal-line-height` |

## Scope and limits

- The font rules are body-wide: the Chinese face and the code stack apply to Settings,
  the sidebar and document preview too. The density/type-scale rules still apply to the
  conversation transcript only.
- The composer seat is a **child of the transcript scroller**, so transcript rules are
  scoped to `[data-conversation-scroll] > :not([data-composer-seat])`. The plugin's whole
  stylesheet is one CSS template literal; all transcript rules nest inside that single
  block, so adding a rule cannot leak into the composer. Without the exclusion the
  paragraph margin (`p{margin:10px 0}`) and the 14px type tokens reached the draft editor:
  the input grew on the first keystroke and pushed the caret below the placeholder overlay.
- The transcript block uses native CSS nesting (Chromium 112+ / Safari 16.5+ / Firefox
  117+); DSH's Electron shell and current browsers satisfy that.
- Removed while consolidating: the redundant `:root` code-font duplicate, the
  `.md-code-block:not(:last-child)` no-op (its `margin:8px 0` already covers it), and the
  `li::marker` line-height (not an allowed `::marker` property).
- Verified against DSH 0.3.0-alpha.1 by cascading the real `MarkdownText`, `CodeBlock`,
  `TerminalBlock` and `AssistantMarkdown` stylesheets into a structural replica of the
  transcript DOM and asserting the resulting computed styles.
- File-card code bodies (read/diff tool output) keep their upstream padding; their
  0.2.2 hash rules had no stable equivalent.
- Source Code Pro must be installed locally; otherwise the code stack falls back to
  `monospace`. Adwaita Sans and WenQuanYi Zen Hei must be installed locally; otherwise
  Latin falls back to WenQuanYi Zen Hei / `sans-serif` and Chinese to `sans-serif`.
