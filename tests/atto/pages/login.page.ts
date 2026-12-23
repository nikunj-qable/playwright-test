import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly path = "/login";

  readonly newUserSignupHeading: Locator = this.page.getByRole("heading", { name: "New User Signup!" });
  readonly signupNameField: Locator = this.page.getByPlaceholder("Name");
  readonly signupEmailField: Locator = this.page.locator(
    "div.row > div.col-sm-4:nth-of-type(3) > div.signup-form > form > input:nth-of-type(3)"
  );
  readonly signupButton: Locator = this.page.getByRole("button", { name: "Signup" });
  readonly enterAccountInfoHeading: Locator = this.page.getByRole("heading", { name: "Enter Account Information" });

  constructor(page: Page) {
    super(page);
  }

  async fillSignupName(name: string): Promise<void> {
    await this.signupNameField.fill(name);
  }

  async fillSignupEmail(email: string): Promise<void> {
    await this.signupEmailField.fill(email);
  }

  async submitSignup(): Promise<void> {
    await this.signupButton.click();
    await this.page.waitForURL((url) => url.pathname === "/signup");
  }
}
