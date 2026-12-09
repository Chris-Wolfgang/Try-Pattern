# Setup Guide

This guide provides instructions for setting up the Try Pattern library for development and usage.

## For Library Users

### Prerequisites

- .NET SDK (the library supports .NET Framework 4.6.2, .NET Standard 2.0, .NET 8.0, .NET 10.0, and .NET 11.0)
- Visual Studio 2022, VS Code, or Rider (recommended)

### Quick Setup

1. **Install via NuGet**
   ```bash
   dotnet add package Wolfgang.TryPattern
   ```

2. **Add using statement**
   ```csharp
   using Wolfgang.TryPattern;
   ```

3. **Start using the library**
   ```csharp
   var result = await Try.RunAsync(() => SomeOperationAsync());
   ```

## For Contributors

### Prerequisites

- .NET 11 SDK to build this repository (11.0.100 or later; `global.json` pins it). That is a build-tool requirement only: your own project can target any framework the package ships for (`net462`, `netstandard2.0`, `net8.0`, `net10.0` or `net11.0`)
- Git
- Visual Studio 2022, VS Code, or Rider

### Clone the Repository

```bash
git clone https://github.com/Chris-Wolfgang/Try-Pattern.git
cd Try-Pattern
```

### Build the Solution

```bash
dotnet restore
dotnet build
```

### Run Tests

```bash
dotnet test
```

`dotnet test` does not run `tests/Wolfgang.TryPattern.Tests.Aot`, which sets `<IsTestProject>false</IsTestProject>`:
it is the unit suite compiled as a Native AOT executable. CI (`aot-smoke.yaml`) publishes and runs it; to run it
locally, publish it for your runtime identifier and run the binary (Native AOT needs the platform's C++ build tools):

```bash
dotnet publish tests/Wolfgang.TryPattern.Tests.Aot -c Release -r linux-x64 -o artifacts/aot
./artifacts/aot/Wolfgang.TryPattern.Tests.Aot
```

### Project Structure

```
Try-Pattern/
├── src/
│   └── Wolfgang.TryPattern/        # Main library project
├── tests/
│   ├── Wolfgang.TryPattern.Tests.Unit/         # Unit, property and doc-example tests
│   ├── Wolfgang.TryPattern.Tests.Concurrency/  # Concurrency stress tests
│   ├── Wolfgang.TryPattern.Tests.Aot/          # Unit suite as a Native AOT xUnit v3 binary
│   └── Wolfgang.TryPattern.AotSmoke/           # Native AOT / trimming smoke app
├── examples/
│   ├── CSharp.DotNet8.Example/     # C# .NET 8 examples
│   ├── CSharp.DotNet462.Example/   # C# .NET Framework examples
│   ├── FSharp.DotNet8.Example/     # F# .NET 8 examples
│   ├── FSharp.DotNet462.Example/   # F# .NET Framework examples
│   ├── VB.DotNet8.Example/         # VB.NET .NET 8 examples
│   └── VB.DotNet462.Example/       # VB.NET .NET Framework examples
├── benchmarks/
│   ├── Wolfgang.TryPattern.Benchmarks/  # BenchmarkDotNet benchmarks
│   └── Wolfgang.TryPattern.Soak/        # Long-running soak / leak-check harness
├── docfx_project/                   # This documentation site
└── docs/                            # ADRs and repository documentation
```

## Development Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Make Changes

Edit the code, add tests, and ensure all tests pass.

### 3. Run Quality Checks

```bash
# Run tests
dotnet test

# Build the solution
dotnet build

# Run benchmarks (optional)
cd benchmarks/Wolfgang.TryPattern.Benchmarks
dotnet run -c Release
```

### 4. Commit and Push

```bash
git add .
git commit -m "Add: your feature description"
git push origin feature/your-feature-name
```

### 5. Create Pull Request

Open a pull request on GitHub and wait for review.

## Building Documentation

The project uses DocFX for documentation generation. DocFX is a .NET global tool and is not in the repo's tool manifest, so install it once:

```bash
dotnet tool update docfx --global
```

Then generate the API metadata, build the site and serve the built output (the same metadata and build steps `.github/workflows/docfx.yaml` runs):

```bash
cd docfx_project
docfx metadata
docfx build
docfx serve _site
```

`docfx metadata` writes the API reference pages to `docfx_project/api/` (the generated `*.yml` files are git-ignored), and `docfx build` writes the site to `docfx_project/_site/`. Visit `http://localhost:8080` to view the documentation.

## Running Examples

Navigate to any example project and run:

```bash
cd examples/CSharp.DotNet8.Example
dotnet run
```

## Troubleshooting

### Build Errors

**Issue**: Missing .NET SDK version
```
Solution: Install the required .NET SDK from https://dotnet.microsoft.com/download
```

**Issue**: NuGet package restore fails
```
Solution: Clear NuGet cache and restore
dotnet nuget locals all --clear
dotnet restore
```

### Test Failures

**Issue**: Tests fail on first run
```
Solution: Ensure all dependencies are restored
dotnet restore
dotnet build
dotnet test
```

## IDE Setup

### Visual Studio 2022

1. Open `TryPattern.sln`
2. Restore NuGet packages (automatic)
3. Build solution (Ctrl+Shift+B)
4. Run tests (Ctrl+R, A)

### VS Code

1. Open folder in VS Code
2. Install C# extension
3. Use integrated terminal for commands:
   ```bash
   dotnet build
   dotnet test
   ```

### Rider

1. Open `TryPattern.sln`
2. Restore NuGet packages (automatic)
3. Build solution
4. Run tests from Test Explorer

## Contributing

Please read [CONTRIBUTING.md](https://github.com/Chris-Wolfgang/Try-Pattern/blob/main/CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/Chris-Wolfgang/Try-Pattern/blob/main/LICENSE) file for details.

## Support

- **Issues**: Report bugs or request features on [GitHub Issues](https://github.com/Chris-Wolfgang/Try-Pattern/issues)
- **Documentation**: Check the [docs](https://github.com/Chris-Wolfgang/Try-Pattern/tree/main/docs) folder for detailed documentation
