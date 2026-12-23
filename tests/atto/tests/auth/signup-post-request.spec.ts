import { test, expect } from "../../fixtures/test.fixture";
import { LoginPage } from "../../pages/login.page";

test("NYR-TC-26: Signup form submits POST request to /signup endpoint", async ({ page }) => {
  // Arrange
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await expect(loginPage.newUserSignupHeading).toBeVisible();

  // Intercept POST request to /signup
  let interceptedRequest: { method: string; path: string } | null = null;
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.pathname === "/signup" && request.method() === "POST") {
      interceptedRequest = { method: request.method(), path: url.pathname };
    }
  });

  // Act
  await loginPage.fillSignupName("Diya Singh");
  await loginPage.fillSignupEmail("newuser+TSB-run-c07ffb7c@example.com");

  // Assert field values before submission
  await expect(loginPage.signupNameField).toHaveValue("Diya Singh");
  await expect(loginPage.signupEmailField).toHaveValue("newuser+TSB-run-c07ffb7c@example.com");

  await loginPage.submitSignup();

  // Assert
  await expect(page).toHaveURL(/\/signup/);
  await expect(loginPage.enterAccountInfoHeading).toBeVisible();
  expect(interceptedRequest).not.toBeNull();
  expect(interceptedRequest!.method).toBe("POST");
  expect(interceptedRequest!.path).toBe("/signup");
});
