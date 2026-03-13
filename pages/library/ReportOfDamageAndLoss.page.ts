import { Page, Locator } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";

export class DamageAndLossPage {
  readonly page: Page;
  readonly searchFilterDropdown: Locator;
  readonly searchButton: Locator;
  readonly datePickerInput: Locator;
  readonly subFilterDropdown: Locator;
  readonly exportButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchFilterDropdown = page
      .getByRole("textbox", { name: "ทั้งหมด" })
      .first();
    this.subFilterDropdown = page
      .getByRole("textbox", { name: "ทั้งหมด" })
      .last();
    this.searchButton = page.getByRole("button", { name: "search ค้นหา" });
    this.datePickerInput = page.locator("#date");
    this.exportButton = page.getByRole("button", { name: "download ส่งออก" });
  }

  async goto() {
    await this.page.goto(
      `${getDomain()}/GeneralManagement/ReportOfDamageAndLoss`,
    );
  }

  async selectFilter(typeName: string) {
    await this.searchFilterDropdown.click();
    await this.page
      .getByRole("treeitem", { name: typeName, exact: true })
      .click();
  }

  async selectSubValue(value: string) {
    const dropdown = this.page.locator(".select2-selection").last();
    await dropdown.click();
    await this.page.getByRole("treeitem", { name: value }).click();
  }

  async selectDate(dayMonth: string) {
    await this.datePickerInput.click();
    await this.page.getByLabel(dayMonth).click();
  }

  async downloadReport(format: "Excel" | "PDF") {
    await this.exportButton.click();
    const downloadPromise = this.page.waitForEvent("download");

    if (format === "PDF") {
      await this.page.getByRole("link", { name: "picture_as_pdf PDF" }).click();
    } else {
      await this.page.getByRole("link", { name: "Excel" }).click();
    }

    return await downloadPromise;
  }
}

//Server ปฏิเสธการเชื่อมต่อ หรือส่ง HTTP
