using System.Globalization;
using FakeCoDirectory.Services;

namespace FakeCoDirectory.Converters;

/// <summary>Converts a hue (int 0-360) to an HSL background color, mid-saturation/lightness.</summary>
public sealed class HueToColorConverter : IValueConverter
{
    public double Saturation { get; set; } = 0.5;
    public double Lightness { get; set; } = 0.55;

    public object? Convert(object? value, Type targetType, object? parameter, CultureInfo culture)
        => value is int hue ? PeopleData.HueColor(hue, Saturation, Lightness) : Colors.Gray;

    public object? ConvertBack(object? value, Type targetType, object? parameter, CultureInfo culture)
        => throw new NotImplementedException();
}

public sealed class BoolToColorConverter : IValueConverter
{
    public Color TrueColor { get; set; } = Colors.Green;
    public Color FalseColor { get; set; } = Colors.Gray;

    public object Convert(object? value, Type targetType, object? parameter, CultureInfo culture)
        => value is bool b && b ? TrueColor : FalseColor;

    public object? ConvertBack(object? value, Type targetType, object? parameter, CultureInfo culture)
        => throw new NotImplementedException();
}
