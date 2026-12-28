import { expect, test, type Page } from "@playwright/test";

type Mode = "both" | "otp" | "password";

async function signInPanel(page: Page, currentMode: () => Mode) {
  await page.route("**/api/customer/**", async (route) => {
    const path = new URL(route.request().url()).pathname;
    let status = 200;
    let data: unknown = null;
    let message = "";
    if (path.endsWith("/auth/me")) {
      status = 401;
      message = "Unauthenticated.";
    } else if (path.endsWith("/auth/check-phone")) {
      data = { continuation: "choose_auth_method", mode: currentMode() };
    } else if (path.endsWith("/auth/methods")) {
      data = { mode: currentMode() };
    } else if (path.endsWith("/auth/login") && currentMode() === "otp") {
      status = 403;
      message = "Password sign-in is currently unavailable. Choose another method.";
    } else if (path.endsWith("/auth/verify-otp") && currentMode() === "password") {
      status = 403;
      message = "Verification code sign-in is currently unavailable. Choose another method.";
    }
    await route.fulfill({
      status,
      contentType: "application/json",
      body: JSON.stringify({ success: status === 200, message, data, errors: null }),
    });
  });
  await page.goto("/account");
  await page.getByPlaceholder("5555 5555").fill("55555555");
  await page.getByRole("button", { name: "Continue" }).click();
}

for (const mode of ["both", "otp", "password"] as const) {
  test(`website presents only enabled login methods (${mode})`, async ({ page }) => {
    await signInPanel(page, () => mode);
    const password = page.getByRole("button", { name: "Sign in with password" });
    const otp = page.getByRole("button", { name: "Sign in with verification code" });
    const register = page.getByRole("button", { name: "Create or claim an account" });
    const reset = page.getByRole("button", { name: "Reset my password" });

    if (mode === "otp") {
      await expect(otp).toBeVisible();
      await expect(password).toHaveCount(0);
      await expect(register).toHaveCount(0);
      await expect(reset).toHaveCount(0);
      const request = page.waitForRequest("**/auth/request-otp");
      await otp.click();
      expect((await request).postDataJSON()).toMatchObject({ purpose: "authentication", sign_in: true });
      await expect(page.getByRole("textbox", { name: "Verification code" })).toBeVisible();
    } else {
      await expect(password).toBeVisible();
      await expect(register).toBeVisible();
      await expect(reset).toBeVisible();
      if (mode === "both") {
        await expect(otp).toBeVisible();
      } else {
        await expect(otp).toHaveCount(0);
      }
      await password.click();
      await expect(page.getByPlaceholder("Password", { exact: true })).toBeVisible();
      await expect(page.getByRole("button", { name: "Forgot password?" })).toBeVisible();
      if (mode === "password") await expect(otp).toHaveCount(0);
      else await expect(otp).toBeVisible();
    }
  });
}

test("a disabled password sign-in in a stale tab recovers to the new policy", async ({ page }) => {
  let mode: Mode = "both";
  await signInPanel(page, () => mode);
  await page.getByRole("button", { name: "Sign in with password" }).click();
  await page.getByPlaceholder("Password", { exact: true }).fill("password123");
  mode = "otp";
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.getByText("Sign-in options have changed. Please choose an available method.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in with password" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Sign in with verification code" })).toBeVisible();
  await expect(page.getByText("+97455555555")).toBeVisible();
});

test("a disabled OTP in a stale tab recovers without losing the phone number", async ({ page }) => {
  let mode: Mode = "both";
  await signInPanel(page, () => mode);
  await page.getByRole("button", { name: "Sign in with verification code" }).click();
  await page.getByRole("textbox", { name: "Verification code" }).fill("654321");
  mode = "password";
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.getByText("Sign-in options have changed. Please choose an available method.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in with verification code" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Sign in with password" })).toBeVisible();
  await expect(page.getByText("+97455555555")).toBeVisible();
});
