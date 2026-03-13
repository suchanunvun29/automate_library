import { test } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";
import { ReportMostBorrowedBooksPage } from "../../pages/library/ReportOfTheMostPersonBorrowedBooks.page";
import { report } from "node:process";

test.describe("Report Of The Most Person Borrowed Books", () => {
  let reportPage: ReportMostBorrowedBooksPage;
  const baseURL = getDomain() + "/GeneralManagement/ReportMostBorrowedUser";

  test.beforeEach(async ({ page }) => {
    reportPage = new ReportMostBorrowedBooksPage(page);
    await page.goto(baseURL);
  });

  test("ตรวจสอบการค้นหาและส่งออกรายงานรูปแบบต่างๆ", async () => {
    let borrowType = ["นักเรียน", "บุคลากร"];

    for (let item of borrowType) {
      await reportPage.selectBorrowerType(item);

      // 1. ค้นหาทั้งหมด
      await reportPage.selectReportType("ทั้งหมด");
      await reportPage.clickSearch();
      await reportPage.exportFile("Excel");
      await reportPage.exportFile("PDF");

      // 2. ค้นหาปีการศึกษา
      await reportPage.selectReportType("ปีการศึกษา");
      await reportPage.selectAcademicYear("2599");
      await reportPage.clickSearch();
      await reportPage.exportFile("Excel");
      await reportPage.exportFile("PDF");

      // 3. ค้นหาภาคเรียน
      await reportPage.selectReportType("รายภาคเรียน");
      await reportPage.selectSemester("2560/1");
      await reportPage.clickSearch();
      await reportPage.exportFile("Excel");
      await reportPage.exportFile("PDF");

      // 4. ค้นหาตามเดือน
      await reportPage.selectReportType("รายเดือน");
      await reportPage.selectMonth("มกราคม");
      await reportPage.clickSearch();
      await reportPage.exportFile("Excel");
      await reportPage.exportFile("PDF");

      // 5. ค้นหาตามวัน
      await reportPage.selectReportType("รายวัน");
      await reportPage.selectDay("10/02/");
      await reportPage.clickSearch();
      await reportPage.exportFile("Excel");
      await reportPage.exportFile("PDF");
    }
  });
});

//ผ่าน แต่ไม่มีข้อมูลให้ download
