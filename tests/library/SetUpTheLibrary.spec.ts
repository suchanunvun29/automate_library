import { test, expect } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";
import { BaseAction } from "../../helpers/baseAction.helper";

test("test add book", async ({ page }) => {
  const baseUrl = getDomain() + "/GeneralManagement/LibrarySystemSetting";
  const base = new BaseAction(page);
  await page.goto(baseUrl);

  await page.getByRole("button", { name: "edit แก้ไขข้อมูล" }).click();
  await page.locator("#editBookReturnPeriod").click();
  await page.locator("#editBookReturnPeriod").fill("13");
  await page.locator("#editBookBorrowableCount").click();
  await page.locator("#editBookBorrowableCount").fill("4");
  await page.locator("#editDialyFine").click();
  await page.locator("#editDialyFine").fill("6");
  await page.getByRole("button", { name: "save บันทึก" }).click();

  await base.waitForModal("#modal_success", "บันทึกข้อมูลเรียบร้อย");
  await page.getByRole("button", { name: "close ปิด" }).click();
});
//ผ่าน
