using System;
using System.Threading;
using System.Threading.Tasks;

namespace Wolfgang.TryPattern.Tests.Unit;

public class RunAsyncFuncTests
{
    [Fact]
    public async Task RunAsync_Func_when_passed_null_throws_ArgumentNullException()
    {
        // Arrange
        Func<Task<int>>? nullFunction = null;

        // Act & Assert
        await Assert.ThrowsAsync<ArgumentNullException>(() => Try.RunAsync(nullFunction!, TestCancellation.Token));
    }



    [Fact]
    public async Task RunAsync_Func_int_when_successful_returns_successful_Result()
    {
        // Arrange
        const int expectedValue = 42;

        static async Task<int> Function()
        {
            await Task.Yield();
            return expectedValue;
        }

        // Act
        var result = await Try.RunAsync((Func<Task<int>>)Function, TestCancellation.Token);

        // Assert
        Assert.True(result.Succeeded);
        Assert.False(result.Failed);
        Assert.Null(result.ErrorMessage);
        Assert.Equal(expectedValue, result.Value);
    }



    [Fact]
    public async Task RunAsync_Func_nullable_int_when_successful_returns_successful_Result()
    {
        // Arrange
        int? expectedValue = 42;

        async Task<int?> Function()
        {
            await Task.Yield();
            return expectedValue;
        }

        // Act
        var result = await Try.RunAsync((Func<Task<int?>>)Function, TestCancellation.Token);

        // Assert
        Assert.True(result.Succeeded);
        Assert.False(result.Failed);
        Assert.Null(result.ErrorMessage);
        Assert.Equal(expectedValue, result.Value);
    }



    [Fact]
    public async Task RunAsync_Func_string_when_successful_returns_successful_Result()
    {
        // Arrange
        const string expectedValue = "Hello, Async World!";

        static async Task<string?> Function()
        {
            await Task.Yield();
            return expectedValue;
        }

        // Act
        var result = await Try.RunAsync(Function, TestCancellation.Token);

        // Assert
        Assert.True(result.Succeeded);
        Assert.False(result.Failed);
        Assert.Null(result.ErrorMessage);
        Assert.Equal(expectedValue, result.Value);
    }



    [Fact]
    public async Task RunAsync_Func_int_when_exception_is_thrown_returns_failed_Result_with_correct_properties()
    {
        // Arrange
        static async Task<int> Function()
        {
            await Task.Yield();
            throw new InvalidOperationException("Test exception");
        }

        // Act
        var result = await Try.RunAsync((Func<Task<int>>)Function, TestCancellation.Token);

        // Assert
        Assert.False(result.Succeeded);
        Assert.True(result.Failed);
        Assert.Equal("Test exception", result.ErrorMessage);
        var ex = Assert.Throws<InvalidOperationException>(() => result.Value);
        Assert.Equal("Cannot access the Value of a failed Result.", ex.Message);
    }



    [Fact]
    public async Task RunAsync_Func_nullable_int_when_exception_is_thrown_returns_failed_Result_with_correct_properties()
    {
        // Arrange
        static async Task<int?> Function()
        {
            await Task.Yield();
            throw new InvalidOperationException("Test exception");
        }

        // Act
        var result = await Try.RunAsync((Func<Task<int?>>)Function, TestCancellation.Token);

        // Assert
        Assert.False(result.Succeeded);
        Assert.True(result.Failed);
        Assert.NotNull(result.ErrorMessage);
        Assert.NotEmpty(result.ErrorMessage);
        var ex = Assert.Throws<InvalidOperationException>(() => result.Value);
        Assert.Equal("Cannot access the Value of a failed Result.", ex.Message);
    }



    [Fact]
    public async Task RunAsync_Func_string_when_exception_is_thrown_returns_failed_Result_with_correct_properties()
    {
        // Arrange
        static async Task<string?> Function()
        {
            await Task.Yield();
            throw new InvalidOperationException("Test exception");
        }

        // Act
        var result = await Try.RunAsync(Function, TestCancellation.Token);

        // Assert
        Assert.False(result.Succeeded);
        Assert.True(result.Failed);
        Assert.NotNull(result.ErrorMessage);
        Assert.NotEmpty(result.ErrorMessage);
        var ex = Assert.Throws<InvalidOperationException>(() => result.Value);
        Assert.Equal("Cannot access the Value of a failed Result.", ex.Message);
    }



    [Fact]
    public async Task RunAsync_Func_CancellationToken_when_passed_null_throws_ArgumentNullException()
    {
        // Arrange
        Func<Task<int>>? nullFunction = null;
        using var cts = new CancellationTokenSource();

        // Act & Assert
        await Assert.ThrowsAsync<ArgumentNullException>(() => Try.RunAsync(nullFunction!, cts.Token));
    }



    [Fact]
    public async Task RunAsync_Func_CancellationToken_int_when_successful_returns_successful_Result()
    {
        // Arrange
        const int expectedValue = 42;

        static async Task<int> Function()
        {
            await Task.Yield();
            return expectedValue;
        }

        using var cts = new CancellationTokenSource();

        // Act
        var result = await Try.RunAsync((Func<Task<int>>)Function, cts.Token);

        // Assert
        Assert.True(result.Succeeded);
        Assert.False(result.Failed);
        Assert.Null(result.ErrorMessage);
        Assert.Equal(expectedValue, result.Value);
    }



    [Fact]
    public async Task RunAsync_Func_CancellationToken_nullable_int_when_successful_returns_successful_Result()
    {
        // Arrange
        int? expectedValue = 42;

        async Task<int?> Function()
        {
            await Task.Yield();
            return expectedValue;
        }

        using var cts = new CancellationTokenSource();


        // Act
        var result = await Try.RunAsync((Func<Task<int?>>)Function, cts.Token);

        // Assert
        Assert.True(result.Succeeded);
        Assert.False(result.Failed);
        Assert.Null(result.ErrorMessage);
        Assert.Equal(expectedValue, result.Value);
    }



    [Fact]
    public async Task RunAsync_Func_CancellationToken_string_when_successful_returns_successful_Result()
    {
        // Arrange
        const string expectedValue = "Hello, Async World!";

        static async Task<string?> Function()
        {
            await Task.Yield();
            return expectedValue;
        }

        using var cts = new CancellationTokenSource();


        // Act
        var result = await Try.RunAsync(Function, cts.Token);

        // Assert
        Assert.True(result.Succeeded);
        Assert.False(result.Failed);
        Assert.Null(result.ErrorMessage);
        Assert.Equal(expectedValue, result.Value);
    }



    [Fact]
    public async Task RunAsync_Func_CancellationToken_int_when_exception_is_thrown_returns_failed_Result_with_correct_properties()
    {
        // Arrange
        static async Task<int> Function()
        {
            await Task.Yield();
            throw new InvalidOperationException("Test exception");
        }

        using var cts = new CancellationTokenSource();


        // Act
        var result = await Try.RunAsync((Func<Task<int>>)Function, cts.Token);

        // Assert
        Assert.False(result.Succeeded);
        Assert.True(result.Failed);
        Assert.Equal("Test exception", result.ErrorMessage);
        var ex = Assert.Throws<InvalidOperationException>(() => result.Value);
        Assert.Equal("Cannot access the Value of a failed Result.", ex.Message);
    }



    [Fact]
    public async Task RunAsync_Func_CancellationToken_nullable_int_when_exception_is_thrown_returns_failed_Result_with_correct_properties()
    {
        // Arrange
        static async Task<int?> Function()
        {
            await Task.Yield();
            throw new InvalidOperationException("Test exception");
        }

        using var cts = new CancellationTokenSource();


        // Act
        var result = await Try.RunAsync((Func<Task<int?>>)Function, cts.Token);

        // Assert
        Assert.False(result.Succeeded);
        Assert.True(result.Failed);
        Assert.NotNull(result.ErrorMessage);
        Assert.NotEmpty(result.ErrorMessage);
        var ex = Assert.Throws<InvalidOperationException>(() => result.Value);
        Assert.Equal("Cannot access the Value of a failed Result.", ex.Message);
    }



    [Fact]
    public async Task RunAsync_Func_CancellationToken_string_when_exception_is_thrown_returns_failed_Result_with_correct_properties()
    {
        // Arrange
        static async Task<string?> Function()
        {
            await Task.Yield();
            throw new InvalidOperationException("Test exception");
        }

        using var cts = new CancellationTokenSource();


        // Act
        var result = await Try.RunAsync(Function, cts.Token);

        // Assert
        Assert.False(result.Succeeded);
        Assert.True(result.Failed);
        Assert.NotNull(result.ErrorMessage);
        Assert.NotEmpty(result.ErrorMessage);
        var ex = Assert.Throws<InvalidOperationException>(() => result.Value);
        Assert.Equal("Cannot access the Value of a failed Result.", ex.Message);
    }



    [Fact]
    public async Task RunAsync_Func_CancellationToken_int_when_cancellation_is_requested_throws_TaskCanceledException()
    {
        // Arrange
        using var cts = new CancellationTokenSource();
        var functionStarted = new TaskCompletionSource<bool>(TaskCreationOptions.RunContinuationsAsynchronously);

        // Never completes on its own: the only way out is the token, so
        // there is no unreachable `return` after an infinite delay.
        var pending = new TaskCompletionSource<int>(TaskCreationOptions.RunContinuationsAsynchronously);
        using var registration = cts.Token.Register(() => pending.TrySetCanceled(cts.Token));

        Task<int> Function()
        {
            functionStarted.TrySetResult(true);
            return pending.Task;
        }

        var task = Try.RunAsync((Func<Task<int>>)Function, cts.Token);

        // Act
        await functionStarted.Task;
        cts.Cancel();

        await Assert.ThrowsAsync<TaskCanceledException>(() => task);
    }



    [Fact]
    public async Task RunAsync_Func_when_token_is_already_canceled_throws_OperationCanceledException_without_invoking_function()
    {
        // Arrange
        using var cts = new CancellationTokenSource();
        cts.Cancel();
        var wasInvoked = false;

        Task<int> Function()
        {
            wasInvoked = true;
            return Task.FromResult(42);
        }

        // Act & Assert
        await Assert.ThrowsAsync<OperationCanceledException>(() => Try.RunAsync((Func<Task<int>>)Function, cts.Token));
        Assert.False(wasInvoked, "function should not be invoked when the token is already canceled");

        // Positive control: the probe does flip when the function runs, so
        // the assertion above is not vacuous.
        await Function();
        Assert.True(wasInvoked);
    }



    [Fact]
    public async Task RunAsync_Func_nullable_when_token_is_already_canceled_throws_OperationCanceledException_without_invoking_function()
    {
        // Arrange
        using var cts = new CancellationTokenSource();
        cts.Cancel();
        var wasInvoked = false;

        Task<int?> Function()
        {
            wasInvoked = true;
            return Task.FromResult<int?>(42);
        }

        // Act & Assert
        await Assert.ThrowsAsync<OperationCanceledException>(() => Try.RunAsync((Func<Task<int?>>)Function, cts.Token));
        Assert.False(wasInvoked, "function should not be invoked when the token is already canceled");

        // Positive control: the probe does flip when the function runs, so
        // the assertion above is not vacuous.
        await Function();
        Assert.True(wasInvoked);
    }


    // The next two tests are compile checks as much as run checks (#626): this project builds with
    // nullable enabled and warnings as errors, so a Task<string>-returning lambda or method group
    // passed directly must bind without CS8619 / CS8621.
    [Fact]
    public async Task RunAsync_Func_accepts_a_lambda_that_returns_a_Task_of_a_non_nullable_reference_type()
    {
        var result = await Try.RunAsync(() => Task.FromResult("value"), TestCancellation.Token);

        Assert.True(result.Succeeded);
        Assert.Equal("value", result.Value);
    }



    [Fact]
    public async Task RunAsync_Func_accepts_a_method_group_that_returns_a_Task_of_a_non_nullable_reference_type()
    {
        static Task<string> GetNameAsync() => Task.FromResult("name");

        var result = await Try.RunAsync(GetNameAsync, TestCancellation.Token);

        Assert.True(result.Succeeded);
        Assert.Equal("name", result.Value);
    }
}
