#if NET8_0_OR_GREATER
// README code-fence rot detection — companion to DocExampleCompilationTests
// which covers the XML `<example>` blocks. README code fences drift
// silently otherwise; the code-review that surfaced this file caught a
// `Result<Customer>` → `Result<Customer?>` mismatch that had shipped
// twice.
//
// Not every fence is compilable at the test-project boundary — the
// Web API / SqlConnection / EF dbContext examples use frameworks the
// test project deliberately does not reference. Fences containing
// a SkipMarkers string are SKIPPED. What this file enforces:
// - README.md: Quick Start (action, function, async), Cancellation
//   support and Combining Results. Skipped: the Real-World Examples
//   (SqlConnection, dbContext, [ApiController], orderService.).
// - docfx_project/docs/*.md (the published pages): every fence except
//   the ones declaring members (`public Result`) or using a logger.
// The wrapper class supplies the free names the fences use
// (httpClient, url, name, ValidateName, ...) as stub members.
//
// TFM-guarded to net8+ for Roslyn availability — identical guard to
// DocExampleCompilationTests.

using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Xunit.Sdk;

namespace Wolfgang.TryPattern.Tests.Unit;

public class ReadmeExampleCompilationTests
{
    private const string SnippetPreamble = """
        using System;
        using System.Collections.Generic;
        using System.IO;
        using System.Linq;
        using System.Threading;
        using System.Threading.Tasks;
        using Wolfgang.TryPattern;
        """;

    // Fences containing any of these substrings need frameworks the
    // test project doesn't reference (ASP.NET Core, SqlClient, EF).
    // Compile-checking them would require dragging those packages
    // into the test csproj — heavy dependency for questionable value.
    // Skip with a note; the intent is to catch rot in fences that
    // exclusively use the Try / Result surface.
    private static readonly string[] SkipMarkers =
    {
        "SqlConnection",
        "SqlCommand",
        "[ApiController]",
        "[HttpGet",
        "[HttpPut",
        "[HttpDelete",
        "dbContext",
        "IActionResult",
        "orderService.",
        "emailService.",
        "ValidateCustomer",
        // docfx pages: member declarations cannot go in a method body,
        // and the "before" example in introduction.md uses an ILogger.
        "public Result",
        "logger.",
    };

    private static readonly Assembly LibraryAssembly = typeof(Try).Assembly;


    public static IEnumerable<object[]> AllReadmeFences()
    {
        // LocateReadme returns a non-existent path when nothing is found,
        // so ReadAllText throws FileNotFoundException naming it.
        string readmePath = LocateReadme();
        foreach (object[] fence in FencesIn(readmePath))
        {
            yield return fence;
        }
    }



    public static IEnumerable<object[]> AllDocfxFences()
    {
        string docsDir = Path.Combine(Path.GetDirectoryName(LocateReadme())!, "docfx_project", "docs");
        // Directory.GetFiles throws DirectoryNotFoundException naming the
        // path if the docs folder moved, so a move cannot silently
        // produce zero cases.
        foreach (string page in Directory.GetFiles(docsDir, "*.md").OrderBy(p => p, StringComparer.Ordinal))
        {
            foreach (object[] fence in FencesIn(page))
            {
                yield return new[] { Path.GetFileName(page), fence[0], fence[1] };
            }
        }
    }



    private static IEnumerable<object[]> FencesIn(string markdownPath)
    {
        string content = File.ReadAllText(markdownPath);
        // Matches ```csharp\n...content...\n``` — the ``` opener/closer
        // must start its own line, after optional indentation (setup.md
        // nests fences in a numbered list). `Singleline` lets `.`
        // cross newlines; the inner named group is non-greedy to stop
        // at the nearest closing fence. NonBacktracking + ExplicitCapture
        // keep the regex ReDoS-safe on hostile inputs.
        var regex = new Regex(
            @"^[ \t]*```csharp\s*\r?\n(?<snippet>.*?)\r?\n[ \t]*```",
            RegexOptions.Multiline | RegexOptions.Singleline | RegexOptions.ExplicitCapture | RegexOptions.NonBacktracking);
        int index = 0;
        foreach (Match m in regex.Matches(content))
        {
            string snippet = m.Groups["snippet"].Value;
            if (SkipMarkers.Any(marker => snippet.Contains(marker, StringComparison.Ordinal)))
            {
                continue;
            }
            // Strip leading `using X;` directives — README fences often
            // start with `using Wolfgang.TryPattern;` for reader
            // clarity, but the SnippetPreamble already includes it and
            // the method-body wrapper below can't contain
            // using-directives (only using-statements with an
            // initializer). Left-over `using` lines are re-added
            // implicitly by the preamble's imports. The directive may be
            // the fence's last line (setup.md's install step is only
            // `using Wolfgang.TryPattern;`), so the newline is optional;
            // a fence left empty is then skipped.
            snippet = Regex.Replace(snippet, @"^\s*using\s+[\w.]+\s*;[ \t]*(\r?\n|$)", "", RegexOptions.Multiline | RegexOptions.ExplicitCapture | RegexOptions.NonBacktracking);
            if (string.IsNullOrWhiteSpace(snippet))
            {
                continue;
            }
            yield return new object[] { index++, snippet };
        }
    }


    [Theory]
    [MemberData(nameof(AllReadmeFences))]
    public void Readme_fence_compiles(int index, string snippet)
    {
        _ = snippet ?? throw new ArgumentNullException(nameof(snippet));

        AssertFenceCompiles
        (
            $"README fence #{index}",
            $"ReadmeFence_{index}",
            snippet,
            "Fix the fence in README.md, or if it uses framework types the test project doesn't reference (SqlConnection, ASP.NET Core, EF dbContext), add a marker string to ReadmeExampleCompilationTests.SkipMarkers."
        );
    }



    [Theory]
    [MemberData(nameof(AllDocfxFences))]
    public void Docfx_page_fence_compiles(string page, int index, string snippet)
    {
        _ = snippet ?? throw new ArgumentNullException(nameof(snippet));

        AssertFenceCompiles
        (
            $"docfx_project/docs/{page} fence #{index}",
            $"DocfxFence_{index}",
            snippet,
            $"Fix the fence in docfx_project/docs/{page}, or add the stub it needs to the wrapper in ReadmeExampleCompilationTests.AssertFenceCompiles."
        );
    }



    [Fact]
    public async Task Every_PackageReference_in_the_docs_names_the_version_being_built()
    {
        // The pages document the API of the version in the csproj, so an older
        // version in the install snippet gives the reader a different library.
        // The informational version is "<Version>+<commit>".
        string version = LibraryAssembly
            .GetCustomAttribute<AssemblyInformationalVersionAttribute>()!
            .InformationalVersion
            .Split('+')[0];
        string readmePath = LocateReadme();
        string docsDir = Path.Combine(Path.GetDirectoryName(readmePath)!, "docfx_project", "docs");
        var regex = new Regex(
            @"Include=""Wolfgang\.TryPattern"" Version=""(?<version>[^""]+)""",
            RegexOptions.ExplicitCapture | RegexOptions.NonBacktracking);

        List<string> found = new();
        foreach (string page in Directory.GetFiles(docsDir, "*.md").Append(readmePath))
        {
            string content = await File.ReadAllTextAsync(page, TestCancellation.Token);
            found.AddRange(regex.Matches(content).Select(m => $"{Path.GetFileName(page)}: {m.Groups["version"].Value}"));
        }

        // getting-started.md has the install snippet; no match means the regex went stale.
        Assert.Contains($"getting-started.md: {version}", found);
        Assert.All(found, f => Assert.EndsWith($": {version}", f, StringComparison.Ordinal));
    }



    [Fact]
    public void A_fence_that_only_produces_a_compiler_warning_fails_the_check()
    {
        // CS8602: r.Value may be null.
        const string snippet = "Result<string?> r = Try.Run<string?>(() => null); Console.WriteLine(r.Value.Length);";

        var failure = Assert.ThrowsAny<XunitException>(() => AssertFenceCompiles("Sample fence", "WarningFence", snippet, "hint"));

        Assert.Contains("warning CS8602", failure.Message, StringComparison.Ordinal);
    }



    private static void AssertFenceCompiles(string label, string assemblyName, string snippet, string hint)
    {
        // Wrap in an async method body so `await` / free-standing
        // statements both compile. Async is superset — synchronous
        // snippets ignore it. The other members are stubs for the free
        // names the fences use; locals in a fence shadow them. The
        // fields are protected because the compiler warns about a
        // private field that a fence does not use.
        string source = $$"""
            {{SnippetPreamble}}

            public class Fence
            {
                protected System.Net.Http.HttpClient httpClient = new();
                protected string url = "https://example.com";
                protected string path = "in.txt";
                protected string tempPath = "temp.txt";
                protected string userInput = "42";
                protected string name = "", email = "";
                protected int age;
                protected CancellationToken cancellationToken;

                public async System.Threading.Tasks.Task Run(
                    System.Collections.Generic.IEnumerable<int> largeDataSet)
                {
                    await System.Threading.Tasks.Task.CompletedTask;
                    {{snippet}}
                }

                private static void Process(int item) { }
                private static void ProcessResponse(string? response) { }
                private static void ValidateName(string value) { }
                private static void ValidateEmail(string value) { }
                private static void ValidateAge(int value) { }
                private static Task<int> SomeOperationAsync() => Task.FromResult(0);
            }
            """;

        SyntaxTree tree = CSharpSyntaxTree.ParseText(source);

        List<MetadataReference> references = new();
        string? tpa = AppContext.GetData("TRUSTED_PLATFORM_ASSEMBLIES") as string;
        if (!string.IsNullOrEmpty(tpa))
        {
            foreach (string path in tpa.Split(Path.PathSeparator))
            {
                if (!string.IsNullOrEmpty(path) && File.Exists(path))
                {
                    references.Add(MetadataReference.CreateFromFile(path));
                }
            }
        }
        references.Add(MetadataReference.CreateFromFile(LibraryAssembly.Location));

        CSharpCompilation compilation = CSharpCompilation.Create(
            assemblyName: assemblyName,
            syntaxTrees: new[] { tree },
            references: references,
            options: new CSharpCompilationOptions(
                OutputKind.DynamicallyLinkedLibrary,
                nullableContextOptions: NullableContextOptions.Enable));

        // Warnings count too: a snippet that warns here (a nullable warning,
        // typically) breaks the build of a reader who copies it into a project
        // with TreatWarningsAsErrors. No warning ID is exempt.
        List<Diagnostic> problems = compilation.GetDiagnostics()
            .Where(d => d.Severity >= DiagnosticSeverity.Warning)
            .ToList();

        // Unconditional so the message builder runs on a pass too (a
        // failure-only branch can never reach the 100% test-coverage gate).
        Assert.True
        (
            problems.Count == 0,
            CompileFailureMessage.Format
            (
                $"{label} does not compile without errors and warnings.",
                problems,
                snippet,
                hint
            )
        );
    }


    private static string LocateReadme()
    {
        // Walk upward from the test binary's directory until we find
        // README.md. On CI the test runs from bin/Release/<tfm>/,
        // so the repo root is a few levels up.
        string? dir = AppContext.BaseDirectory;
        while (dir is not null && !File.Exists(Path.Combine(dir, "README.md")))
        {
            dir = Path.GetDirectoryName(dir);
        }
        return Path.Combine(dir ?? AppContext.BaseDirectory, "README.md");
    }
}

#endif
