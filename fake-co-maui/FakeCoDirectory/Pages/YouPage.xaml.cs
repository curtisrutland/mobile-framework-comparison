using FakeCoDirectory.Services;

namespace FakeCoDirectory.Pages;

public partial class YouPage : ContentPage
{
    public YouPage()
    {
        InitializeComponent();
        var me = PeopleData.Me;
        MeAvatar.Initials = me.Initials;
        MeAvatar.Hue = me.Hue;
        MeName.Text = me.Name;
        MeRole.Text = me.Role;
        MeMeta.Text = $"{me.Team} · {me.Loc}";
    }
}
