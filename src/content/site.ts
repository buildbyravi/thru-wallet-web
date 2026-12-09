import { drift } from "@/content/drift";

export const chromeStoreUrl =
  "https://chromewebstore.google.com/detail/thru-wallet/ocahgpmgfeapjnceaknkikanjikhjgok";

export const extensionId = "ocahgpmgfeapjnceaknkikanjikhjgok";

// This site is the canonical home for the policy; the repository link is no longer used for it.
export const siteUrl = "https://thruwallet.vercel.app";
export const privacyUrl = `${siteUrl}/privacy`;

// The 155 methods, split by what the auth policy demands before a call is allowed. These four
// numbers used to be literals inside llms.ts, where a contract change would have left them
// silently wrong. `assertMethodSplit()` below keeps the parts and the total honest at build time.
// Read from src/shared/contract/manifest.js at v34, not inferred: 72 + 61 + 12 + 10 = 155.
const methodSplit = {
  callableWhenLocked: 72,
  callableUnlocked: 61,
  passwordGated: 12,
  signingGated: 10,
} as const;

function assertMethodSplit() {
  const parts = Object.values(methodSplit).reduce((sum, value) => sum + value, 0);
  if (parts !== drift.sourceMethods) {
    throw new Error(
      `site.contract method split sums to ${parts}, but drift.sourceMethods is ${drift.sourceMethods}. ` +
        "Update methodSplit in src/content/site.ts when the contract changes.",
    );
  }
}

assertMethodSplit();

export const site = {
  name: "Thru Wallet",
  shortName: "Thru",
  descriptor: "An experimental, self-custody browser extension for Thru's native Layer 1 betanet.",
  summary:
    "Thru Wallet is an unofficial, high-performance browser extension for personal key management, transfers, and .thru name registration on the Thru betanet — built on the real @thru/sdk and @thru/programs packages.",
  disclaimer:
    "Community-built, open-source software for the Thru betanet testnet. Not affiliated with or endorsed by Unto Labs. Not audited. Do not use with real financial value.",
  baselineCommit: drift.sourceCommit,
  routesCount: drift.sourceRoutes,
  status: "ALPHA" as const,
  warning:
    "Not production-ready and not security-reviewed. Use betanet testnet funds only. This is community software, not affiliated with or endorsed by Unto Labs. Do not use it with real financial value.",
  repos: {
    extension: "https://github.com/buildbyravi/thru-wallet-ext",
    website: "https://github.com/buildbyravi/thru-wallet-web",
  },
  links: {
    chromeStore: chromeStoreUrl,
    privacy: "/privacy",
    explorer: "https://scan.thru.org",
    thruDocs: "https://thru.org/docs",
    thruLlmTxt: "https://thru.org/docs/llm.txt",
    explorerMcp: "https://scan.thru.org/api/mcp",
    embeddedWallet: "https://thru.org/docs/wallet/embedded-wallet-integration/",
    statusDoc:
      "https://github.com/buildbyravi/thru-wallet-ext/blob/main/docs/STATUS_AND_ROADMAP.md",
    smokeDoc:
      "https://github.com/buildbyravi/thru-wallet-ext/blob/main/docs/MANUAL_SMOKE_CHECKLIST.md",
    decisions: "https://github.com/buildbyravi/thru-wallet-ext/blob/main/docs/DECISIONS.md",
    backendGaps: "https://github.com/buildbyravi/thru-wallet-ext/blob/main/docs/BACKEND_GAPS.md",
    contractManifest:
      "https://github.com/buildbyravi/thru-wallet-ext/blob/main/src/shared/contract/manifest.js",
    license: "https://github.com/buildbyravi/thru-wallet-ext/blob/main/LICENSE",
    releasedPr: "https://github.com/buildbyravi/thru-wallet-ext/pull/16",
    latestMerge: "https://github.com/buildbyravi/thru-wallet-ext/pull/20",
    release: "https://github.com/buildbyravi/thru-wallet-ext/releases/tag/v1.6.0",
    telegramChannel: "https://t.me/walletext",
    telegramGroup: "https://t.me/+dA8TwsOECcIxZWZl",
  },
  // Re-read against the live Chrome Web Store page on 2026-11-24. Only a changed public page may
  // write to this block. The package moved twice since the last read: 1.5.0 on 2026-11-18 and
  // 1.6.0 on 2026-11-19, which is what the listing shows now. The description was rewritten
  // alongside them and names Betanet rather than the old alphanet-era copy.
  listing: {
    version: "1.6.0",
    updated: "2026-11-19",
    previousVersion: "1.5.0",
    previousUpdated: "2026-11-18",
    previousNetwork: "betanet",
    developerSite: "https://thruwallet.vercel.app/",
    size: "476 KiB",
    languages: "English",
    blurb: "High-performance self-custody wallet and key manager for Thru.",
    network: "betanet",
    verifiedOn: "2026-11-24",
    permissions: 5,
    screenshots: 5,
    users: "5 users",
    rating: "no ratings",
    dataCollection: "declares no data collected",
  },
  // What that listing contains, read from the tag it was built from. The gap between this block
  // and `site.contract` below is now one appended method, and saying so plainly is the point.
  storeBuild: {
    contract: drift.storeContract,
    methods: drift.storeMethods,
    walletCore: drift.storeWalletCore,
    name: drift.storeName,
    defi: drift.storeDefi,
    routes: drift.storeRoutes,
    sdk: drift.storePackages,
    commit: "d086011",
    tag: drift.storeTag,
    publishedOn: drift.storeDate,
  },
  // The extension's `main` branch on 2026-11-24 at e454a0b. These are CODE facts, read from
  // src/. The package number moved with the code this time: 1.6.0 is both the tag and the
  // listing. `auditedCommit`/`auditedOn` still point at the human review from 2026-09-26, which
  // no later commit has superseded — a newer manifest is not a newer audit.
  contract: {
    version: drift.sourceContract,
    methods: drift.sourceMethods,
    walletCore: drift.sourceWalletCore,
    defi: drift.sourceDefi,
    name: drift.sourceName,
    popupWidthPx: 400,
    domSinks: 0,
    sdk: "@thru/sdk@0.5.2",
    programs: "@thru/programs@0.5.2",
    kdf: "PBKDF2-SHA256 · 600,000",
    cipher: "AES-256-GCM",
    ...methodSplit,
    unit: "THRU is displayed at nine decimals",
    auditedCommit: "4aa55ba",
    auditedOn: "2026-09-26",
    network: "betanet",
    package: drift.packageVersion,
    commit: drift.sourceCommit,
    mergedOn: drift.sourceDate,
    checkedOn: "2026-11-24",
  },
  network: "Betanet testnet only",
  nav: [
    { href: "/", label: "Overview" },
    { href: "/install", label: "Install" },
    { href: "/features", label: "Features" },
    { href: "/architecture", label: "Architecture" },
    { href: "/security", label: "Security" },
    { href: "/status", label: "Status" },
    { href: "/changelog", label: "Changelog" },
    { href: "/docs", label: "Docs" },
    { href: "/agents", label: "Agents" },
  ],
} as const;

// The store stopped being the story on 2026-11-18. It served 1.4.1 for six weeks, then took two
// releases in two days and now sits one contract version behind main — one appended method, five
// days. The alarm this site used to run is over, and repeating it would be the same failure it was
// built to catch.
export const storeStatus = {
  state: "published" as "upload-pending" | "in-review" | "published",
  stateLabel: "Published 2026-11-19",
  sentenceLabel: "live on the Chrome Web Store",
  version: "1.6.0",
  supersededSubmission: "1.5.0",
  publishedOn: "2026-11-19",
  submittedOn: "2026-11-18",
  daysBehindSource: drift.days,
  contractVersionsBehind: drift.contractVersions,
  verifiedOn: "2026-11-24",
  note:
    "The listing was re-read on 2026-11-24: version 1.6.0, updated 2026-11-19, 476 KiB, five screenshots, five users. The two releases that closed the gap were v1.5.0 on 2026-11-18 (@thru 0.4.4 and the review-consent pipeline through contract v32) and v1.6.0 on 2026-11-19 (@thru 0.5.2, the BIP-44 coin-type move to 8478, and the custom registrar recompiled and re-verified live). What Chrome installs is contract v33; main is v34, and the difference is wallet.changePassword.",
} as const;

// The current source release: tag v1.6.0, cut 2026-11-19, and the same build the store serves.
// v1.5.0 (2026-11-18) and v1.4.1 (2026-10-03) are the two before it.
export const release = {
  state: "published" as "open" | "merged" | "released" | "published",
  version: "1.6.0",
  tag: "v1.6.0",
  url: "https://github.com/buildbyravi/thru-wallet-ext/releases/tag/v1.6.0",
  publishedOn: "2026-11-19",
  mergeCommit: "d086011",
  pr: 31,
  prUrl: "https://github.com/buildbyravi/thru-wallet-ext/pulls?q=is%3Apr+is%3Amerged",
  headline: "@thru 0.5.2, BIP-44 coin type 8478, live Betanet registrar, 10,000 memory-unit floor",
  contract: drift.storeContract,
  methods: drift.storeMethods,
  sdk: "@thru/sdk@0.5.2",
  programs: "@thru/programs@0.5.2",
  network: "betanet",
  rpc: "https://rpc.betanet.thru.org",
  blockSeconds: 6,
  permissions: ["storage", "alarms", "sidePanel", "clipboardRead", "notifications"],
  routes: drift.storeRoutes,
  tests: "41 suites + 9 guard scripts on main",
  checkedOn: "2026-11-24",
  note:
    "Read from the extension repository at d086011: package 1.6.0, contract v33 with 154 methods, @thru packages at 0.5.2, and a CSP whose only connect-src is the betanet RPC. Tagged 2026-11-19, the day after v1.5.0, and the store already serves it — which is the first time since 2026-10-04 that a tag and the listing agree.",
  stillLatestTag: true,
} as const;

// Main as of e454a0b (2026-11-24). The package version moved with the code this time: 1.6.0 is
// both the tag and the listing, and the only thing main holds that the store does not is v34.
export const source = {
  commit: drift.sourceCommit,
  mergedOn: drift.sourceDate,
  package: drift.packageVersion,
  latestTag: drift.latestTag,
  contract: drift.sourceContract,
  methods: drift.sourceMethods,
  walletCore: drift.sourceWalletCore,
  name: drift.sourceName,
  defi: drift.sourceDefi,
  routes: drift.sourceRoutes,
  sdk: "@thru/sdk@0.5.2",
  programs: "@thru/programs@0.5.2",
  network: "betanet",
  rpc: "https://rpc.betanet.thru.org",
  permissions: ["storage", "alarms", "sidePanel", "clipboardRead", "notifications"],
  tests: "41 suites + 9 guard scripts",
  checkedOn: "2026-11-24",
  note:
    "The extension repository's own llms.txt states the same numbers on 2026-11-24: contract v34 with 155 methods (89 wallet-core, 23 name, 43 DeFi), 15 routes, @thru 0.5.2, eleven flags all false. The test surface is 41 test/test-*.mjs suites plus 9 scripts/check-*.mjs guards across 128 runtime JS files. All of that is deterministic and local. It says nothing about a browser.",
} as const;

// The repository's own status document, re-read on 2026-11-24. It has caught up: it now opens
// with "contract v34 (2026-11-22, v1.6.0)" and names src/ as authoritative. This block used to
// document the opposite — a document stuck at v18 with 124 methods — and it is kept because the
// document's own statement is the fact worth quoting, not because it is still wrong.
export const auditedDoc = {
  version: "v34",
  methods: 155,
  commit: "e454a0b",
  date: "2026-11-22",
  state: "current",
  checkedOn: "2026-11-24",
  note:
    "docs/STATUS_AND_ROADMAP.md opens with \"Source baseline re-verified on main at contract v34 (2026-11-22, v1.6.0)\" and names src/, test/ and scripts/ as authoritative. That matches src/shared/contract/manifest.js at CONTRACT_VERSION 34 with 155 methods, and llms.txt in the same repository agrees. The document is no longer a third, slower clock; the audit below is still 2026-09-26 and no commit has superseded it.",
} as const;

// What nobody has done yet. Re-read on 2026-11-24: the runbook was rewritten for the 15-route
// wallet and now holds 58 judgeable cells — sixteen route rows in two contexts (32), plus 26
// bullets. Four are ticked: both `/faucet` contexts, the `/send` popup cell, and the 2026-11-18
// keyboard/focus note. The old count of 100 is gone because the old checklist is.
export const unverified = {
  rows: 16,
  cells: 58,
  checked: 4,
  doc: "docs/MANUAL_SMOKE_CHECKLIST.md",
  checkedOn: "2026-11-24",
  note:
    "Four ticked cells out of fifty-eight. The `/faucet` claim was walked in real Chrome on 2026-11-18 (Chrome 150.0.7871.46) in both the toolbar popup and the side panel; the `/send` popup cell is the 2026-10-04 partial run, and its charged fee was never captured. Everything else — `/name` registration and renewal, the review cards, token import, notification delivery, the side panel at any width — has no recorded browser pass. The recording block at the end of the file now correctly says routes: 15/15.",
} as const;

// Three artifacts that used to disagree with each other and mostly do not now. The store serves
// tag v1.6.0 at contract v33; main is five days and one appended method ahead at v34; the status
// document finally describes v34. The third clock stopped ticking at a different hour, which is
// worth showing precisely because it used to be the one that was wrong.
export const releaseTracks = [
  {
    key: "store",
    label: "Chrome Web Store",
    value: site.listing.version,
    pill: storeStatus.stateLabel,
    meta: `Contract ${drift.storeContract} · ${drift.storeMethods} methods · ${drift.storePackages} · ${drift.storeRoutes} routes`,
    detail:
      "What Chrome installs today. Published 2026-11-19 after six weeks stuck on 1.4.1, and it is the first tag-published build since October whose contract matches its tag: v1.6.0 ships v33. It carries the 0.5.2 packages, the BIP-44 move to coin type 8478, and the review-consent pipeline. It does not carry wallet.changePassword.",
    href: chromeStoreUrl,
    hrefLabel: "Open the listing",
  },
  {
    key: "source",
    label: "Source · main",
    value: drift.sourceContract,
    pill: `${drift.sourceCommit} · ${drift.packageVersion} · tag ${drift.latestTag}`,
    meta: `${drift.sourceMethods} methods · ${drift.sourcePackages} · ${drift.sourceRoutes} routes · ${drift.days} days after the store build`,
    detail:
      "The tree itself. It is one appended method past what the store serves — wallet.changePassword, which re-authenticates, refuses password reuse, and reports a failed session write instead of claiming success. No route, package pin, or flag differs from the store build.",
    href: `https://github.com/buildbyravi/thru-wallet-ext/commit/${drift.sourceCommit}`,
    hrefLabel: `Commit ${drift.sourceCommit}`,
  },
  {
    key: "audited",
    label: "Status document",
    value: auditedDoc.version,
    pill: auditedDoc.state,
    meta: `${auditedDoc.methods} methods · baseline ${auditedDoc.date} · ${auditedDoc.commit}`,
    detail:
      "The repository's own summary, which now opens with the same v34 and 155 methods the manifest exports. It spent October describing v18 while the code ran ahead; it has caught up. The last human review is still 2026-09-26, and no commit has superseded that.",
    href: site.links.statusDoc,
    hrefLabel: "STATUS_AND_ROADMAP.md",
  },
] as const;

export const heroMetrics = [
  {
    label: "Store build",
    value: site.listing.version,
    note: `Contract ${drift.storeContract} · published ${site.listing.updated}`,
  },
  {
    label: "Source contract",
    value: drift.sourceContract,
    note: `${drift.sourceMethods} methods · ${drift.sourceRoutes} routes · tagged ${drift.latestTag}`,
  },
  {
    label: "Smoke cells ticked",
    value: `${unverified.checked} of ${unverified.cells}`,
    note: "Both faucet contexts, one send, 2026-11-18",
  },
  {
    label: "Vault",
    value: "600k",
    note: "PBKDF2 rounds, then AES-GCM",
  },
] as const;

// The one product surface a person can name, and the one that has now been exercised on chain
// twice: once through the background API router on 2026-10-27, and once by the release pipeline
// minting `probe4pwpy.thru` on 2026-11-19 with vmError 0. Pricing is tiered by label length in
// the config, so this site quotes the cheapest tier and says so rather than pretending one
// number covers every name.
export const domains = {
  route: "/name",
  provider: "custom registrar",
  root: "thru",
  registrarProgram: "ta2vDCBzzptN2qVZgz6PXsCp5cNB7Nef4yeQ3W-OqzZcfF",
  registrarConfig: "ta_9lLvhxurg4J5DyZ82W14rzzGWCEfj9B7Y8wa99amPBa",
  treasury: "taYqo1zV5VbNmtEuedubnI51UsvQjsEcDK-MD5cVMlvPJ_",
  feePerYear: "0.000001 THRU",
  feePerYearHuman: "cheapest tier, per year, at nine decimals",
  feeTiers: "published by label length — 3, 4 and 5+ characters",
  deployedOn: "2026-10-25",
  recompiledOn: "2026-11-19",
  firstLiveRegister: "2026-10-27",
  liveRegisterOnRelease: "2026-11-19",
  readProbe: "2026-10-26",
  officialRegistry: "not initialized on Betanet",
  idRoot: "resolves, authority is third-party",
  note:
    "The Domain screen offers .thru only: the deployed custom registrar first, the official paid registry when it is the available .thru route. It does not mint beneath .id, whose root authority is another key and which the chain refuses foreign signers for. Registration is a signed broadcast with a 0n header fee; the registrar charges its own configured price into a treasury. v1.6.0 recompiled the program (29,416 B with a valid ROM header), redeployed and upgraded it at the address above, initialized the root registrar, pointed the treasury at the account above, and minted `probe4pwpy.thru` on Betanet with vmError 0. That is on-chain proof the program works. It is still not proof that a person drove the screen: the rendered search, quote, review sheet and password prompt remain unticked in the smoke checklist.",
} as const;
