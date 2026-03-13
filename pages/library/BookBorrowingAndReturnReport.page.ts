import { Page, Locator } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";

export class BorrowReturnReportPage {
  readonly page: Page;
  readonly searchTypeSelect: Locator;
  readonly borrowerTypeSelect: Locator;
  readonly searchButton: Locator;
  readonly wordSearchInput: Locator;
  readonly exportButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchTypeSelect = page.getByRole("textbox", { name: "ทั้งหมด" });
    this.borrowerTypeSelect = page.getByRole("textbox", { name: "นักเรียน" });
    this.searchButton = page.getByRole("button", { name: "search ค้นหา" });
    this.wordSearchInput = page.locator("#word_of_search");
    this.exportButton = page.getByRole("button", { name: "download ส่งออก" });
  }

  async goto() {
    await this.page.goto(`${getDomain()}/GeneralManagement/ReportBorrowReturn`);
  }

  async selectSearchType(type: string) {
    await this.searchTypeSelect.click();
    const option = this.page.getByRole("treeitem", { name: type, exact: true });
    await option.waitFor({ state: "visible" });
    await option.click();
  }

  async selectBorrowerType(type: "นักเรียน" | "บุคลากร") {
    await this.borrowerTypeSelect.click();
    await this.page.getByRole("treeitem", { name: type }).click();
  }

  async fillDateRange(from: string, to: string) {
    await this.page.evaluate((date) => {
      const parent = document.querySelector(
        "#date_of_search_from",
      )?.parentElement;
      parent
        ?.querySelector("input[name='borrow_date']")
        ?.setAttribute("value", date);
    }, from);

    await this.page.evaluate((date) => {
      const parent =
        document.querySelector("#date_of_search_to")?.parentElement;
      parent
        ?.querySelector("input[name='borrow_date']")
        ?.setAttribute("value", date);
    }, to);

    await this.page.mouse.click(0, 0);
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

//หน้าใหม่ยังโหลดไม่เสร็จ หรือ drop down ยังโหลดไม่เสร็จ
