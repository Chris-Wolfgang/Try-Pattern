using System;

namespace Wolfgang.TryPattern.Tests.Unit;

/// <summary>
/// An exception whose <see cref="Message"/> is <see langword="null"/>. <see cref="Exception.Message"/> is virtual,
/// so a consumer's exception type can return null from it.
/// </summary>
public sealed class NullMessageException : Exception
{
    public NullMessageException()
    {
    }



    public NullMessageException(string message)
        : base(message)
    {
    }



    public NullMessageException(string message, Exception innerException)
        : base(message, innerException)
    {
    }



    public override string Message => null!;
}
