using FakeCoDirectory.Models;
using FakeCoDirectory.Services;

namespace FakeCoDirectory.Pages;

[QueryProperty(nameof(PersonId), "id")]
public partial class ProfilePage : ContentPage
{
    public int PersonId { get; set; }

    public ProfilePage()
    {
        InitializeComponent();
    }

    protected override void OnNavigatedTo(NavigatedToEventArgs args)
    {
        base.OnNavigatedTo(args);
        var person = PeopleData.Find(PersonId);
        if (person is null) return;
        BindingContext = new ProfileViewModel(person);
    }

    private async void OnBack(object? sender, TappedEventArgs e)
        => await Shell.Current.GoToAsync("..");
}

public sealed class HourBar
{
    public required double Width { get; init; }
    public required double Height { get; init; }
    public required Color Color { get; init; }
}

public sealed class ProfileViewModel
{
    private static readonly Dictionary<string, double> TzOffsets = new()
    {
        ["WAT"] = 1, ["CET"] = 1, ["KST"] = 9, ["GST"] = 4, ["BRT"] = -3,
        ["JST"] = 9, ["WET"] = 0, ["EST"] = -5, ["IST"] = 5.5, ["PST"] = -8,
    };

    public Person Person { get; }
    public string LocationLine => $"{Person.Loc} · {Person.Tz}";
    public string LocalTimeText { get; }
    public string TzLine { get; }
    public string WorkBadgeText { get; }
    public Color WorkBadgeFg { get; }
    public Color WorkBadgeBg { get; }
    public List<HourBar> HourBars { get; }
    public List<Person> Teammates { get; }

    public ProfileViewModel(Person person)
    {
        Person = person;

        const double meHour = 14;
        var offset = (TzOffsets.GetValueOrDefault(person.Tz, 0)) - TzOffsets["EST"];
        var theirH = (((meHour + offset) % 24) + 24) % 24;
        var hourInt = (int)Math.Floor(theirH);
        var minutes = theirH % 1 != 0 ? "30" : "00";
        LocalTimeText = $"{hourInt:D2}:{minutes}";
        TzLine = offset == 0
            ? $"{person.Tz} · same as you"
            : $"{person.Tz} · {(offset > 0 ? "+" : "")}{offset}h vs you";

        var working = theirH >= 9 && theirH < 17.5;
        WorkBadgeText = working ? "● Working hours" : "○ After hours";
        var ok = (Color)Application.Current!.Resources["FcOk"];
        var okSoft = (Color)Application.Current.Resources["FcOkSoft"];
        var bg = (Color)Application.Current.Resources["FcBg"];
        var ink3 = (Color)Application.Current.Resources["FcInk3"];
        WorkBadgeFg = working ? ok : ink3;
        WorkBadgeBg = working ? okSoft : bg;

        var indigo = (Color)Application.Current.Resources["FcIndigo"];
        var line = (Color)Application.Current.Resources["FcLine"];
        var hueTint = PeopleData.HueColor(person.Hue, 0.6, 0.8);
        HourBars = [];
        for (int h = 0; h < 24; h++)
        {
            var isWork = h is >= 9 and < 18;
            var isNow = h == hourInt;
            HourBars.Add(new HourBar
            {
                Width = 12,
                Height = isWork ? 28 : 14,
                Color = isNow ? indigo : (isWork ? hueTint : line),
            });
        }

        Teammates = PeopleData.All
            .Where(p => p.Team == person.Team && p.Id != person.Id)
            .Take(6)
            .ToList();
    }
}
