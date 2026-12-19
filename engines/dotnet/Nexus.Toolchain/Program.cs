using System.Text.Json;

if (args.Length != 1)
{
    Console.Error.WriteLine("Usage: Nexus.Toolchain <toolchains.json>");
    return 2;
}

using var document = JsonDocument.Parse(File.ReadAllText(args[0]));
var profiles = document.RootElement.GetProperty("toolchains").EnumerateArray().ToArray();
var invalid = profiles.Where(profile =>
    !profile.TryGetProperty("id", out _) ||
    !profile.TryGetProperty("executable", out _) ||
    !profile.TryGetProperty("languageIds", out _)).ToArray();

if (invalid.Length > 0)
{
    Console.Error.WriteLine($"Invalid toolchain profiles: {invalid.Length}");
    return 1;
}

foreach (var profile in profiles)
{
    var id = profile.GetProperty("id").GetString();
    var executable = profile.GetProperty("executable").GetString();
    Console.WriteLine($"{id,-18} -> {executable}");
}
Console.WriteLine($"Validated {profiles.Length} toolchain profiles.");
return 0;
