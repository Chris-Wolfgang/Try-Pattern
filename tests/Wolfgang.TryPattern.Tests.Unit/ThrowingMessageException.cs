using System;

namespace Wolfgang.TryPattern.Tests.Unit;

/// <summary>
/// An exception whose <see cref="Message"/> getter throws. <see cref="Exception.Message"/> is virtual,
/// so a consumer's exception type can throw from it.
/// </summary>
public sealed class ThrowingMessageException : Exception
{
    public ThrowingMessageException()
    {
    }



    public ThrowingMessageException(string message)
        : base(message)
    {
    }



    public ThrowingMessageException(string message, Exception innerException)
        : base(message, innerException)
    {
    }



    public override string Message => throw new InvalidOperationException("The Message getter threw.");
}
