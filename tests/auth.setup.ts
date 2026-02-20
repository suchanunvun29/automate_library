import { byPass } from "../helpers/byPass.helper";
import { test as setup, expect } from "@playwright/test";
const authFile = "playwright/.auth/user.json";
setup("auth setup", async ({ page }) => {
  console.log("start auth setup");
  await byPass(page);

  await page.context().storageState({ path: authFile });
});
