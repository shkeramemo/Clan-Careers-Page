import { expect, test } from "@playwright/test";

test.describe("admin dashboard", () => {
  test("renders dashboard and can add a role draft", async ({ page }) => {
    await page.goto("/admin");
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();

    await expect(page.getByRole("heading", { name: "HR Admin Dashboard" })).toBeVisible();
    await page.getByRole("link", { name: "Applications" }).click();
    await expect(page).toHaveURL(/\/admin\/applications$/);
    await expect(page.getByRole("heading", { name: "Candidate Review" })).toBeVisible();

    await page.getByRole("link", { name: "Manage Roles" }).click();
    await expect(page).toHaveURL(/\/admin\/manage-roles$/);
    await expect(page.getByRole("heading", { name: "Manage Roles" })).toBeVisible();
    await expect(
      page.getByRole("tab", { name: /Published roles/ }),
    ).toBeVisible();
    await expect(page.getByRole("tab", { name: /Published roles/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(page.getByRole("heading", { name: "Post a new role" })).toHaveCount(0);

    await page.getByRole("button", { name: "Add a role" }).click();
    await expect(page.getByRole("heading", { name: "Post a new role" })).toBeVisible();

    await page.getByLabel("Job title").fill("People Operations Lead");
    await page.getByLabel("Department").fill("People");
    await page.getByLabel("Location").selectOption("Riyadh, KSA");
    await page.getByLabel("Short description").fill("Lead HR operations and candidate experience.");
    await page
      .getByLabel("Full description")
      .fill("Own HR systems, recruiting coordination, and employee lifecycle operations.");
    await page
      .getByLabel("Responsibilities")
      .fill("Run hiring workflows\nManage onboarding\nImprove HR reporting");
    await page
      .getByLabel("Requirements")
      .fill("5+ years HR operations experience\nStrong communication skills");
    await page
      .getByLabel("Benefits")
      .fill("Competitive package\nPrivate healthcare");

    await page.getByRole("button", { name: "Publish role draft" }).click();

    await expect(
      page.getByText(
        "People Operations Lead has been published successfully and is now visible on the careers page.",
      ),
    ).toBeVisible();

    await page.getByRole("link", { name: "View careers page" }).click();
    await expect(page.getByRole("heading", { name: "People Operations Lead" })).toBeVisible();
    await expect(page.getByText("4 open positions")).toBeVisible();

    await page.goto("/admin/manage-roles");
    await page.getByRole("button", { name: "Edit People Operations Lead" }).click();
    await expect(page.getByRole("heading", { name: "Edit role" })).toBeVisible();
    await page
      .getByLabel("Short description")
      .fill("Lead people operations, HR systems, and candidate experience.");
    await page
      .getByLabel("Requirements")
      .fill("7+ years HR operations experience\nStrong systems and reporting skills");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(
      page.getByText("People Operations Lead has been updated successfully."),
    ).toBeVisible();

    await page.getByRole("link", { name: "View careers page" }).click();
    await expect(
      page.getByText("Lead people operations, HR systems, and candidate experience."),
    ).toBeVisible();

    await page.goto("/admin/manage-roles");
    await page.getByRole("button", { name: "Unpublish People Operations Lead" }).click();
    await expect(
      page.getByRole("heading", { name: "Unpublish People Operations Lead?" }),
    ).toBeVisible();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "Unpublish role" })
      .click();
    await expect(page.getByRole("tab", { name: /Published roles/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(
      page.getByText(
        "People Operations Lead has been unpublished and removed from the careers page.",
      ),
    ).toBeVisible();
    await page.getByRole("tab", { name: /Unpublished roles/ }).click();
    await expect(
      page.getByRole("button", { name: "Restore People Operations Lead" }),
    ).toBeVisible();

    await page.getByRole("link", { name: "View careers page" }).click();
    await expect(page.getByRole("heading", { name: "People Operations Lead" })).toHaveCount(0);
    await expect(page.getByText("3 open positions")).toBeVisible();

    await page.goto("/admin/manage-roles");
    await page.getByRole("tab", { name: /Unpublished roles/ }).click();
    await page.getByRole("button", { name: "Restore People Operations Lead" }).click();
    await expect(
      page.getByRole("heading", { name: "Restore People Operations Lead?" }),
    ).toBeVisible();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "Restore role" })
      .click();
    await expect(
      page.getByText("People Operations Lead has been restored to the careers page."),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Restore People Operations Lead" }),
    ).toHaveCount(0);

    await page.getByRole("link", { name: "View careers page" }).click();
    await expect(page.getByRole("heading", { name: "People Operations Lead" })).toBeVisible();
    await expect(page.getByText("4 open positions")).toBeVisible();
  });
});
