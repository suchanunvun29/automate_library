import { test, expect } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";
import { ManageLibraryPage } from "../../pages/library/ManageLibrary.page";
import { InformationLibraryPage } from "../../pages/library/InformationLibrary.page";
import { BaseAction } from "../../helpers/baseAction.helper";

test("test add book", async ({ page }) => {
  const bookPage = new InformationLibraryPage(page);
  const libraryPage = new ManageLibraryPage(page);
  const baseUrl = getDomain() + "/GeneralManagement/ManageLibrary";
  const base = new BaseAction(page);

  await page.goto(baseUrl);
  await page.waitForLoadState("networkidle");

  const originalName = libraryPage.getRandomLibraryName();
  await libraryPage.addLibrary(originalName, "กุ๊ก", "กุ๊กๆ ไก่");

  const row = await base.getRowByName(originalName);

  await row.locator('button[data-toggle="dropdown"]').click();
  await page.getByRole("link", { name: "ข้อมูลวารสาร" }).click();
  await page.waitForLoadState("networkidle");

  // คลิกปุ่มเปิดหน้าต่าง (Modal)
  await page.getByRole("button", { name: "เพิ่มวารสาร" }).click();

  const journalInput = page.locator("input.sJournalName");

  // 3. กรอกข้อมูลวารสาร

  await page.locator("#modalJournal input.sJournalName").fill("วุ้นเส้นวารสาร");
  await page.locator("input.sISSN").fill("วุ้นเส้น");
  await page.locator("input.sPublisher").fill("วุ้นเส้นสำนักพิมพ์");
  await page.locator("#modalJournal .select2-selection__rendered").click();
  await page.getByRole("treeitem", { name: "รายวัน" }).click();
  await page.locator("input.sPrice").fill("59");
  await page.getByRole("button", { name: "save บันทึก" }).click();
  const closeBtn = page.getByRole("button", { name: "close ปิด" });
  if (await closeBtn.isVisible()) {
    await closeBtn.click();
  }
});

//แก้
// await closeBtn.click();
//Click getByRole('button', { name: 'close ปิด' })
