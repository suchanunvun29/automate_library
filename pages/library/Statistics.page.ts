import { Page, expect } from "@playwright/test";

type FilterSearchData = {
  library: string;
  type: string;
  leveloremployeeType: string;
  reportType: string;
  reportArr?: {
    startDate?: string;
    endDate?: string;
    year?: string;
    team?: string;
    month?: string;
  };
};

export class StatisticsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async filterSearch(data: FilterSearchData) {
    const { library, type, leveloremployeeType, reportType, reportArr } = data;

    await this.page.locator("#sLibrary").selectOption(library);
    await this.page.locator("#borrowerType").selectOption(type);

    await this.page.waitForLoadState("networkidle");

    switch (type) {
      case "นักเรียน":
        await this.page
          .locator("#level_class")
          .selectOption(leveloremployeeType);
        break;
      case "บุคลากร":
        await this.page
          .locator("#employee_type")
          .selectOption(leveloremployeeType);
        break;
    }

    await this.page.locator("#report_type").selectOption(reportType);

    switch (reportType) {
      case "รายวัน":
        if (reportArr?.startDate) {
          await this.page
            .locator('[name="dateDialy_submit"]')
            .fill(reportArr.startDate);
        }
        break;

      case "รายเดือน":
        if (reportArr?.year) {
          await this.page
            .locator("#academic_year_for_month")
            .selectOption(reportArr.year);
        }
        if (reportArr?.month) {
          await this.page.locator("#month").selectOption(reportArr.month);
        }
        break;

      case "รายภาคเรียน":
        if (reportArr?.year) {
          await this.page
            .locator("#academic_year_for_month")
            .selectOption(reportArr.year);
        }
        if (reportArr?.month) {
          await this.page.locator("#semester").selectOption(reportArr.month);
        }
        break;

      case "ระบุช่วงเวลา":
        if (reportArr?.startDate) {
          await this.page.locator("#dateFrom").fill(reportArr.startDate);
        }
        if (reportArr?.endDate) {
          await this.page.locator("#dateTo").fill(reportArr.endDate);
        }
        break;
    }

    // 🔍 search
    await this.page.getByRole("link", { name: "search ค้นหา" }).click();
    await this.page.waitForLoadState("networkidle");

    // =======================
    // 📥 Excel download
    // =======================
    await this.page.getByRole("button", { name: "download ส่งออก" }).click();

    const [excelFile] = await Promise.all([
      this.page.waitForEvent("download"),
      this.page
        .locator(".dropdown-menu .dropdown-item")
        .filter({ hasText: "Excel" })
        .last()
        .click(),
    ]);

    expect(excelFile.suggestedFilename()).toContain(".xlsx");

    // =======================
    // 📥 PDF download
    // =======================
    await this.page.getByRole("button", { name: "download ส่งออก" }).click();

    const [pdfFile] = await Promise.all([
      this.page.waitForEvent("download"),
      this.page
        .locator(".dropdown-menu .dropdown-item")
        .filter({ hasText: "PDF" })
        .last()
        .click(),
    ]);

    expect(pdfFile.suggestedFilename()).toContain(".pdf");
  }
}
