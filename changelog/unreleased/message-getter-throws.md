type: fix

`Try.Run` and `Try.RunAsync` now return a failed `Result` carrying the exception's type name when the caught exception's `Message` getter itself throws, instead of letting that second exception escape.
