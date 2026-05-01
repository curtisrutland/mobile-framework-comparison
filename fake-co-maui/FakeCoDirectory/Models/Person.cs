namespace FakeCoDirectory.Models;

public record Person(
    int Id,
    string Name,
    string Role,
    string Team,
    string Loc,
    string Tz,
    int Hue,
    string Initials,
    bool Online,
    string Pronouns,
    string Start,
    string[] Skills)
{
    public string Letter => Name[..1].ToUpperInvariant();
    public string SubLine => $"{Role} · {Team}";
    public string FirstName => Name.Split(' ')[0];
    public string LastInitial => Name.Split(' ').Length > 1 ? Name.Split(' ')[1][..1] : "";
}
