import { test, expect } from "../../fixtures/test.fixture";
import { LinkedInLoginPage } from "../../pages/linkedin-login.page";

test(
  "NIK-TC-298: LinkedIn Sign in with Apple button is present on the login page and initiates the Apple OAuth flow",
  async ({ context }) => {
    // Arrange
    const page = await context.newPage();
    const linkedInLoginPage = new LinkedInLoginPage(page);
    await linkedInLoginPage.open();

    // Assert — login page URL and Sign in with Apple button visibility
    await expect(page).toHaveURL(/linkedin\.com\/login/);
    await expect(linkedInLoginPage.signInWithAppleButton).toBeVisible();

    // Act — click Sign in with Apple; it opens a popup/new tab
    const [applePopup] = await Promise.all([
      context.waitForEvent("page"),
      linkedInLoginPage.clickSignInWithApple(),
    ]);

    // Assert — Apple OAuth popup URL confirms the OAuth flow was initiated
    await applePopup.waitForLoadState("domcontentloaded");
    expect(applePopup.url()).toContain("appleid.apple.com/auth/authorize");
    expect(applePopup.url()).toContain("client_id=com.linkedin.LinkedIn.service");

    // Note: the Apple popup page body depends on a one-time server-side nonce
    // exchange that cannot be reliably completed in an automated browser;
    // the URL assertions above are sufficient to confirm the OAuth flow started.

    await applePopup.close();
    await page.close();
  }
);
