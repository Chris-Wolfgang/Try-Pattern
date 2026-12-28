#if NET8_0_OR_GREATER
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using Microsoft.CodeAnalysis.CSharp;

namespace Wolfgang.TryPattern.Tests.Unit;

/// <summary>
/// Keeps the Native AOT smoke app (tests/Wolfgang.TryPattern.AotSmoke) in step
/// with the public API: every member listed in the PublicAPI baseline files must
/// have at least one <c>Check("&lt;member&gt;", ...)</c> in the smoke app, so a new
/// public member, or a new overload of an existing one, cannot ship without being
/// exercised under Native AOT.
/// </summary>
/// <remarks>
/// No [GeneratedRegex] on purpose: it emits source-generated code into
/// this assembly, which the 100% test-assembly coverage gate would count.
/// </remarks>
public class AotSmokeCoverageTests
{
    private const string Namespace = "Wolfgang.TryPattern.";



    [Fact]
    public async Task AotSmoke_when_compared_to_the_PublicAPI_files_checks_every_public_member()
    {
        var repoRoot = LocateRepoRoot();
        var apiFiles = Directory.GetFiles
        (
            Path.Combine(repoRoot, "src", "Wolfgang.TryPattern"),
            "PublicAPI.*.txt",
            SearchOption.AllDirectories
        );
        var smokeSource = await File.ReadAllTextAsync(Path.Combine(repoRoot, "tests", "Wolfgang.TryPattern.AotSmoke", "Program.cs"));

        var publicMembers = new SortedSet<string>(StringComparer.Ordinal);
        foreach (var file in apiFiles)
        {
            publicMembers.UnionWith((await File.ReadAllLinesAsync(file)).SelectMany(MemberKey));
        }

        var checkedMembers = CheckedMembers(smokeSource).ToHashSet(StringComparer.Ordinal);

        // Guards the parser itself: if it stopped recognising the files, an empty
        // set would make the comparison below pass vacuously.
        Assert.Contains("Try.RunAsync<T>(Func<Task<T>>, CancellationToken)", publicMembers);
        Assert.Equal
        (
            Array.Empty<string>(),
            publicMembers.Where(m => !checkedMembers.Contains(m)).ToArray()
        );
    }



    [Theory]
    [InlineData("Wolfgang.TryPattern.Result<T>.Value.get -> T?", "Result<T>.Value")]
    [InlineData("Wolfgang.TryPattern.Result.Result(bool succeeded, string? errorMessage) -> void", "Result.Result(bool, string)")]
    [InlineData("static Wolfgang.TryPattern.Result.Success() -> Wolfgang.TryPattern.Result!", "Result.Success()")]
    [InlineData("static Wolfgang.TryPattern.Result.Flatten(params Wolfgang.TryPattern.Result![]? results) -> Wolfgang.TryPattern.Result!", "Result.Flatten(Result[])")]
    [InlineData("static Wolfgang.TryPattern.Result.Flatten(System.Collections.Generic.IEnumerable<Wolfgang.TryPattern.Result!>? results) -> Wolfgang.TryPattern.Result!", "Result.Flatten(IEnumerable<Result>)")]
    [InlineData("static Wolfgang.TryPattern.Try.RunAsync(System.Action? action, System.Threading.CancellationToken token = default(System.Threading.CancellationToken)) -> System.Threading.Tasks.Task<Wolfgang.TryPattern.Result!>!", "Try.RunAsync(Action, CancellationToken)")]
    [InlineData("static Wolfgang.TryPattern.Try.RunAsync(System.Func<System.Threading.CancellationToken, System.Threading.Tasks.Task!>? function, System.Threading.CancellationToken token = default(System.Threading.CancellationToken)) -> System.Threading.Tasks.Task<Wolfgang.TryPattern.Result!>!", "Try.RunAsync(Func<CancellationToken, Task>, CancellationToken)")]
    public void A_PublicAPI_line_reduces_to_the_member_name_and_its_parameter_types(string publicApiLine, string expectedKey)
    {
        ArgumentNullException.ThrowIfNull(publicApiLine);

        Assert.Equal(new[] { expectedKey }, MemberKey(publicApiLine));
    }



    // "static Wolfgang.TryPattern.Result.Failure(string! errorMessage) -> ..." -> "Result.Failure(string)"
    // "Wolfgang.TryPattern.Result<T>.Value.get -> T?"                        -> "Result<T>.Value"
    // The parameter types are part of the key so that each overload needs its own
    // check. Nullable annotations are not: they differ between the modern and the
    // legacy baseline file for the same member.
    // Type declarations ("Wolfgang.TryPattern.Result<T>") have no " ->", and the
    // "#nullable enable" header lacks the namespace; both yield nothing.
    private static IEnumerable<string> MemberKey(string line)
    {
        var text = line.StartsWith("static ", StringComparison.Ordinal) ? line["static ".Length..] : line;
        var arrow = text.LastIndexOf(" ->", StringComparison.Ordinal);
        if (!text.StartsWith(Namespace, StringComparison.Ordinal) || arrow < 0)
        {
            return [];
        }

        var member = text[Namespace.Length..arrow];
        var open = member.IndexOf('(', StringComparison.Ordinal);
        return open < 0
            ? [member.Replace(".get", "", StringComparison.Ordinal)]
            : [$"{member[..open]}({string.Join(", ", ParameterTypes(member[open..]))})"];
    }



    // "(System.Action? action, System.Threading.CancellationToken token = ...)" -> "Action", "CancellationToken"
    private static IEnumerable<string> ParameterTypes(string parameterList)
    {
        // "!" (not null) is PublicAPI file notation, not C#; both markers go so that Roslyn can parse the rest.
        var unannotated = parameterList.Replace("!", "", StringComparison.Ordinal).Replace("?", "", StringComparison.Ordinal);
        return SyntaxFactory
            .ParseParameterList(unannotated)
            .Parameters
            .Select(p => Regex.Replace(p.Type!.ToString(), @"(\w+\.)+", "", RegexOptions.ExplicitCapture | RegexOptions.NonBacktracking));
    }



    // The first string argument of every Check("...") and Throws<T>("...") /
    // ThrowsAsync<T>("...") call in the smoke app.
    private static IEnumerable<string> CheckedMembers(string source) =>
        new[] { "Check(\"", ">(\"" }
            .SelectMany(marker => source.Split(marker).Skip(1))
            .Select(rest => rest[..rest.IndexOf('"', StringComparison.Ordinal)]);



    private static string LocateRepoRoot()
    {
        var dir = AppContext.BaseDirectory;
        while (!File.Exists(Path.Combine(dir, "TryPattern.sln")))
        {
            dir = Path.GetDirectoryName(dir) ?? throw new DirectoryNotFoundException("TryPattern.sln not found above " + AppContext.BaseDirectory);
        }
        return dir;
    }
}
#endif
