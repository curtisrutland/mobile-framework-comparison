using FakeCoDirectory.Pages;

namespace FakeCoDirectory;

public partial class AppShell : Shell
{
    public AppShell()
    {
        InitializeComponent();
        Routing.RegisterRoute("profile", typeof(ProfilePage));
    }
}
