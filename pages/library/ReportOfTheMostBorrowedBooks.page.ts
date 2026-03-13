import { Page, expect } from "@playwright/test";

export class ReportMostBorrowedBooksPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Locators
  private readonly typeContainer = "#select2-report_type-container";
  private readonly searchButton = "text=search ค้นหา";
  private readonly exportButton = 'role=button[name="download ส่งออก"]';
  private readonly dropdownItem = ".dropdown-menu .dropdown-item";
  private readonly borrowerType = "#borrowerType";

  async selectBorrowerType(typeName: string) {
    await this.page.locator(this.borrowerType).selectOption(typeName);
  }

  // Actions
  async selectReportType(typeName: string) {
    await this.page.locator(this.typeContainer).click();
    await this.page.getByRole("treeitem", { name: typeName }).click();
  }

  async selectAcademicYear(year: string) {
    await this.page.locator("#select2-academic_year-container").click();
    await this.page.getByRole("treeitem", { name: year }).click();
  }

  async selectSemester(term: string) {
    await this.page.locator("#select2-semester-container").click();
    await this.page.getByRole("treeitem", { name: term }).click();
  }

  async selectMonth(monthName: string) {
    await this.page.getByLabel("", { exact: true }).click();
    await this.page.getByRole("treeitem", { name: monthName }).click();
  }

  async selectDay(dateLabel: string) {
    await this.page.getByRole("textbox", { name: "วันที่" }).click();
    await this.page.getByLabel(dateLabel).click();
  }

  async clickSearch() {
    const btn = this.page.locator("button").filter({ hasText: "ค้นหา" });
    await btn.waitFor({ state: "visible" });
    await btn.click();

    // แทนที่จะใช้ networkidle ให้รอ Loading Dialog หายไปจะแม่นยำกว่า
    await this.page
      .locator(".loadingdlg")
      .waitFor({ state: "hidden" })
      .catch(() => {});
  }

  /**
   * ฟังก์ชันส่งออกไฟล์และตรวจสอบนามสกุล
   * @param format 'Excel' | 'PDF'
   */
  async exportFile(format: "Excel" | "PDF") {
    await this.page.locator(this.exportButton).click();

    const downloadPromise = this.page.waitForEvent("download");
    await this.page
      .locator(this.dropdownItem)
      .filter({ hasText: format })
      .click();
    const download = await downloadPromise;

    const extension = format === "Excel" ? ".xlsx" : ".pdf";
    expect(download.suggestedFilename()).toContain(extension);

    await this.page.waitForLoadState("networkidle");
    return download;
  }
}

//คาดว่าแดงเพราะ play wright ไม่กดปุ่ม drop drow หรือ กดแล้วแต่เกินเวลาที่กดเมนูใน drop down
