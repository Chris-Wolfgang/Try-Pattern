#if NET8_0_OR_GREATER
// Doc-example rot detection per issue #179.
//
// Every `<example><code>...</code></example>` block in the public XML
// docs is extracted from Wolfgang.TryPattern.xml (produced by
// <GenerateDocumentationFile>True</...> at build time) and compiled
// with Roslyn against the same references the tests project already
// has loaded. A compilation error or warning fails the test with the
// failing snippet + diagnostics in the message.
//
// This TFM-guards to net8+: Roslyn's compiler-as-a-library requires
// modern .NET, and the doc examples are TFM-invariant so verifying
// once on the modern slice is enough.

using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Xml.Linq;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Xunit.Sdk;

namespace Wolfgang.TryPattern.Tests.Unit;

public class DocExampleCompilationTests
{
    // Standard usings prepended to every extracted snippet. Snippets
    // that need additional namespaces should either import them
    // inline (`using SomeNamespace;` inside the `<code>` block itself)
    // or use fully-qualified type names.
    private const string SnippetPreamble = """
        using System;
        using System.Collections.Generic;
        using System.IO;
        using System.Linq;
        using System.Threading;
        using System.Threading.Tasks;
        using Wolfgang.TryPattern;
        """;

    // Type in the library — used for locating the XML doc file and
    // pulling MetadataReference for the compilation.
    private static readonly Assembly LibraryAssembly = typeof(Try).Assembly;

    public static IEnumerable<object[]> AllDocExamples()
    {
        // A missing XML doc file (GenerateDocumentationFile off) throws
        // FileNotFoundException from Load, naming the path.
        string xmlPath = Path.ChangeExtension(LibraryAssembly.Location, ".xml");
        XDocument doc = XDocument.Load(xmlPath);
        int index = 0;
        foreach (XElement member in doc.Descendants("member"))
        {
            string memberName = member.Attribute("name")?.Value ?? "?";
            foreach (XElement example in member.Descendants("example"))
            {
                foreach (XElement code in example.Descendants("code"))
                {
                    string snippet = code.Value;
                    if (string.IsNullOrWhiteSpace(snippet))
                    {
                        continue;
                    }

                    yield return new object[] { memberName, index++, snippet };
                }
            }
        }
    }

    [Theory]
    [MemberData(nameof(AllDocExamples))]
    public void Doc_example_compiles(string memberName, int index, string snippet)
    {
        ArgumentNullException.ThrowIfNull(memberName);
        ArgumentNullException.ThrowIfNull(snippet);

        // Wrap the snippet in a method body so free-standing
        // statements (e.g. `var r = Try.Run(...);`) are valid. If
        // the snippet declares a class or top-level members it will
        // fail this wrapping — that IS the failure mode we want, and
        // authors can restructure the snippet to be a method body.
        string source = $$"""
            {{SnippetPreamble}}

            public class DocExample_{{index}}
            {
                // async Task so `await ...` inside snippets compiles;
                // synchronous snippets ignore the async without warning.
                // Extra parameters — httpClient / connectionString /
                // largeDataSet — are stub references the async / DB
                // / collection examples in the XML docs commonly use.
                public async System.Threading.Tasks.Task Run(
                    System.Net.Http.HttpClient httpClient,
                    string connectionString,
                    System.Collections.Generic.IEnumerable<int> largeDataSet)
                {
                    await System.Threading.Tasks.Task.CompletedTask;
                    {{snippet}}
                }

                private static void Process(int item) { }
            }
            """;

        SyntaxTree tree = CSharpSyntaxTree.ParseText(source);

        // The runtime's trusted-platform-assemblies list is the
        // canonical enumeration of every reference assembly available
        // to loaded code — includes System.Console, System.Linq,
        // System.Runtime, System.Net.Http, etc., even if the test
        // itself hasn't touched them. Using AppDomain.GetAssemblies()
        // instead only surfaces already-loaded assemblies, which
        // misses ones like System.Console that the test process
        // hasn't happened to trigger.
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
        // Also add Wolfgang.TryPattern.dll explicitly — TPA covers
        // framework assemblies; the library-under-test lives next to
        // the test.dll.
        references.Add(MetadataReference.CreateFromFile(LibraryAssembly.Location));

        CSharpCompilation compilation = CSharpCompilation.Create(
            assemblyName: $"DocExample_{index}",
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
                $"XML doc example on `{memberName}` (example index {index}) does not compile without errors and warnings.",
                problems,
                snippet,
                "Fix the snippet in the source XML doc, or if it needs an additional using, add it inline in the `<code>` block."
            )
        );
    }



    [Fact]
    public void An_example_that_only_produces_a_compiler_warning_fails_the_check()
    {
        // CS8602: r.Value may be null.
        const string snippet = "Result<string?> r = Try.Run<string?>(() => null); Console.WriteLine(r.Value.Length);";

        var failure = Assert.ThrowsAny<XunitException>(() => Doc_example_compiles("Sample", 0, snippet));

        Assert.Contains("warning CS8602", failure.Message, StringComparison.Ordinal);
    }
}

#endif
