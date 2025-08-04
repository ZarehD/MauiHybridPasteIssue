using Microsoft.AspNetCore.Components.WebView;

namespace MauiHybridPasteIssue
{
    public partial class MainPage : ContentPage
    {
        public MainPage()
        {
            InitializeComponent();
        }

		private void blazorWebView_BlazorWebViewInitialized(object sender, BlazorWebViewInitializedEventArgs e)
		{
#if ANDROID
		e.WebView.ContextClickable = true;
		e.WebView.Settings.BuiltInZoomControls = false;
		e.WebView.Settings.DisplayZoomControls = false;
		e.WebView.Settings.SetSupportZoom(false);
#endif
		}
	}
}
