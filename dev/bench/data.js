window.BENCHMARK_DATA = {
  "lastUpdate": 1798566388117,
  "repoUrl": "https://github.com/Chris-Wolfgang/Try-Pattern",
  "entries": {
    "BenchmarkDotNet": [
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3a840b09437035ab14b8c7795de48e2dac9e38a",
          "message": "Merge pull request #166 from Chris-Wolfgang/vNext\n\nRelease v0.3.2: canonical maintenance round + AssemblyVersion fix",
          "timestamp": "2026-06-27T17:10:29-04:00",
          "tree_id": "ebd5c5362e24c12f66f744973cc4364cf6975c48",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/b3a840b09437035ab14b8c7795de48e2dac9e38a"
        },
        "date": 1782594872471,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 2501.273443222046,
            "unit": "ns",
            "range": "± 5.122858801890151"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 9789196.69140625,
            "unit": "ns",
            "range": "± 10925.762752249604"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 693283.339453125,
            "unit": "ns",
            "range": "± 7607.952808415729"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 48993311.00645162,
            "unit": "ns",
            "range": "± 1494080.8164064111"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 9710.254013061523,
            "unit": "ns",
            "range": "± 41.93233071363464"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 9755213.1,
            "unit": "ns",
            "range": "± 29402.558866039995"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 47370.66650390625,
            "unit": "ns",
            "range": "± 288.6867121580512"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 21793111.09598214,
            "unit": "ns",
            "range": "± 106154.11349330173"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 2191.1768913269043,
            "unit": "ns",
            "range": "± 2.6780552622815246"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 9906356.197916666,
            "unit": "ns",
            "range": "± 73123.69819301521"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 698820.7652994791,
            "unit": "ns",
            "range": "± 6860.5380115459875"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 50406814.03030303,
            "unit": "ns",
            "range": "± 1203222.114257168"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 9938.262247721354,
            "unit": "ns",
            "range": "± 90.3326959139449"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 9866183.661458334,
            "unit": "ns",
            "range": "± 42577.10099260121"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 46779.46221923828,
            "unit": "ns",
            "range": "± 549.827278179399"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 21830051.927083332,
            "unit": "ns",
            "range": "± 130646.3942251359"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ccee1a04b5f9921f6d38670976451dfcc9b52eaf",
          "message": "chore(deps): bump benchmark-action/github-action-benchmark (#356)\n\nBumps the github-actions group with 1 update: [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark).\n\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/52576c92bccf6ac60c8223ec7eb2565637cae9ba...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\n---\nupdated-dependencies:\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-19T14:51:59-04:00",
          "tree_id": "9487a8eff0fdca821e90c97d1d720e8604ed8f2b",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/ccee1a04b5f9921f6d38670976451dfcc9b52eaf"
        },
        "date": 1789844248992,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 2505.0413773854575,
            "unit": "ns",
            "range": "± 4.997865684808362"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 2382824.3515625,
            "unit": "ns",
            "range": "± 7114.141441793392"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 581995.4389648438,
            "unit": "ns",
            "range": "± 2548.5763729793794"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 13282958.364583334,
            "unit": "ns",
            "range": "± 246191.1046360991"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 7347.305088043213,
            "unit": "ns",
            "range": "± 45.00821461289807"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 2242174.2356770835,
            "unit": "ns",
            "range": "± 8428.398021100598"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 40036.07860310873,
            "unit": "ns",
            "range": "± 137.9290213581013"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 4965281.717447917,
            "unit": "ns",
            "range": "± 43356.09256580377"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e98767b8a0580131061bed44b4d55b8c7ee7d5b",
          "message": "build: mark the net8.0+ assemblies IsAotCompatible and IsTrimmable (#371)\n\nBaseline item 18. Set in the src csproj under a net8.0-or-later\ncondition (the analyzers only exist there); the Release build with\nTreatWarningsAsErrors reports no IL2xxx/IL3xxx findings.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-26T17:32:41-04:00",
          "tree_id": "ea911acf7a8fadf1db9c5f6d0a39d26376de6e2c",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/8e98767b8a0580131061bed44b4d55b8c7ee7d5b"
        },
        "date": 1790458623373,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1371.810043970744,
            "unit": "ns",
            "range": "± 10.015463789124155"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1230497.3645833333,
            "unit": "ns",
            "range": "± 9398.46080860814"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 273967.1217447917,
            "unit": "ns",
            "range": "± 9783.38363052222"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 5798058.390625,
            "unit": "ns",
            "range": "± 10419.381315849128"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 3916.771194458008,
            "unit": "ns",
            "range": "± 56.3744753432902"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1222671.7659505208,
            "unit": "ns",
            "range": "± 6958.839057895006"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 18428.712412516277,
            "unit": "ns",
            "range": "± 277.41502419460704"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 2597007.4973958335,
            "unit": "ns",
            "range": "± 5940.490404431063"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2ab716e4dfd7b77561e92718cb574f23a9f29e5",
          "message": "release: v0.5.0 — trim / Native AOT-compatible (#393)\n\nMINOR: the net8.0+ assemblies are now marked IsAotCompatible/IsTrimmable (#371), new consumer-facing behavior. Public API unchanged (no PublicAPI baseline edits); AssemblyVersion stays 1.0.0.0. CHANGELOG assembled from changelog/unreleased by scripts/changelog.ps1.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-27T15:56:49-04:00",
          "tree_id": "2b9afda20c502a26a5389a45b286782b23c7841d",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/f2ab716e4dfd7b77561e92718cb574f23a9f29e5"
        },
        "date": 1790539097593,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 2504.333938598633,
            "unit": "ns",
            "range": "± 5.006534296503212"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 2344363.482421875,
            "unit": "ns",
            "range": "± 45366.48860780495"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 624271.3974609375,
            "unit": "ns",
            "range": "± 11342.026172614636"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 11994410.25,
            "unit": "ns",
            "range": "± 203228.30107247294"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 6807.361012776692,
            "unit": "ns",
            "range": "± 65.2547580968393"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 2295457.1067708335,
            "unit": "ns",
            "range": "± 9403.398251986375"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 36078.33190917969,
            "unit": "ns",
            "range": "± 796.1308551689518"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 4803217.6328125,
            "unit": "ns",
            "range": "± 27772.94611725449"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd79172fbcf5471d00394384bb1e73e760fb0355",
          "message": "build: PackageValidation baseline 0.4.1 -> 0.5.0 (#395)\n\nPost-release step for v0.5.0: 0.5.0 is indexed on the NuGet flatcontainer, so pack now validates against it.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-27T16:35:05-04:00",
          "tree_id": "0e30e20731f92902cf21910e2c2a295d98f40de7",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/cd79172fbcf5471d00394384bb1e73e760fb0355"
        },
        "date": 1790541394530,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 2193.6394627889,
            "unit": "ns",
            "range": "± 8.436801594853687"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 2283327.5494791665,
            "unit": "ns",
            "range": "± 8968.909383803957"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 566970.2900390625,
            "unit": "ns",
            "range": "± 11483.91513173369"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 10788043.625,
            "unit": "ns",
            "range": "± 134371.38907295067"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 6632.555899302165,
            "unit": "ns",
            "range": "± 65.08725011912189"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 2253538.95703125,
            "unit": "ns",
            "range": "± 21128.541169989447"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 35937.77854410807,
            "unit": "ns",
            "range": "± 818.5343934262241"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 4878522.276041667,
            "unit": "ns",
            "range": "± 14253.971755204831"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e33561931fa77d67f18dc10da3eda3ce95e3174c",
          "message": "build(deps): bump the github-actions group with 4 updates (#494)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [actions/setup-dotnet](https://github.com/actions/setup-dotnet), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\nUpdates `github/codeql-action/init` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `github/codeql-action/analyze` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-08T20:19:26-05:00",
          "tree_id": "8b520c8cf6e59bbd36fd0ad257c69d614e763824",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/e33561931fa77d67f18dc10da3eda3ce95e3174c"
        },
        "date": 1794187469057,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1653.6172873179119,
            "unit": "ns",
            "range": "± 17.385198216618825"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1711113.6741536458,
            "unit": "ns",
            "range": "± 15404.569339872542"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 381470.8614095052,
            "unit": "ns",
            "range": "± 1063.497251945833"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 8046366.46875,
            "unit": "ns",
            "range": "± 78456.12258835741"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 5563.250625610352,
            "unit": "ns",
            "range": "± 128.8485851031944"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1754655.9680989583,
            "unit": "ns",
            "range": "± 2811.418723276248"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 30297.842783610027,
            "unit": "ns",
            "range": "± 195.70362042496018"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 3752152.0026041665,
            "unit": "ns",
            "range": "± 5862.503207682021"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c83905947812b29945067133a89872461a4bfd79",
          "message": "chore(pack): stop requiring licence acceptance for the MIT package (#477)\n\nPackageRequireLicenseAcceptance=True makes Visual Studio show an\naccept-licence prompt on install. MIT does not require acceptance, so the\nprompt is only friction.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T21:44:18-05:00",
          "tree_id": "4f737bfd79456fe2bf253e8951bdc9e69fa91c32",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/c83905947812b29945067133a89872461a4bfd79"
        },
        "date": 1794192355829,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1659.6732730865479,
            "unit": "ns",
            "range": "± 24.677304951591513"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1716182.2688802083,
            "unit": "ns",
            "range": "± 17874.832233424488"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 369019.6393229167,
            "unit": "ns",
            "range": "± 11294.15105732223"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 8058436.625,
            "unit": "ns",
            "range": "± 68227.29733054445"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 5468.215293884277,
            "unit": "ns",
            "range": "± 36.79634561108848"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1674756.8916015625,
            "unit": "ns",
            "range": "± 6286.45804602367"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 29538.61587524414,
            "unit": "ns",
            "range": "± 582.0673290132264"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 3701385.640625,
            "unit": "ns",
            "range": "± 43200.24929783573"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89aaff12b059d8746c5e06fa49130173e19018f5",
          "message": "docs: align XML docs and ADRs with the v0.4.0 behaviour (#453)\n\n- Try: class <remarks> states the SafeErrorMessage fallback (#273); each\n  overload's <returns> references it.\n- Result/Result<T> ctors: \"error message\", not \"exception information\";\n  Result<T> ctor remark says null or empty on success (both become null).\n- Flatten: ErrorMessage as a <see cref>.\n- ADR 0003/0004: snippets match the code (SafeErrorMessage(ex),\n  errorMessage: null) with a dated transcription note.\n- ResultTests: drop a hard-coded Result.cs line number from a comment.\n\nRefs #435\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T09:23:55-05:00",
          "tree_id": "fbff40acc15771364d584b2e5133a9d68401c384",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/89aaff12b059d8746c5e06fa49130173e19018f5"
        },
        "date": 1794493749826,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1452.9420744578044,
            "unit": "ns",
            "range": "± 21.106835027479033"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1353720.5361328125,
            "unit": "ns",
            "range": "± 96131.9063035297"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 324093.64371744794,
            "unit": "ns",
            "range": "± 2538.1070054861025"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 6451258.231770833,
            "unit": "ns",
            "range": "± 99774.75434103949"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 4872.694163004558,
            "unit": "ns",
            "range": "± 15.12594209760423"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1291287.3681640625,
            "unit": "ns",
            "range": "± 3284.97977668657"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 22460.130930582684,
            "unit": "ns",
            "range": "± 947.5746588501625"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 2759724.7109375,
            "unit": "ns",
            "range": "± 10857.2855167187"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2da2ffbb0e65217adc1119e3f6e301025fc00643",
          "message": "tests/.editorconfig: drop unused and no-longer-needed suppressions (#457)\n\n- S1215, S6562, S6610, xUnit2013: template boilerplate; nothing in tests/\n  triggers them (xUnit2013 needs xunit.analyzers, not referenced).\n- S2930, S2699, S1481: their only justifications (undisposed CTS, the\n  assert-less \"does not throw\" test) are gone after #456.\n- Section header: this file is the single source for test-scope\n  suppressions once the csproj <NoWarn> blocks are removed.\n\nRefs #439, #437\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T16:14:36-05:00",
          "tree_id": "6ad1412b2f0fbc06b55728fa6e7c7b988b750960",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/2da2ffbb0e65217adc1119e3f6e301025fc00643"
        },
        "date": 1794518265817,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 12.753652016321817,
            "unit": "ns",
            "range": "± 0.20310793399702579"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 18.272124181191128,
            "unit": "ns",
            "range": "± 0.27571378929785767"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 258.3052142461141,
            "unit": "ns",
            "range": "± 4.078519945070249"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 10.458071077863375,
            "unit": "ns",
            "range": "± 0.056635009593920094"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 10.40492032468319,
            "unit": "ns",
            "range": "± 0.2113904175068463"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 2191.5679410298667,
            "unit": "ns",
            "range": "± 3.4275395943974836"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 2213167.7122395835,
            "unit": "ns",
            "range": "± 10214.27846811344"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 572970.4049479166,
            "unit": "ns",
            "range": "± 12302.219523930882"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 11392217.84375,
            "unit": "ns",
            "range": "± 323894.63063206867"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 6956.983664194743,
            "unit": "ns",
            "range": "± 25.988567875442524"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 2189122.8020833335,
            "unit": "ns",
            "range": "± 12242.356839802635"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 38928.500244140625,
            "unit": "ns",
            "range": "± 1526.819445672285"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 4834655.846354167,
            "unit": "ns",
            "range": "± 36343.616728622546"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90b1447b7fd602140a0121f76979c201b3f57bc4",
          "message": "Align Microsoft.NET.Test.Sdk to 17.13.0 on every test slot (#439) (#476)\n\nThe Unit test project pinned Microsoft.NET.Test.Sdk to 17.11.1 (net462-\nnet481, net5.0), 17.12.0 (net6.0/net7.0) and 17.13.0 (net8.0+) with no\ncomment. The 17.11.1, 17.12.0 and 17.13.0 nuspecs declare the same\ndependency groups (net462 and netcoreapp3.1), so the split was not a\nTFM-support limit. All slots now use 17.13.0, the version the net8.0+\nslot and the Concurrency project already use.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T17:30:12-05:00",
          "tree_id": "d1afcce278a1687e88bd2b862c407e21393e17d2",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/90b1447b7fd602140a0121f76979c201b3f57bc4"
        },
        "date": 1794523151323,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 5.022242963314056,
            "unit": "ns",
            "range": "± 0.019761495963195815"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 10.243039528528849,
            "unit": "ns",
            "range": "± 0.09815846094301553"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 120.92573563257854,
            "unit": "ns",
            "range": "± 0.85760641722521"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 4.179766692221165,
            "unit": "ns",
            "range": "± 0.23167360638615322"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 3.968304418027401,
            "unit": "ns",
            "range": "± 0.03015515255243098"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1344.11976369222,
            "unit": "ns",
            "range": "± 1.6583996588864656"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1184176.3151041667,
            "unit": "ns",
            "range": "± 3561.2152240014357"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 269381.95524088544,
            "unit": "ns",
            "range": "± 5721.710941540431"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 6218703.524739583,
            "unit": "ns",
            "range": "± 93002.66106149035"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 4134.010999043782,
            "unit": "ns",
            "range": "± 45.19628830699804"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1200383.9524739583,
            "unit": "ns",
            "range": "± 24147.630182572877"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 18808.143412272137,
            "unit": "ns",
            "range": "± 44.106729293988586"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 2514903.1959635415,
            "unit": "ns",
            "range": "± 5445.368469446395"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "91d5358e4fe209747a73fc4868be51e8a4779742",
          "message": "docs(reproducible-build): describe the cross-OS byte-identical build (#510)\n\nMoved from #429 so that PR stays configuration-only for the Protected\nFiles Guard. Content is #429's original docs/REPRODUCIBLE-BUILD.md change.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T20:24:24-05:00",
          "tree_id": "03d300a6e8350113f023797238296ef79c67b8e0",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/91d5358e4fe209747a73fc4868be51e8a4779742"
        },
        "date": 1794533282668,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 9.130126347144445,
            "unit": "ns",
            "range": "± 0.1419598821376465"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 15.139345477024714,
            "unit": "ns",
            "range": "± 0.43631584811903273"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 196.69713672002158,
            "unit": "ns",
            "range": "± 5.976607111001373"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 8.243144690990448,
            "unit": "ns",
            "range": "± 0.04839273411059646"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 8.047743951280912,
            "unit": "ns",
            "range": "± 0.013481685499404704"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1670.242436726888,
            "unit": "ns",
            "range": "± 27.9657795864851"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1714008.3658854167,
            "unit": "ns",
            "range": "± 12870.130221123834"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 447412.962890625,
            "unit": "ns",
            "range": "± 10651.283380735647"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 7838455.307291667,
            "unit": "ns",
            "range": "± 83445.0772635253"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 5630.6723225911455,
            "unit": "ns",
            "range": "± 93.91897007320077"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1698926.6875,
            "unit": "ns",
            "range": "± 2578.4980002997077"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 30292.55974324544,
            "unit": "ns",
            "range": "± 108.51840599685231"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 3652991.9453125,
            "unit": "ns",
            "range": "± 15982.720761879358"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "efc4a3c75db020a3451546c583a9da8e62664ddc",
          "message": "ci: install the .NET 11.0.x SDK and keep net11.0 in every test stage (#516)\n\nSync of repo-template#831 for #503: 11.0.x beside 10.0.x in every\nsetup-dotnet step (25 steps, 19 workflows, including this repo's own\nworkflows), 11\\.0 in the 8 pr.yaml TFM filters and the build-pr.ps1\nStage 2 mirror. Job names unchanged (required checks).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T17:30:12-05:00",
          "tree_id": "41f2a2300648f7b948fa4ebd9936d1e94866b975",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/efc4a3c75db020a3451546c583a9da8e62664ddc"
        },
        "date": 1794695547997,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 4.596754347284635,
            "unit": "ns",
            "range": "± 0.24733390623768337"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 10.21386824051539,
            "unit": "ns",
            "range": "± 0.0905962538643222"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 128.73331586519876,
            "unit": "ns",
            "range": "± 3.2011752536148057"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 4.039423545201619,
            "unit": "ns",
            "range": "± 0.009767770321925454"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 4.180149580041568,
            "unit": "ns",
            "range": "± 0.16832756196884852"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1382.7509301503499,
            "unit": "ns",
            "range": "± 21.992236854777886"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1213406.8831380208,
            "unit": "ns",
            "range": "± 4435.599429263637"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 276497.4580078125,
            "unit": "ns",
            "range": "± 5838.99333972979"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 6342619.139322917,
            "unit": "ns",
            "range": "± 87079.05291588814"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 4043.652234395345,
            "unit": "ns",
            "range": "± 62.21799683817094"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1234559.6500651042,
            "unit": "ns",
            "range": "± 28910.341851093555"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 19139.145009358723,
            "unit": "ns",
            "range": "± 230.2777259747837"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 2680981.8841145835,
            "unit": "ns",
            "range": "± 26649.774942905475"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cdaaa717c4e57d2be41281688981d4666026efd0",
          "message": "build: add net11.0 to the package and the unit tests (#503, part 2) (#517)\n\n* ci: install the .NET 11.0.x SDK and keep net11.0 in every test stage\n\nSync of repo-template#831 for #503: 11.0.x beside 10.0.x in every\nsetup-dotnet step (25 steps, 19 workflows, including this repo's own\nworkflows), 11\\.0 in the 8 pr.yaml TFM filters and the build-pr.ps1\nStage 2 mirror. Job names unchanged (required checks).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* build: add net11.0 to the package and the unit tests\n\n#503: net11.0 after net10.0 in the library and Tests.Unit TargetFrameworks\n(single line), net11.0 in the modern test-package slot (xunit runner 3.x),\nglobal.json pinned to the 11.0.100 SDK (latestFeature), and a feature\nchangelog fragment. Needs the CI SDK change below it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* build: compile net11.0 against the NuGet targeting pack\n\nSDK 11.0.100 bundles a different build of Microsoft.NETCore.App.Ref on Linux\nand Windows: the facade reference assemblies carry other MVIDs. The IL is\nidentical, but the PDB's referenced-assembly records differ, so the cross-OS\ncompare failed for net11.0 only. Restore now downloads the pack from NuGet,\nwhich is one artifact for every OS. Same fix as IEnumerable-Extensions#653,\nIEquatable-Extensions#862 and Hawsey#1130, where the compare went green.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T18:25:03-05:00",
          "tree_id": "7e1b5382aad5dab42673e37e1a890394c01830d6",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/cdaaa717c4e57d2be41281688981d4666026efd0"
        },
        "date": 1794698852461,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 8.75948952138424,
            "unit": "ns",
            "range": "± 0.050334907142394976"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 14.073665092388788,
            "unit": "ns",
            "range": "± 0.14688494008338196"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 200.0880518356959,
            "unit": "ns",
            "range": "± 16.013676802859365"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 8.026680881778399,
            "unit": "ns",
            "range": "± 0.04596130334529403"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 8.033059100310007,
            "unit": "ns",
            "range": "± 0.01753059977908178"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1644.703519821167,
            "unit": "ns",
            "range": "± 1.1720980450791454"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1682263.0397135417,
            "unit": "ns",
            "range": "± 5802.212583821151"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 386272.9358723958,
            "unit": "ns",
            "range": "± 14922.142418602303"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 8354719.377604167,
            "unit": "ns",
            "range": "± 127055.127767202"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 5644.196042378743,
            "unit": "ns",
            "range": "± 113.50113374962447"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1687543.1959635417,
            "unit": "ns",
            "range": "± 4898.991575272519"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 30570.94548543294,
            "unit": "ns",
            "range": "± 168.54484166836096"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 3678143.6002604165,
            "unit": "ns",
            "range": "± 2908.2438084281134"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "ac6b5d7bae7d6ca1cb3f7fe653dc699ed08779ed",
          "message": "build(sln): add the Soak project, two workflows and docs/adr + migrations (#540) (#546)\n\n* build(sln): add the Soak project, two workflows and docs/adr + docs/migrations (#540)\n\nThe Soak harness (added in #465) was missing from TryPattern.sln, so\nsolution-level build, format and InspectCode skipped it. soak.yaml,\nprotected-files.yaml and the docs/adr and docs/migrations folders were\nmissing from the solution items.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(soak): clear the InspectCode warnings now that Soak is in the solution (#540)\n\nAdding the Soak project to TryPattern.sln puts it under InspectCode for the\nfirst time; jb inspectcode reported 10 warnings, all in Program.cs:\n\n- RedundantUsingDirective: drop `using Wolfgang.TryPattern;`.\n- AccessToDisposedClosure: capture cts.Token in a local before the lambdas.\n- AccessToModifiedClosure: copy the loop counter into a per-iteration local.\n- MA0015 x4: pass the parameter name to ArgumentException.\n- S127: advance the option loop by two in the for header.\n- S6618: string.Create(CultureInfo.InvariantCulture, ...) instead of\n  FormattableString.Invariant.\n- S1215: a narrow pragma around the one forced collection, which is the\n  harness's measurement.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T08:53:44-05:00",
          "tree_id": "5fb29971d568616958cda1c73df5a0c648a87118",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/ac6b5d7bae7d6ca1cb3f7fe653dc699ed08779ed"
        },
        "date": 1795269453116,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 4.94245769828558,
            "unit": "ns",
            "range": "± 0.06590497951742891"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 10.245096986492475,
            "unit": "ns",
            "range": "± 0.2784013310636426"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 145.24228326479593,
            "unit": "ns",
            "range": "± 11.364851866038457"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 4.245851578811805,
            "unit": "ns",
            "range": "± 0.17851091200583455"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 4.175172179937363,
            "unit": "ns",
            "range": "± 0.012185681776513394"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1438.229253768921,
            "unit": "ns",
            "range": "± 9.979720249890171"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1264145.81640625,
            "unit": "ns",
            "range": "± 15314.565301391685"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 327645.1647135417,
            "unit": "ns",
            "range": "± 10080.40077216137"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 5807405.833333333,
            "unit": "ns",
            "range": "± 123630.01652192425"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 4511.968966166179,
            "unit": "ns",
            "range": "± 247.0105674027793"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1288286.6969401042,
            "unit": "ns",
            "range": "± 37957.5438691406"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 21008.471801757812,
            "unit": "ns",
            "range": "± 205.2292213611754"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 2713383.6790364585,
            "unit": "ns",
            "range": "± 23319.34424658428"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b3cb19063ff196825e3e9369662bef159de5e3c",
          "message": "docs: list Tests.Aot and Soak, and how to run the AOT suite (#567) (#572)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-26T12:14:10-05:00",
          "tree_id": "2745b59e6b396419c0fca826ae31cbc3d64e988b",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/2b3cb19063ff196825e3e9369662bef159de5e3c"
        },
        "date": 1795713436935,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 10.02538857360681,
            "unit": "ns",
            "range": "± 0.003910580049190338"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 17.38896444439888,
            "unit": "ns",
            "range": "± 0.011897834009320525"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 231.59235445658365,
            "unit": "ns",
            "range": "± 3.2647430565355613"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 9.07214866578579,
            "unit": "ns",
            "range": "± 0.020931111685480397"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 8.997290387749672,
            "unit": "ns",
            "range": "± 0.018054635824173715"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1842.9467487335205,
            "unit": "ns",
            "range": "± 5.249404921285652"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1483837.4534505208,
            "unit": "ns",
            "range": "± 8350.870614110827"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 716760.0066731771,
            "unit": "ns",
            "range": "± 28421.322276962885"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 7738207.458333333,
            "unit": "ns",
            "range": "± 292999.9828965032"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_Success",
            "value": 21559.684824625652,
            "unit": "ns",
            "range": "± 126.60903684097951"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_WithException",
            "value": 3283680.7994791665,
            "unit": "ns",
            "range": "± 26370.90662031129"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 7471.884572347005,
            "unit": "ns",
            "range": "± 255.24972752775756"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1470230.1422526042,
            "unit": "ns",
            "range": "± 3255.163896307306"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 34058.21643066406,
            "unit": "ns",
            "range": "± 839.9503860894554"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 3311743.7845052085,
            "unit": "ns",
            "range": "± 25186.81746673486"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "001fe25b9ba9869a3c872491024181e1dd23ae00",
          "message": "chore(tests): drop the stale MA0012 suppression from tests/.editorconfig (#578) (#583)\n\nNo test throws NullReferenceException since #575, so the reason no\nlonger holds and MA0012 can run on test code again.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T13:52:54-05:00",
          "tree_id": "d26964f485cffc05c294f9e9067dc4cc7e83bf04",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/001fe25b9ba9869a3c872491024181e1dd23ae00"
        },
        "date": 1795892211966,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 8.11798353989919,
            "unit": "ns",
            "range": "± 0.06391099736091922"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 20.327083905537922,
            "unit": "ns",
            "range": "± 0.10220175215544466"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 305.14300568898517,
            "unit": "ns",
            "range": "± 0.6068859810490427"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 9.78944485882918,
            "unit": "ns",
            "range": "± 0.03630838817831943"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 9.758434052268663,
            "unit": "ns",
            "range": "± 0.01652105086895172"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 2116.424257914225,
            "unit": "ns",
            "range": "± 34.23360402340885"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 2053758.1764322917,
            "unit": "ns",
            "range": "± 34714.21970468022"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 827493.8932291666,
            "unit": "ns",
            "range": "± 4601.602507468878"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 11263207.807291666,
            "unit": "ns",
            "range": "± 22243.19507758179"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_Success",
            "value": 31922.472910563152,
            "unit": "ns",
            "range": "± 107.60592104728386"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_WithException",
            "value": 4522430.3125,
            "unit": "ns",
            "range": "± 32258.5345863871"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 8916.142766316732,
            "unit": "ns",
            "range": "± 49.76604466258151"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 2060904.185546875,
            "unit": "ns",
            "range": "± 38851.09996085464"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 49912.894663492836,
            "unit": "ns",
            "range": "± 60.30687233338742"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 4472576.798177083,
            "unit": "ns",
            "range": "± 35893.2191821071"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4f52651d222ad2fb71e759e555d12270c8176250",
          "message": "ci(stryker): break threshold 89 (low 90, high 95) (#589) (#604)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-29T09:57:43-05:00",
          "tree_id": "98352875e031862c569f03e4ada6f4a8d3ae08c0",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/4f52651d222ad2fb71e759e555d12270c8176250"
        },
        "date": 1795964428731,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 10.278513471285502,
            "unit": "ns",
            "range": "± 0.01730560153290741"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 11.283564994732538,
            "unit": "ns",
            "range": "± 0.01856610476118123"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 121.23046104113261,
            "unit": "ns",
            "range": "± 1.2190059897105086"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 8.98843389749527,
            "unit": "ns",
            "range": "± 0.03361905370166545"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 9.009871765971184,
            "unit": "ns",
            "range": "± 0.047420408519492946"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1352.293638865153,
            "unit": "ns",
            "range": "± 6.404103098866891"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1181633.4625651042,
            "unit": "ns",
            "range": "± 9218.307218472666"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 271604.31689453125,
            "unit": "ns",
            "range": "± 5447.479094662343"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 5768727.165364583,
            "unit": "ns",
            "range": "± 53683.300916038716"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_Success",
            "value": 12806.203206380209,
            "unit": "ns",
            "range": "± 213.43492961537478"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_WithException",
            "value": 2523521.10546875,
            "unit": "ns",
            "range": "± 3804.6103769274455"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 4108.086608886719,
            "unit": "ns",
            "range": "± 35.88223513468357"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1180194.7291666667,
            "unit": "ns",
            "range": "± 6928.485654285826"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 18043.348175048828,
            "unit": "ns",
            "range": "± 264.6419871360114"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 2526754.046875,
            "unit": "ns",
            "range": "± 12786.140157768861"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78b13d9dc16c010bf4beef952e7bb8e2b779b6d3",
          "message": "Release v0.6.0 — Try.RunAsync(Func<Task>) overload (#611)\n\n* release: v0.6.0\n\nMINOR bump from v0.5.0 under the 0.x policy (any v0.* release takes the next\nminor). The release adds new public API: Try.RunAsync(Func<Task>, CancellationToken)\n(#537), plus a net11.0 build. This commit folds the top-level PublicAPI.Unshipped entry\ninto Shipped (the modern/ and legacy/ Unshipped files were already empty),\nassembles CHANGELOG [0.6.0] from the changelog/unreleased fragments, and bumps\n<Version> to 0.6.0. AssemblyVersion stays pinned at 1.0.0.0.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the no-changelog label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T12:37:42-05:00",
          "tree_id": "58e11306add5e0a3ea4f1f180d08907eb5098bc4",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/78b13d9dc16c010bf4beef952e7bb8e2b779b6d3"
        },
        "date": 1796665213689,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 11.196254496773085,
            "unit": "ns",
            "range": "± 0.25840548091668664"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 12.83833826581637,
            "unit": "ns",
            "range": "± 0.012209977491007294"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 159.48898355166116,
            "unit": "ns",
            "range": "± 1.3111692784025626"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 9.882099136710167,
            "unit": "ns",
            "range": "± 0.08241451099932363"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 9.740522628029188,
            "unit": "ns",
            "range": "± 0.09384939053167028"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1216.4742685953777,
            "unit": "ns",
            "range": "± 10.600041109369181"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1325575.62890625,
            "unit": "ns",
            "range": "± 75270.51264229848"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 331085.24365234375,
            "unit": "ns",
            "range": "± 18378.259060702563"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 6204838.411458333,
            "unit": "ns",
            "range": "± 73004.0733490873"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_Success",
            "value": 14479.681508382162,
            "unit": "ns",
            "range": "± 71.41412132976723"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_WithException",
            "value": 2769204.4296875,
            "unit": "ns",
            "range": "± 13264.396022858016"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 4495.0201899210615,
            "unit": "ns",
            "range": "± 153.35990956928418"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1271504.88671875,
            "unit": "ns",
            "range": "± 3090.535245566962"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 21717.375295003254,
            "unit": "ns",
            "range": "± 257.21954154290745"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 2742014.4498697915,
            "unit": "ns",
            "range": "± 24035.58631551683"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3dfba627141275619c40f932781f675aa162bbf8",
          "message": "chore(pack): advance PackageValidation baseline to 0.6.0 (#614)\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T22:24:47-05:00",
          "tree_id": "c7fbe69e95388c7e23f186955d105d9c73ca4233",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/3dfba627141275619c40f932781f675aa162bbf8"
        },
        "date": 1796701064119,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 11.08695837855339,
            "unit": "ns",
            "range": "± 0.026758980833722325"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 13.13304595152537,
            "unit": "ns",
            "range": "± 0.7996228412524277"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 145.0767220656077,
            "unit": "ns",
            "range": "± 4.124861391441517"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 9.596072117487589,
            "unit": "ns",
            "range": "± 0.1686733451409208"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 9.888243531187376,
            "unit": "ns",
            "range": "± 0.17965190615528254"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1504.0599772135417,
            "unit": "ns",
            "range": "± 13.548668573691288"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1304928.2975260417,
            "unit": "ns",
            "range": "± 8884.46349073897"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 359871.9954427083,
            "unit": "ns",
            "range": "± 948.5226259525824"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 6749515.994791667,
            "unit": "ns",
            "range": "± 186008.34865519073"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_Success",
            "value": 14199.560399373373,
            "unit": "ns",
            "range": "± 307.5791703652818"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_WithException",
            "value": 2834627.8606770835,
            "unit": "ns",
            "range": "± 16746.519980299843"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 4323.614301045735,
            "unit": "ns",
            "range": "± 100.81949543933811"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1313596.8772786458,
            "unit": "ns",
            "range": "± 38532.314983119126"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 23647.547393798828,
            "unit": "ns",
            "range": "± 1213.9083618568254"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 2879323.6171875,
            "unit": "ns",
            "range": "± 120621.24286473297"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "d03ece53a7fae919fc448754de97dfea7de9646e",
          "message": "release: v0.6.1\n\nPATCH from 0.6.0: two fixes and no new public surface. The version comes\nfrom scripts/changelog.ps1, which derives a patch from fix, docs and\ninternal fragments.\n\n- <Version> 0.6.0 -> 0.6.1 (AssemblyVersion stays 1.0.0.0, the package\n  validation baseline stays 0.6.0).\n- CHANGELOG: the four fragments assembled into [0.6.1] - 2026-12-28.\n- PublicAPI: the RunAsync<T> annotation change folded from Unshipped into\n  the modern Shipped baseline.\n- getting-started.md install snippet shows 0.6.1.\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-29T12:43:25-05:00",
          "tree_id": "b0756fd4ad0e1f27b18521ec42fa51ba2083a4bc",
          "url": "https://github.com/Chris-Wolfgang/Try-Pattern/commit/d03ece53a7fae919fc448754de97dfea7de9646e"
        },
        "date": 1798566386696,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllSucceeded",
            "value": 11.504352788130442,
            "unit": "ns",
            "range": "± 0.06715635179178804"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_OneFailed",
            "value": 19.207288841406505,
            "unit": "ns",
            "range": "± 0.11134488222004037"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.Flatten_AllFailed",
            "value": 189.30793595314026,
            "unit": "ns",
            "range": "± 0.593705004790747"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AnyFailed_AllSucceeded",
            "value": 12.282292405764261,
            "unit": "ns",
            "range": "± 0.04592203180130812"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.ResultBenchmarks.AllSucceeded_AllSucceeded",
            "value": 11.963997016350428,
            "unit": "ns",
            "range": "± 0.4234512039066703"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_Success",
            "value": 1568.5651270548503,
            "unit": "ns",
            "range": "± 3.0790591627901556"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Action_WithException",
            "value": 1465901.7369791667,
            "unit": "ns",
            "range": "± 4958.847203422631"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_Success",
            "value": 730845.4099934896,
            "unit": "ns",
            "range": "± 11551.48357609454"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Action_WithException",
            "value": 7185775.4296875,
            "unit": "ns",
            "range": "± 24679.684077768638"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_Success",
            "value": 19845.435913085938,
            "unit": "ns",
            "range": "± 343.6629845770034"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_FuncTask_WithException",
            "value": 3195731.6119791665,
            "unit": "ns",
            "range": "± 27087.088752299613"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_Success",
            "value": 6007.201642354329,
            "unit": "ns",
            "range": "± 8.946150374040007"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.Run_Func_WithException",
            "value": 1467165.7916666667,
            "unit": "ns",
            "range": "± 8379.368927729136"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_Success",
            "value": 28890.67271931966,
            "unit": "ns",
            "range": "± 134.7266658191125"
          },
          {
            "name": "Wolfgang.TryPattern.Benchmarks.TryBenchmarks.RunAsync_Func_WithException",
            "value": 3158583.9192708335,
            "unit": "ns",
            "range": "± 7301.818720726067"
          }
        ]
      }
    ]
  }
}