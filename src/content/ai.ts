export const aiMcp = {
  explorerMcp: "https://scan.thru.org/api/mcp",
  protocolLlm: "https://thru.org/docs/llm.txt",
  localRule:
    "A future local wallet MCP may read permitted non-secret state and prepare intents. It must never receive secrets, sign directly, broadcast directly, or mutate security settings.",
  allowed: [
    "wallet_get_public_accounts",
    "wallet_get_balances",
    "wallet_get_assets",
    "wallet_get_activity",
    "wallet_get_networks",
    "wallet_get_capabilities",
  ],
  protected: [
    "wallet_prepare_native_send",
    "wallet_prepare_token_transfer",
    "wallet_prepare_name_register — only after a person has reviewed the quote in the extension",
    "wallet_prepare_swap — the backend exists, the screen does not, and every flag is off",
    "wallet_prepare_launchpad_create — only after verified launchpad semantics exist",
  ],
  forbidden: [
    "Mnemonic or private-key export",
    "Password access",
    "Direct signing or direct broadcast",
    "Reset wallet or security-setting mutation",
    "Raw decrypted vault access or arbitrary chrome.storage access",
  ],
} as const;

export const aiReadFirst = [
  "AGENTS.md — rules, commands, traps, reporting. Rule 15: the frontend never waits on RPC before first paint. Rule 29: one toast per submission.",
  "docs/DOCS_INDEX.md — documentation map.",
  "docs/PROJECT_LEDGER.md — past, present, and future identifiers. It records the extension/store version as 1.6.0; verify its numbers against src/.",
  "docs/STATUS_AND_ROADMAP.md — audited baseline and open checks. It now opens with contract v34 and 155 methods, matching src/shared/contract/manifest.js, but always check the manifest before quoting it: the document spent all of October saying v18 while the code ran to v28.",
  "docs/DECISIONS.md — durable decisions, including D-016 (the custom registrar) and D-003 (signing re-auth is opt-in).",
  "docs/BACKEND_GAPS.md — the exact supported/unsupported boundary per feature, including the domain registrar.",
  "extension.md — the Chrome Web Store listing copy, its permission justifications, and the listing changelog.",
  "CONTEXT.md — file-by-file repository map.",
  "https://thru.org/docs/llm.txt — official protocol entry point.",
  "/llms.txt on this site — short website context, including the store link.",
] as const;

export const aiContext = `Read first:
1. AGENTS.md
2. docs/DOCS_INDEX.md
3. docs/STATUS_AND_ROADMAP.md
4. docs/DECISIONS.md
5. docs/BACKEND_GAPS.md
6. CONTEXT.md
7. https://thru.org/docs/llm.txt

Do not request, store, print, or reveal wallet secrets.
Do not invent unsupported protocol behavior.
Use official Thru SDK and program surfaces when available.
Prefer the Chrome Web Store listing for a packaged install, and the extension repository for source.

Three artifacts that now nearly agree. Read them as one fact with one seam:
- Chrome Web Store: 1.6.0, updated 2026-11-19, contract v33, 154 methods, @thru 0.5.2, 15 routes, five users. Re-read on 2026-11-24.
- main at e454a0b (2026-11-24): tag and package 1.6.0, contract v34, 155 methods (89 wallet-core + 23 name + 43 gated DeFi), @thru 0.5.2, 15 routes. The only difference from the store is wallet.changePassword.
- docs/STATUS_AND_ROADMAP.md: opens with contract v34 and 155 methods, agreeing with src/.

Do not repeat the old figures. Between 2026-10-04 and 2026-11-18 the store sat at 1.4.1 / contract v15 / 83 methods while main ran to v28, and a lot of stale text still quotes that. If a page says v15 or 83 methods, it is describing October.

Verification: 4 of 58 manual smoke cells are ticked. Both /faucet contexts were walked in real Chrome on 2026-11-18 (Chrome 150.0.7871.46); the third is a popup-only partial send from 2026-10-04 whose charged fee was never captured, and the fourth is a keyboard/focus note. The custom registrar has minted on chain twice (2026-10-27 through the API router, probe4pwpy.thru during the v1.6.0 release on 2026-11-19) but no one has recorded driving the rendered review flow. 41 suites plus 9 guard scripts pass on main. Do not describe a local suite or a backend probe as browser verification.`;
