// Delegated click handler that prevents navigation to singlePage.html when user is not logged in
document.addEventListener('click', function (e) {
    // Find the nearest anchor element for the click
    const a = e.target.closest && e.target.closest('a');
    if (!a || !a.getAttribute) return;

    const href = a.getAttribute('href') || '';
    // Only guard links that point to singlePage.html
    if (!href.includes('singlePage.html')) return;

    try {
        const raw = localStorage.getItem('loggedUser');
        const user = raw ? JSON.parse(raw) : null;
        const isLogged = user && user.username;

        if (!isLogged) {
            // Not logged in: prevent default navigation and redirect to signin
            e.preventDefault();
            // Save the intended URL so signin can redirect back after successful login
            localStorage.setItem('redirectAfterLogin', href);
            window.location.href = 'signin.html';
        }
        // If logged in, do nothing and allow the navigation
    } catch (err) {
        // On any error, be safe: prevent navigation and ask user to login
        e.preventDefault();
        localStorage.setItem('redirectAfterLogin', href);
        window.location.href = 'signin.html';
    }
});
