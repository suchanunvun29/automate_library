import { test, expect } from "@playwright/test";
import { ReportBookPage } from "../../pages/library/ReportBookInformation.page";

test.describe("Report Book Information - Printing & Search", () => {
  let reportPage: ReportBookPage;

  test.beforeEach(async ({ page }) => {
    reportPage = new ReportBookPage(page);
    await reportPage.goto();
  });

  test("Book Spine & Barcode printing", async ({ page }) => {
    await reportPage.search("ห้องสมุดประถมวัย", "ชื่อหนังสือ");

    await reportPage.selectFirstRow();
    await reportPage.printAction("all");

    // ยืนยันการพิมพ์
    await page.getByText("print พิมพ์").click();
  });

  test("Book Barcode printing only", async ({ page }) => {
    await reportPage.search("Library for Learning", "ชื่อหนังสือ");
    await reportPage.selectFirstRow();
    await reportPage.printAction("barcode");

    await page.getByText("print พิมพ์").click();
  });

  test("Search by multiple categories and export", async ({ page }) => {
    await reportPage.search("ทั้งหมด", "ชื่อหนังสือ", "พื้นฐานการสื่อสาร");

    // ทดสอบการส่งออก
    await page.getByRole("button", { name: "download ส่งออก" }).click();
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("link", { name: "Excel" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain(".xlsx");
  });

  test("Select All and Verify Print Options", async ({ page }) => {
    await reportPage.selectAllCheckbox.check();
    await reportPage.printMainButton.click();

    const options = [
      "พิมพ์สัน/บาร์โค้ดหนังสือ",
      "พิมพ์เฉพาะบาร์โค้ด",
      "พิมพ์เฉพาะสันหนังสือ",
    ];

    for (const option of options) {
      const menu = page.getByText(option).last();
      await expect(menu).toBeVisible();
      await menu.hover();
    }
  });
});

//แก้
//await this.page.locator("#sLibrary").selectOption(libraryName);
//Select option locator('#sLibrary')
