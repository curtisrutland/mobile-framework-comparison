using System.Windows.Input;
using FakeCoDirectory.Models;
using FakeCoDirectory.Services;

namespace FakeCoDirectory.Pages;

public partial class OrgPage : ContentPage
{
    public OrgPage()
    {
        InitializeComponent();
        BindingContext = new OrgViewModel();
    }
}

public sealed class TeamCount
{
    public required string Team { get; init; }
    public required int Count { get; init; }
    public required Color Color { get; init; }
    public double BarWidth { get; set; }
}

public sealed class OrgViewModel
{
    public List<TeamCount> TeamCounts { get; }
    public List<Person> RecentlyJoined { get; }
    public ICommand OpenCommand { get; }

    public OrgViewModel()
    {
        var counts = PeopleData.Teams.Select(t => new TeamCount
        {
            Team = t,
            Count = PeopleData.All.Count(p => p.Team == t) * 22 + 11,
            Color = PeopleData.HueColor(PeopleData.TeamHues[t]),
        }).ToList();

        // Bar width is set as an absolute pixel value (capped) so XAML can bind to a number.
        const double maxWidth = 220;
        var max = counts.Max(c => c.Count);
        foreach (var c in counts) c.BarWidth = (double)c.Count / max * maxWidth;
        TeamCounts = counts;

        RecentlyJoined = PeopleData.All.Take(6).ToList();

        OpenCommand = new Command<Person>(async p =>
        {
            if (p is not null) await Shell.Current.GoToAsync($"profile?id={p.Id}");
        });
    }
}
