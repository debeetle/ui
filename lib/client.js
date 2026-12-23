window.__ModuleLoader__.load({
  id: "@mine/ui",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    const css = `
/* The composer seat is a direct child of the scroller: this one exclusion
   keeps every rule and token below out of the draft editor.

   Font family and font size come from DSH Settings (General → text / code /
   terminal fonts and sizes); the body variables are read directly. */
[data-conversation-scroll] > :not([data-composer-seat]) {
  /* 1. flattened type scale: headings and tables follow the body text size
     from Settings, one size only. Leading follows the same additive model as
     the theme (size + a fixed extra leading): +6px keeps the old 20px line at
     the default 14px and grows with the text-size setting. */
  --line-height: calc(var(--dsh-content-font-size) + 6px);
  --dsw-font-markdown-base: 400 var(--dsh-content-font-size)/var(--line-height) var(--dsw-font-family);
  --dsw-font-markdown-base-strong: 600 var(--dsh-content-font-size)/var(--line-height) var(--dsw-font-family);
  --dsw-font-markdown-h1: 700 var(--dsh-content-font-size)/var(--line-height) var(--dsw-font-family);
  --dsw-font-markdown-h2: 700 var(--dsh-content-font-size)/var(--line-height) var(--dsw-font-family);
  --dsw-font-markdown-h3: 700 var(--dsh-content-font-size)/var(--line-height) var(--dsw-font-family);
  --dsw-font-markdown-h4: 600 var(--dsh-content-font-size)/var(--line-height) var(--dsw-font-family);
  --dsw-font-markdown-table: 400 var(--dsh-content-font-size)/var(--line-height) var(--dsw-font-family);
  --dsw-font-markdown-table-head: 600 var(--dsh-content-font-size)/var(--line-height) var(--dsw-font-family);
  --code-block-pad: 0.5rem;
  --code-banner-pad: 0.5rem;
  --code-block-border: color-mix(in srgb, var(--dsw-alias-label-secondary) 20%, transparent);

  /* 2. compact spacing */
  & [class] { --dsh-assistant-block-gap: 8px; }
  & [data-chat-group-part="reasoning"] [class] { --dsh-assistant-block-gap: 4px; }

  /* Markdown content only: other cards in the transcript (the changed-files
     card, tool cards, action cards) have their own lists and tables and keep
     their upstream spacing. */
  & [class*="_markdown"] {
    /* Markdown block rhythm: 10px paragraphs, tight headings and lists. */
    & p { margin: 10px 0; }
    & h1, & h2, & h3 { margin: 12px 0 6px; }
    & h4, & h5, & h6 { margin: 10px 0 4px; }
    & ul, & ol { margin: 10px 0; padding-left: 18px; }
    & li:not(:first-child) { margin-top: 4px; }
    & li > p { margin: 4px 0; }
    & blockquote { margin: 10px 0 0; padding-left: 12px; }
    & hr { margin: 12px 0; }

    /* Tables: tighter cell padding; the text size comes from the tokens above. */
    & th, & td { padding: 6px 12px; }
    & th:first-child, & td:first-child { padding-left: 0; }

    /* Inline code: fixed 12px, inherited leading, hairline and bold weight. */
    & :not(pre) > code {
      padding: 0 2px;
      border-radius: 2px;
      font-weight: bold;
      line-height: inherit;
      border: 1px solid color-mix(in srgb, var(--dsw-alias-label-secondary) 25%, transparent);
    }
  }

  /* 3. visible code blocks: borders, padding and leading only. The code font
     family and size come from Settings via --ds-font-family-code and
     --dsw-font-markdown-code-block. */
  & .md-code-block {
    margin: 8px 0;
    border: 1px solid var(--code-block-border);
    border-radius: 5px;
    --dsl-code-block-banner-font: var(--dsh-content-font-size)/var(--line-height) var(--dsw-font-family);
    & [data-code-block-banner] { padding: 0 var(--code-banner-pad) 0; }
    & pre {
      padding: 0 var(--code-block-pad) var(--code-block-pad);
    }
  }

  /* Terminal (tool output) blocks: same border; */
  & [data-terminal] {
    margin: 8px 0;
    border: 1px solid var(--code-block-border);
    --dsl-terminal-line-height: var(--dsw-font-markdown-code-block-line-height);
    & [data-terminal-banner] {
      padding: var(--code-banner-pad) var(--code-banner-pad) var(--code-banner-pad) var(--dsl-terminal-gutter);
    }
    & [data-terminal-output] {
      padding: var(--code-block-pad) var(--code-block-pad) var(--code-block-pad) 0;
    }
  }
  & [data-changed-files] {
    & ul button {
      padding-top: 5px;
      padding-bottom: 5px;
    }
    /* Header file-type icon (upstream 20px); drop its decorative 40px tile and
       let the header shrink from the fixed 60px / 8px 10px padding. */
    & button:has(> span:first-child > svg) {
      padding: 0px 6px;
      height: auto;
      & > span:first-child {
        display: contents;
        & > svg {
          width: 1.5rem;
          height: 1.5rem;
        }
      }
    }
  }
}

/* Outside the transcript scope: the selection pill is a floating layer and the
   composer quote sits in [data-composer-seat], which the scope above excludes. */
[data-selection-action-bar][class] {
  background: var(--dsw-alias-label-primary);
  border-radius: 2px;
  & button {
    color: var(--dsw-alias-label-primary-inverted);
    padding: 4px;
    &:hover, &:focus-visible {
      background: color-mix(in srgb, var(--dsw-alias-label-primary-inverted) 20%, transparent);
    }
  }
}

[data-quote-preview] {
  position: relative;
  /* Fixed cap, not min(80%, 300px): the percentage makes the inline-flex's
     max-content width unbounded, so a long quote widens the sent bubble to
     its full max width while the quote itself is still clipped at 300px. */
  padding: 0 2px;
  border: 1px solid var(--dsw-alias-state-business-primary);
  /* Sent quote: hide the leading quote-mark glyph together with its marker slot. */
  & > span:has(> svg) { display: none; }
}

[data-composer-quote] [data-quote-preview] {
  /* Composer quote: no quote-mark SVG and no leading slot; the remove button
     overlays the chip and only appears on hover/focus while text is hidden. */
  & > button {
    position: absolute;
    inset: 0;
    width: auto;
    height: auto;
    opacity: 0;
    pointer-events: none;
    & > svg:first-child { display: none; }
  }
  &:hover, &:focus-within {
    & > button {
      opacity: 1;
      pointer-events: auto;
    }
    & [data-quote-preview-text] {
      visibility: hidden;
    }
  }
}

/* HoverCard portals the full quote text into a fixed card on body. Upstream
   stacks .card padding (8px) on .popoverText padding (8px 10px) with radius 16px;
   tighten the outer card and drop the inner padding. */
div[class]:has(> [data-quote-popover]) {
  padding: 0.5rem;
  border-radius: 2px;
  & > [data-quote-popover] { padding: 0; }
}
`;

    const tagId = "@mine/ui/style.css";
    const tagSelector = "style[data-plugin-css=" + JSON.stringify(tagId) + "]";

    /* Install (or refresh) the tag. Refreshing in place keeps an earlier copy
       from a previous module instance from shadowing the new rules. */
    function installStyle() {
      let tag = document.querySelector(tagSelector);
      if (tag === null) {
        tag = document.createElement("style");
        tag.dataset.plugin = "@mine/ui";
        tag.dataset.pluginCss = tagId;
        document.head.appendChild(tag);
      }
      tag.textContent = css;
      return tag;
    }

    /* Registration stays side-effect free: the stylesheet is mounted by the
       plugin effect, so a reload or an HMR replacement disposes it cleanly. */
    function apply(ctx) {
      if (typeof document === "undefined") return;
      if (ctx !== undefined && ctx !== null && typeof ctx.effect === "function") {
        ctx.effect(() => {
          const tag = installStyle();
          return () => {
            tag.remove();
          };
        }, "@mine/ui: stylesheet");
        return;
      }
      installStyle();
    }

    exports.apply = apply;
    return module.exports;
  },
});
