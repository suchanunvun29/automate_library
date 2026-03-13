import { test, expect } from "@playwright/test";
import { BorrowReturnReportPage } from "../../pages/library/BookBorrowingAndReturnReport.page";

test.describe("Book Borrowing and Return Report", () => {
  let reportPage: BorrowReturnReportPage;

  test.beforeEach(async ({ page }) => {
    reportPage = new BorrowReturnReportPage(page);
    await reportPage.goto();
  });

  test("Default search for staff", async () => {
    await reportPage.selectBorrowerType("บุคลากร");
    await reportPage.searchButton.click();
  });

  test("Search by student name", async () => {
    await reportPage.selectSearchType("ชื่อ-สกุลผู้ยืม");
    await reportPage.wordSearchInput.fill("กิตติพงษ์");
    await reportPage.searchButton.click();
    await reportPage.wordSearchInput.fill("วุ้นเส้น");
    await reportPage.searchButton.click();
  });

  test("Search by borrowing date (Student)", async () => {
    await reportPage.selectSearchType("ยืมวันที่");
    await reportPage.fillDateRange("20/01/2026", "20/01/2026");
    await reportPage.searchButton.click();
  });

  test("Search by return date (Staff)", async () => {
    await reportPage.selectSearchType("วันที่คืน");
    await reportPage.selectBorrowerType("บุคลากร");
    await reportPage.fillDateRange("06/01/2026", "07/01/2026");
    await reportPage.searchButton.click();
  });

  test("Export files", async () => {
    const excel = await reportPage.downloadReport("Excel");
    expect(excel.suggestedFilename()).toContain(".xlsx");

    const pdf = await reportPage.downloadReport("PDF");
    expect(pdf.suggestedFilename()).toContain(".pdf");
  });
});

//ไม่ผ่าน
