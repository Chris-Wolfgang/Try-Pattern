using System;
using System.Threading.Tasks;

namespace Wolfgang.TryPattern.Tests.Unit;

public class TryRunThrowingMessageTests
{
    [Fact]
    public void Run_Action_returns_Failed_with_the_type_name_when_the_Message_getter_throws()
    {
        Result r = Try.Run((Action)(() => throw new ThrowingMessageException()));

        Assert.True(r.Failed);
        Assert.Equal(nameof(ThrowingMessageException), r.ErrorMessage);
    }



    [Fact]
    public void Run_Generic_returns_Failed_with_the_type_name_when_the_Message_getter_throws()
    {
        Result<int> r = Try.Run<int>(() => throw new ThrowingMessageException("ignored"));

        Assert.True(r.Failed);
        Assert.Equal(nameof(ThrowingMessageException), r.ErrorMessage);
    }



    [Fact]
    public async Task RunAsync_Action_returns_Failed_with_the_type_name_when_the_Message_getter_throws()
    {
        var inner = new InvalidOperationException("inner message");

        Result r = await Try.RunAsync((Action)(() => throw new ThrowingMessageException("ignored", inner)), TestCancellation.Token);

        Assert.True(r.Failed);
        Assert.Equal(nameof(ThrowingMessageException), r.ErrorMessage);
    }



    [Fact]
    public async Task RunAsync_FuncTask_returns_Failed_with_the_type_name_when_the_Message_getter_throws()
    {
        Result r = await Try.RunAsync((Func<Task>)(() => throw new ThrowingMessageException()), TestCancellation.Token);

        Assert.True(r.Failed);
        Assert.Equal(nameof(ThrowingMessageException), r.ErrorMessage);
    }



    [Fact]
    public async Task RunAsync_Generic_returns_Failed_with_the_type_name_when_the_Message_getter_throws()
    {
        Result<int> r = await Try.RunAsync<int>(() => throw new ThrowingMessageException(), TestCancellation.Token);

        Assert.True(r.Failed);
        Assert.Equal(nameof(ThrowingMessageException), r.ErrorMessage);
    }
}
