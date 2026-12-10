import { expect, test } from "@playwright/test";

test("홈 화면이 열리고 구석 소개와 시작 버튼이 보인다", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("구석");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "태워서 보내는 곳"
  );
  await expect(page.getByRole("link", { name: "그냥 써볼까" })).toBeVisible();
});
