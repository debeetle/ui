window.__ModuleLoader__.load({
  id: "@mine/ui",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    const css = `
html body {
  --ds-font-family-code: "Source Code Pro", monospace !important;
  --dsw-font-family: "Adwaita Sans", "WenQuanYi Zen Hei", sans-serif;
}

/* The composer seat is a direct child of the scroller: this one exclusion
   keeps every rule and token below out of the draft editor. */
[data-conversation-scroll] > :not([data-composer-seat]) {
  /* 1. unified type scale */
  # --dsh-content-font-size: 14px;
  # --dsh-content-font-size-secondary: 14px;
  # --dsh-content-font-delta: 0px;
  # --dsh-content-font-delta-secondary: 0px;
  --dsw-font-markdown-base: 400 14px/1.25rem var(--dsw-font-family);
  --dsw-font-markdown-base-strong: 600 14px/1.25rem var(--dsw-font-family);
  --dsw-font-markdown-h1: 700 14px/1.25rem var(--dsw-font-family);
  --dsw-font-markdown-h2: 700 14px/1.25rem var(--dsw-font-family);
  --dsw-font-markdown-h3: 700 14px/1.25rem var(--dsw-font-family);
  --dsw-font-markdown-h4: 600 14px/1.25rem var(--dsw-font-family);
  --dsw-font-markdown-table: 400 14px/1.25rem var(--dsw-font-family);
  --dsw-font-markdown-table-head: 600 14px/1.25rem var(--dsw-font-family);
  --mine-code-pad: 0.5rem;
  --mine-code-banner-pad: 0.5rem;
  --mine-code-block-size: 0.8rem;
  --mine-code-block-line: 20px;
  --mine-code-block-border: color-mix(in srgb, var(--dsw-alias-label-secondary) 20%, transparent);

  /* 2. compact spacing */
  & [class] { --dsh-assistant-block-gap: 8px; }
  & [data-chat-group-part="reasoning"] [class] { --dsh-assistant-block-gap: 4px; }

  /* Markdown block rhythm: 10px paragraphs, tight headings and lists. */
  & p { margin: 10px 0; }
  & h1, & h2, & h3 { margin: 12px 0 6px; }
  & h4, & h5, & h6 { margin: 10px 0 4px; }
  & ul, & ol { margin: 10px 0; padding-left: 18px; }
  & li:not(:first-child) { margin-top: 4px; }
  & li > p { margin: 4px 0; }
  & blockquote { margin: 10px 0 0; padding-left: 12px; }
  & hr { margin: 12px 0; }

  /* Tables: same 14px text, tighter cell padding. */
  & th, & td { padding: 6px 12px; }
  & th:first-child, & td:first-child { padding-left: 0; }

  /* Inline code: visible hairline instead of border-l1. */
  & :not(pre) > code {
    padding: 0 4px;
	border-radius: 2px;
	font-weight: bold;
    border: 1px solid color-mix(in srgb, var(--dsw-alias-label-secondary) 25%, transparent);
  }

  /* 3. visible code blocks */
  & .md-code-block {
    margin: 8px 0;
    border: 1px solid var(--mine-code-block-border);
	border-radius: 2px;
    --dsl-code-block-banner-font: 14px/1.25rem var(--dsw-font-family);
  }
  & .md-code-block [data-code-block-banner] { padding: 0 var(--mine-code-banner-pad) 0; }
  /* Code body: the only place the block size is applied; inline code keeps
     its own --dsh-code-font-size rule above. */
  & .md-code-block pre {
    padding: 0 var(--mine-code-pad) var(--mine-code-pad);
    font-size: var(--mine-code-block-size);
    line-height: var(--mine-code-block-line);
  }

  /* Terminal (tool output) blocks: same border, same 20px leading. */
  & [data-terminal] {
    margin: 8px 0;
    border: 1px solid var(--mine-code-block-border);
    --dsl-terminal-line-height: 1.25rem;
  }
  & [data-terminal] [data-terminal-banner] {
    padding: var(--mine-code-banner-pad) var(--mine-code-banner-pad) var(--mine-code-banner-pad) var(--dsl-terminal-gutter);
  }
  & [data-terminal] [data-terminal-output] {
    padding: var(--mine-code-pad) var(--mine-code-pad) var(--mine-code-pad) 0;
  }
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
