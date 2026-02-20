import { test } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";
import { ReportMostBorrowedBooksPage } from "../../pages/library/ReportOnCategoriesOfBooksMostBorrow.page";
import { report } from "node:process";

test.describe("Report On Categories Of Books Most Borrowed", () => {
  let reportPage: ReportMostBorrowedBooksPage;
  const baseURL =
    getDomain() + "/GeneralManagement/ReportMostBorrowedBooksCategory";

  test.beforeEach(async ({ page }) => {
    reportPage = new ReportMostBorrowedBooksPage(page);
    await page.goto(baseURL);
  });

  test("ควรสามารถค้นหาและส่งออกรายงานได้ทุกประเภท", async () => {
    let borrowType = ["นักเรียน", "บุคลากร"];

    for (let item of borrowType) {
      await reportPage.selectBorrowerType(item);

      // 1. ค้นหาทั้งหมด (Default เป็น ทั้งหมด)
      await reportPage.selectReportType("ทั้งหมด");
      await reportPage.clickSearch();
      await reportPage.downloadReport("Excel");
      await reportPage.downloadReport("PDF");

      // 2. ค้นหาปีการศึกษา
      await reportPage.selectReportType("ปีการศึกษา");
      await reportPage.selectAcademicYear("2599");
      await reportPage.clickSearch();
      await reportPage.downloadReport("Excel");
      await reportPage.downloadReport("PDF");

      // 3. ค้นหารายภาคเรียน
      await reportPage.selectReportType("รายภาคเรียน");
      await reportPage.selectSemester("2560/1");
      await reportPage.clickSearch();
      await reportPage.downloadReport("Excel");
      await reportPage.downloadReport("PDF");

      // 4. ค้นหารายเดือน
      await reportPage.selectReportType("รายเดือน");
      await reportPage.selectMonth("มกราคม");
      await reportPage.clickSearch();
      await reportPage.downloadReport("Excel");
      await reportPage.downloadReport("PDF");

      // 5. ค้นหารายวัน
      await reportPage.selectReportType("รายวัน");
      await reportPage.selectDay("15/02/");
      await reportPage.clickSearch();
      await reportPage.downloadReport("Excel");
      await reportPage.downloadReport("PDF");
    }
  });
});
