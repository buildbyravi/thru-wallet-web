export type RoadmapStatus = "open" | "blocked" | "done";

export interface RoadmapItem {
  step: string;
  title: string;
  status: RoadmapStatus;
  detail: string;
}

export const roadmap: RoadmapItem[] = [
  {
    step: "01",
    title: "Ship the one method the store has not seen",
    status: "open",
    detail:
      "Mostly done. The six-week gap closed on 2026-11-18 and 2026-11-19, when v1.5.0 and then v1.6.0 were cut and the store took both; the listing now serves 1.6.0 at contract v33. What is left is v34's single appended method, wallet.changePassword, which exists on main and in no package a user can install. Cut v1.6.1 or v1.7.0 with it. The reason this stays near the top is that the previous version string sat unchanged for six weeks while thirteen contract versions went by.",
  },
  {
    step: "02",
    title: "Verify the package a real user can install",
    status: "open",
    detail:
      "Four cells of 58 in docs/MANUAL_SMOKE_CHECKLIST.md are ticked. Both /faucet contexts were walked in real Chrome on 2026-11-18; the other two are a popup-only send from 2026-10-04 whose charged fee was never captured, and a keyboard/focus note. Install the published 1.6.0 package — not a local dist/ — and run the runbook against it. The Domain screen, the review cards, token import and notification delivery have no recorded browser pass.",
  },
  {
    step: "03",
    title: "Drive the domain flow by hand",
    status: "open",
    detail:
      "The custom registrar has minted on chain twice: once through the real background API router on 2026-10-27 with the lease owner confirmed by a follow-up read, and once as probe4pwpy.thru during the v1.6.0 release on 2026-11-19 with vmError 0. Both prove the program and the backend. Neither proves the screen. Search, quote, tier pill, years stepper, review sheet, password prompt, confirmation, primary-name link, and an account switch attempted mid-flow all need a person, a popup, and a side panel.",
  },
  {
    step: "04",
    title: "Token transfer and token lab live probe",
    status: "open",
    detail:
      "Measure what the token program charges and whether a sender-initialized token account can target a never-registered owner. The UI refuses to quote a token fee until then. Use a throwaway wallet on betanet and record the evidence; a script's existence is not a measurement.",
  },
  {
    step: "05",
    title: "Fee provenance and explorer confirmation",
    status: "open",
    detail:
      "The native transfer fee has been observed once, on one amount and one size, and transaction detail reports a declared fee with feeCharged: false. Capture a charged fee for a native send, a token transfer, and a name registration — the registration quote of 0.000001 THRU is the registrar's price, not the network's. Confirm the ?network=betanet explorer links and betanet block-time availability through the RPC.",
  },
  {
    step: "06",
    title: "Decide the DeFi surface, once",
    status: "blocked",
    detail:
      "43 methods exist behind flags that are all false. A live AMM swap ran on Betanet on 2026-10-26 and the swap screen was withdrawn the same day. Keep the flags off until an owner decision names what ships; do not re-enable by flipping a constant in a UI commit.",
  },
  {
    step: "07",
    title: "Custom network re-enable",
    status: "blocked",
    detail:
      "Keep activation disabled until HTTPS policy, narrow host permission, per-network capability records, and password re-auth land together. Localnet is declared but not offered for exactly this reason. Removing a legacy record is already allowed.",
  },
  {
    step: "08",
    title: "Provider contract watch",
    status: "blocked",
    detail:
      "Do not inject a browser provider until Thru publishes, and this project validates, an extension-compatible contract covering discovery, permission, approval, signing ownership, and submission. The hosted iframe API is not that contract.",
  },
];

export const completed = [
  "Legacy launchpad, DEX, and prediction UI deleted and guarded out of dist/. The backend namespace survives behind a flag that is false.",
  "Route lifecycle tests mount all 15 routes in no-vault, locked, and unlocked states, including the Domain screen.",
  "Contract v16 retired the unbound tx.send and token.transfer after every shipped caller moved to checked methods.",
  "Contract v17 and v18 appended the 43-method DeFi surface with no existing shape changed and every flag off.",
  "Contract v19 to v22: name reads, the native-send intent pipeline behind its gate, primary-name records, and the paid-lease registrar surface.",
  "Contract v23: name.register became a real, signed, fee-0n registration beneath a canonical root — and a .id root controlled by another key refuses the signer instead of failing later.",
  "Contract v25 and D-016: the thru-custom-registrar deployed and initialized on Betanet, verified end to end with vmError 0 on 2026-10-25.",
  "Contract v26 to v28: token auto-discovery, storage-only cached balances, and reviewed name-signing facts with account-switch locking.",
  "Contract v29 to v32: one review pipeline for every value-moving action, tracked domains, bidirectional reverse resolution, and a background consent token that a signing handler must present.",
  "Contract v33: token.importVerified persists chain-verified decimals and fences the record to the network generation.",
  "Contract v34: wallet.changePassword re-authenticates, refuses password reuse, and reports a failed session write.",
  "@thru/sdk and @thru/programs moved 0.4.1 → 0.4.2 → 0.4.4 → 0.5.2, with the account-table sort proven by an in-process sentinel rather than assumed.",
  "BIP-44 coin type moved 9999 → 8478 (m/44'/8478'/index'/0') under D-030. This is a deliberate break for existing seed keyrings, not silent drift: an old phrase derives new addresses, and no migration adapter was added by owner decision.",
  "41 local suites plus 9 architectural guard scripts green on main (2026-11-24) and a clean dist/ build. Deterministic, local, and not a browser.",
  "Released in v1.4.1 and carried forward: Design System v2, betanet, the token drawer, verified custom tokens, desktop notifications, and duplicate detection. Superseded by v1.5.0 on 2026-11-18 and v1.6.0 on 2026-11-19 — the first releases to reach the store since October.",
] as const;
