# Review flow map — Try-Pattern

The thorough code review (`claude-sessions/standards/code-review.md`) uses this map. A **file pass** reads every file. A **flow pass** traces each flow below end to end, through every file it crosses, and checks the invariants listed against it. When a reviewer finds a flow that is missing, they add it here in the ledger PR.

The library is three public types (`Try`, `Result`, `Result<T>`), so most of the repo is tests, examples and CI. Two areas keep the review small.

## Areas

A file belongs to the first area whose pattern it matches.

| # | Area | Paths | Files | Lines (approx.) |
|---|---|---|---|---|
| 1 | library-docs | `src/`, `tests/`, `benchmarks/`, `examples/`, `docs/`, `docfx_project/`, `changelog/`, `asset/`, root `*.md`, `LICENSE` | 106 | 10,300 |
| 2 | ci-build | `.github/`, `scripts/`, `.githooks/`, `.config/`, and the root build and config files (`Directory.Build.*`, `.editorconfig`, `.globalconfig`, `BannedSymbols.txt`, `global.json`, `*.sln`, `*.sln.DotSettings`, `coverlet.runsettings`, `.gitleaks*`, `.gitattributes`, `.gitignore`, `.template-version`) | 65 | 13,300 |

## Invariants

| Id | Name | Meaning |
|---|---|---|
| I1 | capture-not-throw | Any exception from the delegate, other than `OperationCanceledException`, comes back as a failed `Result` / `Result<T>`; `Try.Run*` never lets it escape. |
| I2 | cancel-rethrown | `OperationCanceledException` is always rethrown, never captured as a `Result` (ADR 0003). An already-cancelled token throws before the delegate runs. |
| I3 | argument-guards | A null delegate throws `ArgumentNullException` (not a failed `Result`). `Result.Failure` rejects null, empty or whitespace messages. `Flatten` / `AnyFailed` / `AllSucceeded` reject a null array and null elements, naming the index. |
| I4 | safe-message | A failed `Result` always has a non-blank `ErrorMessage`: `SafeErrorMessage` falls back to the exception type name and never throws from inside the catch block. Messages are culture-invariant. |
| I5 | value-access | `Result<T>.Value` returns the value on success and throws `InvalidOperationException` on failure. `Succeeded` / `Failed` are always opposite. |
| I6 | success-singleton | `Result.Success()` returns one cached instance (ADR 0004); `Result` stays effectively immutable so sharing it is safe from any thread. |
| I7 | tfm-parity | Behaviour is the same on every target framework (`net462`, `netstandard2.0`, `net8.0`, `net10.0`, `net11.0`). The nullable surface that differs (`Result<T?>` on `NET5_0_OR_GREATER`, `Result<T>` elsewhere) is tracked per TFM (ADR 0002); the `NotNullAttribute` polyfill is internal and only compiled where the BCL lacks it. `IsTrimmable` / `IsAotCompatible` are truthful. |
| I8 | api-stability | Public-surface changes are tracked in the per-TFM `PublicApi/{modern,legacy}` files, pass package validation and the ABI-compatibility check against the last NuGet version, and keep `AssemblyVersion` pinned (ADR 0001). |
| I9 | docs-truthful | XML-doc and README examples compile and match behaviour (`DocExampleCompilationTests`, `ReadmeExampleCompilationTests`); the C#, F# and VB examples build and run against the current API. |
| I10 | fail-closed | A CI or release gate that cannot evaluate fails instead of passing. Coverage, mutation, benchmark, soak and concurrency floors read real results. |

## Flows

| Id | Flow | Path | Invariants |
|---|---|---|---|
| F1 | Synchronous run | `Try.Run(Action)` / `Try.Run<T>(Func<T>)` → null guard → invoke → `Result.Success()` / `Result<T>.Success(value)` or `catch` → `SafeErrorMessage` → `Failure` | I1 I3 I4 I6 I7 |
| F2 | Async run of a sync delegate | `Try.RunAsync(Action, token)` → null guard → `Task.Run(action, token)` → `ConfigureAwait(false)` → `Result`; `OperationCanceledException` rethrown | I1 I2 I3 I4 |
| F3 | Async run of a task | `Try.RunAsync(Func<Task>, token)` / `RunAsync<T>(Func<Task<T>>, token)` → null guard → `token.ThrowIfCancellationRequested` → await → `Result` / `Result<T>`; `OperationCanceledException` rethrown | I1 I2 I3 I4 I7 |
| F4 | Result construction and access | `Result.Success` / `Result.Failure` / `Result(bool, string?)` constructor checks → `Result<T>.Success` / `Failure` → `Value`, `Succeeded`, `Failed`, `ErrorMessage` | I3 I5 I6 I7 |
| F5 | Result aggregation | `Result.Flatten` / `AnyFailed` / `AllSucceeded` (`params Result[]?`) → null and null-element guards → combined result | I3 I4 I6 |
| F6 | Test suites | `Tests.Unit` (`Run*Tests`, `Result*Tests`, `PropertyTests`, `FuzzTests`, `GlobalizationInvarianceTests`, `ZeroAllocationTests`, `TryRunWhitespaceMessageTests`) → `Tests.Concurrency` (`ConcurrencyStressTests`, `concurrency.yaml`) → Stryker (`stryker-config.json`) | I1 I2 I3 I4 I5 I6 I10 |
| F7 | Doc and example truth | XML-doc `<example>` blocks and `README.md` → `DocExampleCompilationTests` / `ReadmeExampleCompilationTests` (`CompileFailureMessage`) → `examples/` C#, F#, VB projects on net462 and net8 → docfx site | I9 I7 |
| F8 | AOT, trim and soak | `IsTrimmable` / `IsAotCompatible` → `tests/Wolfgang.TryPattern.AotSmoke` (`SmokeTypes`) → `Tests.Aot` → `aot-smoke.yaml`; `AotSmokeCoverageTests` keeps the smoke program in step with the API; `benchmarks/Wolfgang.TryPattern.Soak` → `soak.yaml` | I7 I10 |
| F9 | Packaging and release | `Directory.Build.*` → pack → per-TFM PublicAPI analyzers → package validation baseline → `api-compat.yaml` → SourceLink / reproducible build → `release.yaml` → `docfx.yaml` | I8 I7 I10 |
| F10 | CI gates | `pr.yaml` (secrets scan, Detect .NET Projects, changelog fragment, InspectCode, Stages 1–5 with the coverage gate, DevSkim) → `scripts/build-pr.ps1` → stryker, fuzz, benchmarks, CodeQL, semgrep, scorecard, license audit, cross-platform differential | I10 I7 |
| F11 | Repo tooling | `scripts/` (`changelog.ps1`, `format.ps1`, `pin-actions.ps1`, `restack.ps1`, `security-alerts.ps1`, `tfm-parity.ps1`, `Setup-Labels.ps1`, `Fix-BranchRuleset.ps1`, `Validate-DocsDeploy.ps1`) and `.githooks/pre-commit` | I10 |
