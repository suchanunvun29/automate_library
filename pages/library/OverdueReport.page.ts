import { Page, Locator } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";

export class OverdueReportPage {
  readonly page: Page;
  readonly searchTypeDropdown: Locator;
  readonly borrowerTypeDropdown: Locator;
  readonly searchButton: Locator;
  readonly wordSearchInput: Locator;
  readonly dateSearchInput: Locator;
  readonly startDateInput: Locator;
  readonly endDateInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchTypeDropdown = page.locator("#select2-searchType-container");
    this.borrowerTypeDropdown = page.locator(".select2-selection", {
      hasText: /นักเรียน|บุคลากร/,
    });
    this.searchButton = page.getByRole("button", {
      name: /ค้นหา|search ค้นหา/,
    });
    this.wordSearchInput = page.locator("#word_of_search");
    this.dateSearchInput = page.locator("#date_of_search");
    this.startDateInput = page.getByRole("textbox", { name: "วันที่เริ่มต้น" });
    this.endDateInput = page.getByRole("textbox", { name: "วันที่สิ้นสุด" });
  }

  async goto() {
    await this.page.goto(getDomain() + "/GeneralManagement/ReportBacklog");
  }

  async selectSearchType(type: string) {
    await this.searchTypeDropdown.click();
    await this.page.getByRole("treeitem", { name: type, exact: true }).click();
  }

  async selectBorrowerType(type: "นักเรียน" | "บุคลากร") {
    // เลือกเฉพาะกรณีที่ค่าปัจจุบันไม่ใช่ค่าที่ต้องการ
    await this.borrowerTypeDropdown.click();
    await this.page.getByRole("treeitem", { name: type }).click();
  }

  async selectDateInPicker(
    input: Locator,
    dayMonth: string,
    action?: "next" | "prev",
  ) {
    await input.click();
    const picker = this.page.locator(".picker--opened");
    if (action === "prev")
      await picker.getByRole("button", { name: "Previous month" }).click();
    if (action === "next")
      await picker.getByRole("button", { name: "Next month" }).click();

    // ใช้ Regex เพื่อรองรับ format วันที่ เช่น /05\/02\//
    const dayRegex = new RegExp(dayMonth.replace(/\//g, "\\/"));
    await picker.getByLabel(dayRegex).first().click();
  }

  async exportFile(format: "Excel" | "PDF") {
    await this.page.getByRole("button", { name: "download ส่งออก" }).click();
    const downloadPromise = this.page.waitForEvent("download");
    await this.page
      .getByRole("link", {
        name: format === "PDF" ? "picture_as_pdf PDF" : "Excel",
      })
      .click();
    return await downloadPromise;
  }
}
