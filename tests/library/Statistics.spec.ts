import { test, expect } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";
import { StatisticsPage } from "../../pages/library/Statistics.page";
import { url } from "node:inspector";

const baseURL =
  getDomain() + "/GeneralManagement/ReportLibraryAccessStatisticsDetails";

test("test", async ({ page }) => {
  await page.goto(baseURL);
  await page.waitForLoadState("networkidle");
  await page.locator("#borrowerType").selectOption("บุคลากร");
  await page.locator("#report_type").selectOption("รายวัน");

  // ค้นหา
  await page.getByRole("link", { name: "search ค้นหา" }).click();
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "download ส่งออก" }).click();
  const downloadExcelPromise = page.waitForEvent("download");

  const url = page.url();
  let card;

  if (url.includes("#info_card")) {
    card = page.locator("#info_card");
  } else {
    card = page.locator("#chart_card");
  }

  await card.locator(".dropdown-item", { hasText: "Excel" }).click();

  const excelFileMonthStudent = await downloadExcelPromise;
  expect(excelFileMonthStudent.suggestedFilename()).toContain(".xlsx");
  // Download PDF
  await page.getByRole("button", { name: "download ส่งออก" }).click();
  await card.locator(".dropdown-item", { hasText: "PDF" }).click();
  const downloadPdfPromise = page.waitForEvent("download");

  const pdfFileMonthStudent = await downloadPdfPromise;
  expect(pdfFileMonthStudent.suggestedFilename()).toContain(".pdf");
});

//แก้
