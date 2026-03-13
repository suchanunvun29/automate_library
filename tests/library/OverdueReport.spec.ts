import { test, expect } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";
import { BaseAction } from "../../helpers/baseAction.helper";
import { OverdueReportPage } from "../../pages/library/OverdueReport.page";

test.describe("Overdue Report Operations", () => {
  let reportPage: OverdueReportPage;

  test.beforeEach(async ({ page }) => {
    reportPage = new OverdueReportPage(page);
    await reportPage.goto();
  });

  test("Search by Name and Staff", async () => {
    await reportPage.selectSearchType("ชื่อ-สกุลผู้ยืม");
    await reportPage.selectBorrowerType("บุคลากร");

    await reportPage.wordSearchInput.fill("ครูทดสอบ");
    await reportPage.searchButton.click();

    await reportPage.wordSearchInput.fill("วุ้นเส้น");
    await reportPage.searchButton.click();
  });

  test("Search by Borrowing Date and Staff", async () => {
    await reportPage.selectSearchType("ยืมวันที่");
    await reportPage.selectBorrowerType("บุคลากร");

    // ครั้งที่ 1: เสิร์ชเจอ
    await reportPage.selectDateInPicker(
      reportPage.dateSearchInput,
      "20/01/",
      "prev",
    );
    await reportPage.searchButton.click();

    // ครั้งที่ 2: เสิรืชไม่เจอ
    await reportPage.selectDateInPicker(
      reportPage.dateSearchInput,
      "12/02/",
      "next",
    );
    await reportPage.searchButton.click();
  });

  test("Search by Specific Date Range (Student)", async () => {
    await reportPage.selectSearchType("ระบุวันที่");
    await reportPage.searchButton.click();

    // เลือกวันที่เริ่มต้นและสิ้นสุด
    await reportPage.selectDateInPicker(
      reportPage.startDateInput,
      "20/01/",
      "prev",
    );
    await reportPage.selectDateInPicker(reportPage.endDateInput, "05/02/"); // อยู่ในเดือนปัจจุบันไม่ต้องกด next/prev

    await reportPage.searchButton.click();
  });

  test("Export Excel and PDF", async () => {
    await reportPage.exportFile("Excel");
    await reportPage.exportFile("PDF");
  });
});

//แก้
//Overdue Report Operations › Search by Borrowing Date and Staff
