import { test, expect } from "@playwright/test";
import { DamageAndLossPage } from "../../pages/library/ReportOfDamageAndLoss.page";

test.describe("Damage and Loss Report Tests", () => {
  let damagePage: DamageAndLossPage;

  test.beforeEach(async ({ page }) => {
    damagePage = new DamageAndLossPage(page);
    await damagePage.goto();
  });

  test("Search by Category", async () => {
    await damagePage.selectFilter("หมวด");
    await damagePage.selectSubValue("หนังสือรวบรวมความรู้ทั่วไป สารานุกรม");
    await damagePage.searchButton.click();
  });

  test("Export Excel and PDF Report", async () => {
    const excelDownload = await damagePage.downloadReport("Excel");
    console.log(`Excel downloaded: ${excelDownload.suggestedFilename()}`);
    expect(excelDownload.suggestedFilename()).toContain(".xlsx");

    const pdfDownload = await damagePage.downloadReport("PDF");
    console.log(`PDF downloaded: ${pdfDownload.suggestedFilename()}`);
    expect(pdfDownload.suggestedFilename()).toContain(".pdf");
  });
});

//แก้ ไม่เปิด play wright
