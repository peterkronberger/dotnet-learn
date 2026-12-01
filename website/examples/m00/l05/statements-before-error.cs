Console.WriteLine("Step 1: program started");
Console.WriteLine("Step 2: about to divide");

var divisor = 0;
try
{
    var result = 10 / divisor;
    Console.WriteLine($"Result: {result}");
}
catch (DivideByZeroException)
{
    Console.WriteLine("Run-time error: division by zero");
}

Console.WriteLine("Step 3: program finished");
