# Mutation testing (Stryker.NET)

Mutation testing measures how effective the test suite is: Stryker
rewrites the source under test with tiny behavioural changes ("mutants"
— e.g. flipping `<` to `<=`, removing a `!`, replacing a return with
`default`) and checks whether the test suite catches each one. A
mutant that survives ("mutant survives") is a mutation the tests do
not detect — an unenforced piece of behaviour.

## Enforcement

`.github/workflows/stryker.yaml` runs Stryker on:

- **`pull_request`** targeting `main` or `develop` (paths-filtered to
  `src/`, `tests/`, and the workflow itself) —
  **this is the release gate**.
- Manual `workflow_dispatch`.
- Weekly Sunday 06:00 UTC (drift catch — external analyzers or SDK
  updates can change the mutant set even with no code change).

`tests/Wolfgang.TryPattern.Tests.Unit/stryker-config.json` sets `thresholds.break` — the mutation score
percentage below which `dotnet stryker` itself exits non-zero. A PR
that regresses below the break threshold fails the workflow and blocks
merge.

## The break threshold

Current: **89%**. Raised from the 60% starting floor after five
consecutive `stryker.yaml` runs (2026-11-27 to 2026-11-29, ending with
the weekly run 46232813098 on main `f3d44d0`) all reported a mutation
score of 92.24%; 92 - 3 = 89 under the policy below.

Stryker requires `high >= low >= break`, so `low` moved from 75 to 90
and `high` from 90 to 95 with it (they only colour the report).

**Ratchet-up policy**: once we have 2–3 consecutive PR / weekly runs
showing an observed score of X%, bump the break threshold to `X - 3`
(3-point jitter tolerance) in a follow-up PR. Never lower the
threshold to accommodate a regression — investigate the regression
first.

## Surviving mutants

When Stryker reports a surviving mutant, it means the tests do not
enforce the piece of behaviour the mutant altered. File an issue
labelled `maintenance - testing` (titled `mutation survives: <file>:<line>`)
with:

1. The source file + line the mutant was introduced at (from the
   Stryker HTML report artifact).
2. The mutation kind (e.g. "conditional boundary → `<` to `<=`").
3. A one-line proposal for the test that would catch it.

Fix by adding the missing test — do not suppress the mutant unless it
is a genuine equivalent mutant (a mutation that changes source but not
observable behaviour). Equivalent mutants are rare and require a
justification comment.

### Triage of the 2026-11-29 report (main `f3d44d0`)

The weekly run 46232813098 reported 8 survivors and 1 NoCoverage mutant:

| Location | Mutation | Outcome |
|---|---|---|
| `Result.cs:52` | message string → `""` (success ctor) | test added (#589) |
| `Result.cs:66` | message string → `""` (failure ctor) | test added (#589) |
| `Result.cs:84` | `Failure` guard → `false` | test added (#589) |
| `Result.cs:85` | `Failure` message → `""` | test added (#589) |
| `Result.cs:345` | `Result<T>.Failure` guard → `false` | test added (#588) |
| `Result.cs:346` | `Result<T>.Failure` message → `""` (NoCoverage) | test added (#588) |
| `Try.cs:194` | `ConfigureAwait(false)` → `true` | equivalent |
| `Try.cs:287` | `ConfigureAwait(false)` → `true` | equivalent |
| `Try.cs:345` | `ConfigureAwait(false)` → `true` | equivalent |

The three `ConfigureAwait` mutants are equivalent under test: the test
runner has no `SynchronizationContext`, so resuming on the captured
context and resuming on the thread pool behave the same. `false` stays
because library code must not capture a caller's UI or request context.

## Local run

```bash
dotnet tool install -g dotnet-stryker
cd tests/Wolfgang.TryPattern.Tests.Unit
dotnet stryker
```

Run it **from the test project directory**, where it picks up
`stryker-config.json` automatically. Report lands under
`tests/Wolfgang.TryPattern.Tests.Unit/StrykerOutput/<timestamp>/reports/mutation-report.html`.

Do not run it from the repository root. With `TryPattern.sln` in the
working directory Stryker switches to solution mode and analyses every
project, including `examples/VB.*.vbproj`. Stryker's Buildalyzer ships an
older `Microsoft.CodeAnalysis.VisualBasic` than the .NET 10 SDK's Roslyn,
so the VB parser fails with `TypeLoadException: Roslyn.Utilities.IObjectWritable`
(stryker-mutator/stryker-net#3666, #281 here).
