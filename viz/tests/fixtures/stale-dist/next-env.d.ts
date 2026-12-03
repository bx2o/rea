// Negative-test stale dist token: .next-stale-fixture (deliberately absent).
// Plain comment, not a /// directive — V20's text scan detects it, and a
// future `tsc --noEmit` over viz/tests/** does not try to resolve it.

// NEGATIVE-TEST FIXTURE ONLY — deliberately references a dist dir that does
// not exist. V20 must FAIL when pointed here via --config-root tests/fixtures/stale-dist.
// Never used by default runs; the production next-env.d.ts is untouched.
