// Lightweight, demo-only Google sign-in simulator.
// In production replace this with real Google OAuth flow (client_id, redirect_uri, server-side exchange).

function simulateGoogleSignIn() {
    return new Promise((resolve) => {
        // Step 1: ask for consent
        const consent = window.confirm("Siz Google hisob bilan kirishni xohlaysizmi? OK -> Ha, Cancel -> Rad etish (bosh sahifaga qaytish)");
        if (!consent) {
            // User refused Google sign-in
            resolve(null);
            return;
        }

        // Step 2: let tester choose whether to simulate an invalid Google account
        const simulateInvalid = window.confirm("Simulyatsiya: Google hisobni noto'g'ri deb ko'rsatilsinmi? OK -> Xato (account invalid), Cancel -> To'g'ri hisob (success)");
        if (simulateInvalid) {
            // Simulate an invalid Google account error
            resolve({ error: 'invalid_account' });
            return;
        }

        // Simulate retrieving a Google profile (success)
        const fakeProfile = {
            username: 'GoogleUser',
            email: 'user@gmail.com',
            provider: 'google'
        };

        // Save as loggedUser (same key as the rest of the demo app)
        try {
            localStorage.setItem('loggedUser', JSON.stringify({ username: fakeProfile.username, email: fakeProfile.email, provider: fakeProfile.provider }));
        } catch (e) {
            // ignore storage errors
        }

        resolve(fakeProfile);
    });
}
