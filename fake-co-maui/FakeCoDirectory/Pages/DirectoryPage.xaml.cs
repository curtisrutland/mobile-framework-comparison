using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Runtime.CompilerServices;
using System.Windows.Input;
using FakeCoDirectory.Models;
using FakeCoDirectory.Services;

namespace FakeCoDirectory.Pages;

public partial class DirectoryPage : ContentPage
{
    public DirectoryPage()
    {
        InitializeComponent();
        BindingContext = new DirectoryViewModel();
    }
}

public sealed class LetterGroup : ObservableCollection<Person>
{
    public string Letter { get; }
    public LetterGroup(string letter, IEnumerable<Person> items) : base(items) { Letter = letter; }
}

public sealed class RailLetter
{
    public required string Letter { get; init; }
    public required Color Color { get; init; }
    public required double Opacity { get; init; }
}

public sealed class DirectoryViewModel : INotifyPropertyChanged
{
    private string _query = "";
    private string _activeTeam = "All";

    public ObservableCollection<LetterGroup> Groups { get; } = [];
    public ObservableCollection<RailLetter> Alphabet { get; } = [];
    public List<string> TeamChips { get; }
    public ICommand OpenCommand { get; }

    public string Query
    {
        get => _query;
        set { if (_query != value) { _query = value; OnPropertyChanged(); Rebuild(); } }
    }

    public string ActiveTeam
    {
        get => _activeTeam;
        set { if (_activeTeam != value && value != null) { _activeTeam = value; OnPropertyChanged(); Rebuild(); } }
    }

    public int OnlineCount => PeopleData.All.Count(p => p.Online);

    public DirectoryViewModel()
    {
        TeamChips = ["All", .. PeopleData.Teams];
        OpenCommand = new Command<Person>(async p =>
        {
            if (p is not null)
                await Shell.Current.GoToAsync($"profile?id={p.Id}");
        });
        Rebuild();
    }

    private void Rebuild()
    {
        var indigo = (Color)Application.Current!.Resources["FcIndigo"];
        var gray = (Color)Application.Current.Resources["FcInk3"];

        var filtered = PeopleData.All.Where(p =>
        {
            if (_activeTeam != "All" && p.Team != _activeTeam) return false;
            if (string.IsNullOrWhiteSpace(_query)) return true;
            var q = _query.ToLowerInvariant();
            return p.Name.ToLowerInvariant().Contains(q)
                || p.Role.ToLowerInvariant().Contains(q)
                || p.Team.ToLowerInvariant().Contains(q);
        }).OrderBy(p => p.Name).ToList();

        Groups.Clear();
        foreach (var group in filtered.GroupBy(p => p.Letter).OrderBy(g => g.Key))
            Groups.Add(new LetterGroup(group.Key, group));

        Alphabet.Clear();
        var letters = filtered.Select(p => p.Letter).ToHashSet();
        foreach (var L in "ABCDEFGHIJKLMNOPQRSTUVWXYZ")
        {
            var has = letters.Contains(L.ToString());
            Alphabet.Add(new RailLetter
            {
                Letter = L.ToString(),
                Color = has ? indigo : gray,
                Opacity = has ? 1.0 : 0.3,
            });
        }
    }

    public event PropertyChangedEventHandler? PropertyChanged;
    private void OnPropertyChanged([CallerMemberName] string? name = null)
        => PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name ?? ""));
}
