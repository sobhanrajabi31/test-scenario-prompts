# Stack-Specific Coverage Checklists

Apply these when the user enables the `checklists` advanced option. Include only items that exist in the target code — skip anything inapplicable and never invent endpoints or behaviors.

## API (REST / GraphQL / RPC)

- Exact HTTP status code per error class (`400`, `401`, `403`, `404`, `409`, `422`, `429`, `500`, `503`)
- Validation-error response body shape matches the contract (e.g., ProblemDetails or error array)
- Auth header: missing, malformed (`Bearer bad`), expired, wrong role, revoked after logout
- Pagination edges: `page=0`, `page=1`, `page=max`, past-last page, oversized `pageSize`
- Sort and filter allowlist enforcement and injection payloads
- Idempotency: repeated `PUT` / `DELETE`, retried `POST` (with or without idempotency key)
- Rate-limit response (`429`) and `Retry-After` header; recovery after window expires
- CORS preflight (`OPTIONS`) and rejection of untrusted `Origin` headers
- Wrong or missing `Content-Type` header (`415` or clean `400`)
- Oversized request payload rejection (`413` or documented limit)
- API versioning behavior (missing / deprecated / unsupported version)
- No stack traces, SQL errors, or internal paths leaked in error responses

## Mobile (iOS / Android / cross-platform)

- App backgrounded and foregrounded mid-request
- OS kills app in background, then user relaunches (session & draft recovery)
- Runtime permission denied initially, and revoked later in OS settings
- Airplane-mode transitions (online → offline mid-action → back online)
- Deep links / universal links (cold start vs warm start, authenticated vs signed out)
- Push notifications (foreground, background, tapped after expiry)
- Screen rotation / orientation and configuration changes mid-form
- OS dark mode switch and large accessibility font scaling
- Low-storage failure when writing cache or files
- Secure token storage (Keychain / Keystore, never plain preferences/logs)

## Desktop / CLI

- Exit codes per outcome (success `0`, usage error, validation error, runtime/network error)
- Strict `stdout` (machine-readable data) vs `stderr` (errors/progress) separation
- Unknown flags, duplicate flags, missing required arguments, `--help`, `--version`
- Missing, unreadable, or corrupt configuration file
- File paths with spaces, quotes, Unicode / non-ASCII characters, or very long paths
- Graceful `Ctrl+C` / `SIGINT` cleanup (no corrupt output or leftover lock files)
- Non-TTY / piped `stdin` and `stdout` (no interactive prompts or broken ANSI escapes)
- File/directory permission errors (read-only target, denied access)
- Concurrent instances / lock-file handling

## Library / SDK

- Per-function input/output contract against public docs/types
- `null`, `undefined`, empty collections, and numeric boundary values (`0`, `-1`, `MAX`)
- Exact exception / error types and error messages
- Thread safety / concurrent calls / re-entrancy
- Backward compatibility of serialized formats and default options

## Background Jobs / Queues / Cron

- Duplicate delivery (idempotent consumer; no double-charge or duplicate records)
- Poison message / repeated failure routed to dead-letter queue
- Retry count and exponential backoff timing
- Ordering guarantees (or safe handling when out of order)
- Partial failure rollback / compensation
- Worker restart or crash mid-job
- Timezone, DST transition, leap-day, and month-end schedule boundaries

## Web SSR (Server-Side Rendered)

- Server-side validation enforces the exact same rules as client-side validation
- `Cache-Control` headers: private/authenticated pages are not cached publicly; static assets cache cleanly
- SEO / social meta tags render correctly and escape user-supplied content
