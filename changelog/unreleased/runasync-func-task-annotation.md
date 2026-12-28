type: fix

On .NET 8 and later, `Try.RunAsync<T>` now takes `Func<Task<T>>` instead of `Func<Task<T?>>`, so passing a `Task<string>`-returning lambda or method group directly no longer raises CS8619/CS8621 in a nullable-enabled project. The return type is unchanged (`Task<Result<T?>>`) and the compiled signature is the same.
