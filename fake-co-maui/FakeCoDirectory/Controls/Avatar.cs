using FakeCoDirectory.Services;
using Microsoft.Maui.Controls.Shapes;

namespace FakeCoDirectory.Controls;

/// <summary>
/// Circular initials avatar with optional online presence dot.
/// The original design used an oklch gradient; we approximate with a single
/// hue-driven HSL fill (no gradient dep needed).
/// </summary>
public class Avatar : Grid
{
    public static readonly BindableProperty NameProperty = BindableProperty.Create(
        nameof(Name), typeof(string), typeof(Avatar), default(string), propertyChanged: Redraw);

    public static readonly BindableProperty InitialsProperty = BindableProperty.Create(
        nameof(Initials), typeof(string), typeof(Avatar), default(string), propertyChanged: Redraw);

    public static readonly BindableProperty HueProperty = BindableProperty.Create(
        nameof(Hue), typeof(int), typeof(Avatar), 280, propertyChanged: Redraw);

    public static readonly BindableProperty SizeProperty = BindableProperty.Create(
        nameof(Size), typeof(double), typeof(Avatar), 40d, propertyChanged: Redraw);

    public static readonly BindableProperty OnlineProperty = BindableProperty.Create(
        nameof(Online), typeof(bool?), typeof(Avatar), null, propertyChanged: Redraw);

    public string Name { get => (string)GetValue(NameProperty); set => SetValue(NameProperty, value); }
    public string Initials { get => (string)GetValue(InitialsProperty); set => SetValue(InitialsProperty, value); }
    public int Hue { get => (int)GetValue(HueProperty); set => SetValue(HueProperty, value); }
    public double Size { get => (double)GetValue(SizeProperty); set => SetValue(SizeProperty, value); }
    public bool? Online { get => (bool?)GetValue(OnlineProperty); set => SetValue(OnlineProperty, value); }

    public Avatar()
    {
        WidthRequest = Size;
        HeightRequest = Size;
        Build();
    }

    private static void Redraw(BindableObject bindable, object oldValue, object newValue)
        => ((Avatar)bindable).Build();

    private void Build()
    {
        Children.Clear();
        WidthRequest = Size;
        HeightRequest = Size;

        var letters = !string.IsNullOrEmpty(Initials)
            ? Initials
            : string.Concat((Name ?? "").Split(' ').Take(2).Select(s => s.Length > 0 ? s[..1] : ""));

        var bubble = new Border
        {
            BackgroundColor = PeopleData.HueColor(Hue),
            StrokeThickness = 0,
            StrokeShape = new RoundRectangle { CornerRadius = (float)(Size / 2) },
            WidthRequest = Size,
            HeightRequest = Size,
            Padding = 0,
            Content = new Label
            {
                Text = letters,
                TextColor = Colors.White,
                FontSize = Size * 0.38,
                FontAttributes = FontAttributes.Bold,
                HorizontalTextAlignment = TextAlignment.Center,
                VerticalTextAlignment = TextAlignment.Center,
            },
        };
        Children.Add(bubble);

        if (Online.HasValue)
        {
            var dotSize = Size * 0.28;
            var dotColor = Online.Value
                ? (Color)Application.Current!.Resources["FcOk"]
                : (Color)Application.Current!.Resources["FcOffline"];
            var dot = new Border
            {
                BackgroundColor = dotColor,
                Stroke = Colors.White,
                StrokeThickness = 2.5,
                StrokeShape = new RoundRectangle { CornerRadius = (float)(dotSize / 2) },
                WidthRequest = dotSize,
                HeightRequest = dotSize,
                HorizontalOptions = LayoutOptions.End,
                VerticalOptions = LayoutOptions.End,
                Margin = new Thickness(0, 0, -1, -1),
            };
            Children.Add(dot);
        }
    }
}
