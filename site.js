// Leadup. Every page works without this file.
{
    // Put the Apple ID of the app here once it is on the App Store. It is the
    // number in App Store Connect under App Information, such as '1234567890'.
    // While it is empty, the buttons say "Coming soon to the App Store".
    const APP_STORE_ID = '';

    if (/^\d+$/.test(APP_STORE_ID)) {
        for (const label of document.querySelectorAll('[data-appstore]')) {
            const link = document.createElement('a');
            link.className = label.className;
            link.href = `https://apps.apple.com/app/id${APP_STORE_ID}`;
            link.textContent = 'Download on the App Store';
            label.replaceWith(link);
        }
    }
}
