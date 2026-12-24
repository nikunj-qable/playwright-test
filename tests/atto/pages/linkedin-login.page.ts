import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class LinkedInLoginPage extends BasePage {
  readonly path = "https://www.linkedin.com/login/";

  get signInWithAppleButton(): Locator {
    return this.page.getByRole("button", { name: "Sign in with Apple" });
  }

  get signInHeading(): Locator {
    return this.page.getByRole("heading", { name: "Sign in" });
  }

  get emailOrPhoneField(): Locator {
    return this.page.getByLabel("Email or phone");
  }

  async open(): Promise<void> {
    await this.page.goto(this.path);
    await this.page.waitForURL(/linkedin\.com\/login/);
  }

  async clickSignInWithApple(): Promise<void> {
    await this.signInWithAppleButton.click();
  }
}
