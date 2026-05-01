using FakeCoDirectory.Models;

namespace FakeCoDirectory.Services;

public static class PeopleData
{
    public static readonly string[] Teams =
    [
        "Engineering", "Design", "Product", "Marketing", "Operations", "Finance", "People",
    ];

    public static readonly Person[] All =
    [
        new(1,  "Amara Okonkwo",        "Staff Engineer",          "Engineering", "Lagos",     "WAT", 18,  "AO", true,  "she/her", "2021", ["Distributed systems", "Go", "Kafka"]),
        new(2,  "Bjorn Halvorsen",      "Engineering Manager",     "Engineering", "Oslo",      "CET", 220, "BH", true,  "he/him",  "2019", ["Leadership", "Platform", "SRE"]),
        new(3,  "Camille Aragon",       "Senior Product Designer", "Design",      "Lyon",      "CET", 320, "CA", false, "she/her", "2022", ["Design systems", "Motion", "Research"]),
        new(4,  "Daniel Park",          "Product Manager",         "Product",     "Seoul",     "KST", 280, "DP", true,  "he/him",  "2020", ["Strategy", "Analytics", "Roadmapping"]),
        new(5,  "Elena Voskresenskaya", "Brand Designer",          "Design",      "Berlin",    "CET", 12,  "EV", false, "she/her", "2023", ["Identity", "Type", "Illustration"]),
        new(6,  "Faisal Rahman",        "Head of Marketing",       "Marketing",   "Dubai",     "GST", 145, "FR", true,  "he/him",  "2018", ["Brand", "Growth", "Comms"]),
        new(7,  "Gabriela Souza",       "Backend Engineer",        "Engineering", "São Paulo", "BRT", 195, "GS", true,  "she/her", "2022", ["Postgres", "Python", "APIs"]),
        new(8,  "Hiro Tanaka",          "iOS Engineer",            "Engineering", "Tokyo",     "JST", 250, "HT", false, "he/him",  "2021", ["Swift", "SwiftUI", "Combine"]),
        new(9,  "Ines Carvalho",        "People Partner",          "People",      "Lisbon",    "WET", 60,  "IC", true,  "she/her", "2020", ["Coaching", "L&D", "Policy"]),
        new(10, "Jamal Edwards",        "Finance Lead",            "Finance",     "New York",  "EST", 100, "JE", false, "he/him",  "2017", ["FP&A", "Modeling", "Audit"]),
        new(11, "Kalinda Iyer",         "Operations Manager",      "Operations",  "Bengaluru", "IST", 340, "KI", true,  "she/her", "2019", ["Vendors", "Workplace", "Process"]),
        new(12, "Lukas Becker",         "Android Engineer",        "Engineering", "Munich",    "CET", 165, "LB", true,  "he/him",  "2023", ["Kotlin", "Compose", "Gradle"]),
    ];

    public static readonly (string Name, string Role, string Team, string Loc, string Initials, int Hue) Me =
        ("Mira Levitt", "Staff Product Designer", "Design", "Brooklyn", "ML", 280);

    public static readonly Dictionary<string, int> TeamHues = new()
    {
        ["Engineering"] = 220,
        ["Design"] = 320,
        ["Product"] = 280,
        ["Marketing"] = 145,
        ["Operations"] = 60,
        ["Finance"] = 100,
        ["People"] = 12,
    };

    public static Person? Find(int id) => All.FirstOrDefault(p => p.Id == id);

    /// <summary>HSL → RGB. Used by the Avatar to produce per-hue background colors.</summary>
    public static Color HueColor(int hue, double saturation = 0.5, double lightness = 0.55)
    {
        double h = hue / 360.0;
        double q = lightness < 0.5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
        double p = 2 * lightness - q;
        double r = HueToRgb(p, q, h + 1.0 / 3);
        double g = HueToRgb(p, q, h);
        double b = HueToRgb(p, q, h - 1.0 / 3);
        return Color.FromRgb((float)r, (float)g, (float)b);
    }

    private static double HueToRgb(double p, double q, double t)
    {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1.0 / 6) return p + (q - p) * 6 * t;
        if (t < 0.5) return q;
        if (t < 2.0 / 3) return p + (q - p) * (2.0 / 3 - t) * 6;
        return p;
    }
}
