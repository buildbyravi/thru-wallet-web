export const securityPrinciples = [
  {
    title: "Self-custody boundary",
    body: "The extension never asks an AI tool, a web page, or a remote service to hold the seed phrase, private key, or password. Export is password-gated. Signing stays in the background after the wallet auth policy passes.",
  },
  {
    title: "Manifest-first API",
    body: "The contract declares the methods the UI can call — v34 with 155 methods on main, v33 with 154 in the 1.6.0 package Chrome installs. Unknown methods fail closed. Contract tests keep route callers and background handlers aligned in both directions, and the surface is append-only except for documented, versioned breaks.",
  },
  {
    title: "Ten signing methods, named",
    body: "Signing is a small, enumerable set: tx.sendChecked, token.transferChecked, tx.autoCreateAccount, token.deploy, the five name writes (name.register, name.purchase, name.renewLease, name.claimExpired, and name.setRecord since v31), and intent.submit — which refuses FEATURE_DISABLED in every shipped build. Since v32 the background also mints a single-use consent token from a confirmed review, and a signing handler called without one fails REVIEW_REQUIRED rather than trusting the screen that called it.",
  },
  {
    title: "No unsafe DOM sinks",
    body: "The source guard keeps innerHTML and related sinks at zero across src/. New UI is built with the kit DOM factory. Route lifecycle tests mount all 15 routes in three vault states and walk the rendered tree for seeded secrets.",
  },
  {
    title: "Honest unsupported states",
    body: "Unverified chain behavior returns supported: false and a reason. Missing token accounts, failed reads, custom endpoints, an uninitialized registry, a closed root authority, and every gated DeFi method are not filled in with guessed numbers.",
  },
  {
    title: "One network, enforced twice",
    body: "Betanet is the only enabled network. Localnet, testnet and mainnet are declared and disabled so the storage scoping has something to exercise, and a CSP check fails the build if connect-src and the enabled network list ever disagree in either direction. Program addresses come from @thru/programs 0.5.2, not from pasted strings.",
  },
  {
    title: "Quarantined custom networks",
    body: "Saved legacy custom networks stay listable and removable. Direct activation is refused. A stale custom or disabled selection self-heals to the default network before RPC binding. Re-enablement needs four preconditions together.",
  },
  {
    title: "DeFi is gated at build time",
    body: "Every DEFI_* flag is a source constant with no URL and no storage override, so no message can turn a swap on. The backend code is present and tested; the screen is not. A quarantine test proves the override surface stays inert.",
  },
  {
    title: "Browser checks still matter",
    body: "41 suites and 9 architectural guard scripts pass on main. Real Chrome layout, focus, side-panel behavior, QR canvas, clipboard prompts, notification delivery, and MV3 worker eviction remain a manual checklist with four ticked cells out of fifty-eight. npm test does not close them, and a green local suite is not a browser pass.",
  },
] as const;

export const gaps = [
  "Run the browser smoke checklist. Four cells of 58 are ticked: both /faucet contexts from a real Chrome run on 2026-11-18, a popup-only native send on 2026-10-04 whose charged fee was not captured, and one keyboard/focus note. The Domain screen has no recorded pass at all.",
  "Publish the last method. This mostly closed: v1.6.0 is tagged, published and served, carrying contract v33. The store still lacks v34's wallet.changePassword, so a store install and a main build answer to the same 1.6.0 while speaking v33 and v34. Do not let that gap grow back to the six weeks it was in October.",
  "Verify the domain flow in a browser. The registrar has minted on chain twice — through the real API router on 2026-10-27 and as probe4pwpy.thru during the v1.6.0 release on 2026-11-19. Both prove the program. The rendered search, quote, review sheet, password prompt and confirmation remain unticked.",
  "The registry's own unverified boundaries: custom lease renewal and claim are not wired, My Domains cannot enumerate owned names, and the official paid .thru registry is not initialized on Betanet, so its purchase and renewal paths answer unsupported there.",
  "Token transfer code is shipped; the token-program fee and the never-registered owner case are not measured. The UI says so instead of quoting the native 1-base-unit fee.",
  "The status document is current — it opens with contract v34 and 155 methods and names src/ as authoritative — but no external audit has re-read it. The last human review is still 2026-09-26, and a newer manifest is not a newer audit.",
  "Charged fees are not reported. Transaction detail exposes the fee declared in the header and says feeCharged: false; the UI labels it Fee (declared). A declared value is not a debit.",
  "Betanet itself is unaudited infrastructure and Thru's last testnet before mainnet. The native transfer fee has been observed exactly once, on one amount and one size.",
  "The DeFi surface is 43 declared methods that no user can reach, and a swap screen that shipped and was withdrawn inside one day on 2026-10-26. Treat the flag state, not the changelog, as the product.",
  "Custom networks stay quarantined until HTTPS policy, narrow host permission, capability records, and password re-auth ship together.",
  "No injected dApp provider. Do not invent window.thru.",
  "No external security audit has been performed. Nothing here is a mainnet-readiness claim.",
] as const;

export const signingNotes = [
  "Signing methods use auth: 'signing'. The wallet must be unlocked.",
  "Password re-authentication for signing is off by default. A user can turn it on through the password-gated Settings path.",
  "requirePasswordForSigning cannot be flipped by generic settings.set. That key goes through settings.setSecurity.",
  "tx.registerAccount is a narrow unlocked-only exception: exact vault-owned address, no value transfer. It must not be widened to send, token transfer, export, or arbitrary recipients.",
  "Contract v23 makes name.register a signing method. It is a broadcast, on-chain, irreversible write, and it signs only for the selected, reviewed account.",
  "Contract v28 puts the reviewed network, account, price and expiry into the name signing request, and locks account switching while a registration is pending.",
  "intent.submit is the only signing-gated DeFi method, and it refuses while DEFI_INTENT is false — which is every build.",
  "Secret export always re-checks the password, even if the wallet is already unlocked.",
  "Reset confirmation and auto-lock changes are password-gated in the background, not only in the form. The confirmation string is compared as uppercase RESET.",
] as const;

export const customNetworkPreconditions = [
  "HTTPS-only policy, with an explicit localhost exception.",
  "Narrow, user-granted host permission.",
  "A verified per-network capability record instead of silently reusing the default network's program ids.",
  "Password re-auth and a warning before the wallet talks to a user-supplied endpoint.",
] as const;
