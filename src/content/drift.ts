// What the Chrome Web Store serves and what `main` holds, read from the extension repository on
// 2026-11-24 at e454a0b and from the live store listing on 2026-11-24.
//
// This file used to record a 13-version gap: a 1.4.1 package frozen on 2026-10-04 while main ran
// ahead through contract v28. That is no longer the story. The package moved twice — 1.5.0 on
// 2026-11-18 and 1.6.0 on 2026-11-19 — and the store now serves 1.6.0 at contract v33. Main is one
// contract version and one method ahead of it.
//
// The honest number is small now. Writing a small number is the point: this site exists to say
// what is true, and a permanent alarm about a gap that closed would be a lie a reader could check
// in thirty seconds.

export const drift = {
  // The live listing, re-read 2026-11-24: version 1.6.0, updated 2026-11-19, 476 KiB, 5 users.
  storeContract: "v33",
  storeMethods: 154,
  storeWalletCore: 88,
  storeName: 23,
  storeDefi: 43,
  storeRoutes: 15,
  storePackages: "@thru 0.5.2",
  storeTag: "v1.6.0",
  storeDate: "2026-11-19",

  // `main` at e454a0b, 2026-11-24.
  sourceContract: "v34",
  sourceMethods: 155,
  sourceWalletCore: 89,
  sourceName: 23,
  sourceDefi: 43,
  sourceRoutes: 15,
  sourcePackages: "@thru 0.5.2",
  sourceDate: "2026-11-24",
  sourceCommit: "e454a0b",
  packageVersion: "1.6.0",
  latestTag: "v1.6.0",

  // v33 → v34 is one appended method, wallet.changePassword. Everything else — the route set, the
  // package pins, the flag state, the DeFi surface — is identical.
  contractVersions: 1,
  methodsAdded: 1,
  walletCoreAdded: 1,
  nameAdded: 0,
  routesAdded: 0,
  withdrawnMethods: 0,
  days: 5,

  // The two releases that closed the old gap, kept because the dates are load-bearing: 1.5.0
  // carried the review-consent work through v29–v33, and 1.6.0 carried the SDK 0.5.2 pin and the
  // BIP-44 coin-type move.
  releasesSinceOldSnapshot: [
    { version: "v1.5.0", date: "2026-11-18", note: "@thru 0.4.4, review consent through v32, live registrar registration" },
    { version: "v1.6.0", date: "2026-11-19", note: "@thru 0.5.2, BIP-44 coin type 8478, registrar recompiled and live" },
  ],
} as const;

export interface TimelineEntry {
  version: string;
  date: string;
  title: string;
  detail: string;
}

// Contract versions that landed after v28 — the last one this site used to record as
// "unpublished". These are now history, not drift: every one of them is in a tag the store serves,
// except v34, which is the single version main holds and the store does not.
export const contractTimeline: TimelineEntry[] = [
  {
    version: "v29",
    date: "2026-10-27",
    title: "One review pipeline for every value-moving action",
    detail:
      "tx.prepareReview turns a typed intent into a canonical review with a bindingHash, tx.confirmReview revalidates TTL, binding, account, network and chain facts before minting the exact submit instructions, and tx.discardReview drops it. None of the three signs; submission still goes through each operation's own signing method. Shipped in 1.5.0.",
  },
  {
    version: "v30",
    date: "2026-10-28",
    title: "Tracked domains, imported rather than guessed",
    detail:
      "Versioned tracked-domain reads, imports and selection, with the older primary-name aliases preserved. Shipped in 1.5.0.",
  },
  {
    version: "v31",
    date: "2026-10-29",
    title: "Reverse resolution, both ways",
    detail:
      "Bidirectional reverse domain resolution, so an address can answer with its name and a name with its address. name.setRecord leaves the NAME_SERVICE gate under the same rule v23 used for name.register: it is a real signed write, so it is signing-gated. Shipped in 1.5.0.",
  },
  {
    version: "v32",
    date: "2026-11-02",
    title: "The consent token becomes part of the wire",
    detail:
      "The background review consent token is enforced across value-moving handlers. A signing method called without the consent a confirmed review mints fails with REVIEW_REQUIRED. Shipped in 1.5.0.",
  },
  {
    version: "v33",
    date: "2026-11-16",
    title: "Token import that proves decimals on chain",
    detail:
      "token.importVerified persists chain-verified decimals and fences them to the network generation. Legacy metadata import stays compatible. This is the version the store serves: 1.6.0 carries it.",
  },
  {
    version: "v34",
    date: "2026-11-24",
    title: "Change the master password without losing the vault",
    detail:
      "wallet.changePassword requires an unlocked session and re-authentication with the current password, then writes the session before reporting success — a failed session write is reported rather than swallowed. This is the one method main has and the store package does not.",
  },
];

// What changed for a person holding the extension, rather than for the contract. Two of these are
// the ones that matter most and neither is a feature: the derivation path moved, and the password
// can now be changed.
export const sinceStore = [
  {
    key: "derivation",
    title: "A new derivation path, and new addresses",
    detail:
      "The BIP-44 coin type moved from 9999 to 8478 (m/44'/8478'/index'/0'), following @thru/sdk 0.5.x. An existing seed keyring derives different addresses after this upgrade. There is deliberately no migration adapter and no per-keyring coin-type field: the owner declined that path (D-030), so re-import the phrase elsewhere if you need the old addresses.",
  },
  {
    key: "password",
    title: "Change the master password",
    detail:
      "wallet.changePassword re-authenticates with the current password, refuses a reuse of it, writes the re-encrypted session before reporting success, and surfaces a failed write instead of claiming the change landed. This is main's only addition over the store package.",
  },
  {
    key: "consent",
    title: "A review you have to confirm before anything signs",
    detail:
      "Every value-moving path now goes through tx.prepareReview and tx.confirmReview, and the background mints a single-use consent token that the signing handler checks. A handler called without it fails REVIEW_REQUIRED rather than trusting the screen that called it.",
  },
  {
    key: "tokens",
    title: "Token import that verifies on chain",
    detail:
      "token.importVerified reads decimals and metadata from the mint itself, persists nothing it could not verify, and fences the record to the network generation so a chain reset cannot leave a stale token looking live.",
  },
] as const;
