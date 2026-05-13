import { expect, test } from "@playwright/test";
import path from "node:path";

test.describe("careers page QA", () => {
  test("renders responsively and supports the complete job application flow", async ({
    page,
  }) => {
    await page.goto("/");
    await page.route("**/api/applications", async (route) => {
      const request = route.request();
      const payload = request.postDataJSON();

      expect(payload.jobTitle).toBe("Investment Analyst");
      expect(payload.fullName).toBe("QA Candidate");
      expect(payload.email).toBe("qa@example.com");
      expect(payload.phone).toBe("+971501234567");
      expect(payload.cvFileName).toBe("sample-cv.pdf");

      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({ ok: true }),
      });
    });

    await expect(
      page.getByRole("heading", {
        name: "Steward ambition. Build enduring value.",
      }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Find your next mandate." })).toBeVisible();

    const jobCards = page.locator("article");
    await expect(jobCards).toHaveCount(3);
    await expect(jobCards.first()).toContainText("Investment Analyst");
    await expect(jobCards.first()).toContainText("Investments");
    await expect(jobCards.first()).toContainText("Dubai, UAE");
    await expect(jobCards.first()).toContainText("Full-time");

    await jobCards.first().getByRole("button", { name: /more about investment analyst/i }).click();
    const detailsDialog = page.getByRole("dialog", { name: /investment analyst/i });
    await expect(detailsDialog).toBeVisible();
    await expect(detailsDialog).toContainText("Role overview");
    await expect(detailsDialog).toContainText("Responsibilities");
    await expect(detailsDialog).toContainText("Requirements");
    await expect(detailsDialog).toContainText("Benefits");

    await page.keyboard.press("Escape");
    await expect(detailsDialog).toBeHidden();

    await jobCards.first().getByRole("button", { name: /more about investment analyst/i }).click();
    await page.getByRole("button", { name: "Apply" }).click();

    const applicationDialog = page.getByRole("dialog", {
      name: /apply for investment analyst/i,
    });
    await expect(applicationDialog).toBeVisible();
    await expect(applicationDialog.getByLabel("Job title")).toHaveValue("Investment Analyst");

    await applicationDialog.getByRole("button", { name: "Submit application" }).click();
    await expect(applicationDialog.getByLabel("Full name")).toBeFocused();
    await expect(
      applicationDialog.getByText("Application submitted successfully."),
    ).toHaveCount(0);

    await applicationDialog.getByLabel("Full name").fill("QA Candidate");
    await applicationDialog.getByLabel("Email").fill("qa@example.com");
    await applicationDialog.getByLabel("Phone number").fill("+971501234567");
    await applicationDialog
      .getByLabel("LinkedIn URL")
      .fill("https://www.linkedin.com/in/qa-candidate");
    await applicationDialog.getByLabel("Portfolio URL").fill("https://example.com");
    await applicationDialog
      .getByLabel("Cover letter")
      .fill("I am interested in this role and available for interviews.");

    await applicationDialog
      .getByLabel("CV upload")
      .setInputFiles(path.join(process.cwd(), "tests", "fixtures", "sample-cv.pdf"));
    await expect(applicationDialog.getByText("Selected file:")).toBeVisible();
    await expect(applicationDialog.getByText("sample-cv.pdf")).toBeVisible();

    await applicationDialog.getByRole("button", { name: "Submit application" }).click();
    await expect(
      applicationDialog.getByText(
        "Application submitted successfully. Our team will review your profile and contact you if shortlisted.",
      ),
    ).toBeVisible();
    await expect(applicationDialog.getByLabel("Full name")).toHaveValue("");
    await expect(applicationDialog.getByText("sample-cv.pdf")).toHaveCount(0);
  });
});
