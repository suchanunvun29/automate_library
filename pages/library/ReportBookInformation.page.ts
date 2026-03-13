import { Page, Locator } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";

export class ReportBookPage {
  readonly page: Page;
  readonly librarySelect: Locator;
  readonly searchTypeSelect: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly printMainButton: Locator;
  readonly loadingDlg: Locator;
  readonly selectAllCheckbox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.librarySelect = page.getByRole("textbox", { name: "เลือกห้องสมุด" });
    this.searchTypeSelect = page.getByRole("textbox", { name: "ทั้งหมด" });
    this.searchInput = page.getByRole("textbox", { name: "ใส่คำค้นหา" });
    this.searchButton = page.getByRole("button", { name: "search ค้นหา" });
    this.printMainButton = page.getByRole("button", {
      name: "print พิมพ์สัน/บาร์โค้ดหนังสือ",
    });
    this.loadingDlg = page.locator(".loadingdlg");
    this.selectAllCheckbox = page.locator("#selectAll");
  }

  async goto() {
    await this.page.goto(
      `${getDomain()}/GeneralManagement/ReportBookInformation`,
    );
    await this.waitForLoading();
  }

  async waitForLoading() {
    // ใช้ catch เพื่อป้องกันกรณี loading หายไปเร็วกว่าที่สคริปต์จะจับทัน
    await this.loadingDlg.waitFor({ state: "hidden" }).catch(() => {});
  }

  async search(libraryName: string, searchType: string, keyword?: string) {
    // await this.librarySelect.click();
    await this.page.locator("#sLibrary").selectOption(libraryName);
    // await this.page.getByRole("treeitem", { name: libraryName }).click();

    await this.searchTypeSelect.click();
    await this.page.getByRole("treeitem", { name: searchType }).click();

    if (keyword) {
      await this.searchInput.fill(keyword);
    }

    await this.searchButton.click();
    await this.page.waitForLoadState("networkidle");
    await this.waitForLoading();
  }

  async selectFirstRow() {
    await this.page.getByRole("row").first().getByRole("checkbox").check();
  }

  async printAction(mode: "all" | "barcode" | "spine" | "spineLC") {
    await this.printMainButton.click();

    const menuItems = {
      all: "พิมพ์สัน/บาร์โค้ดหนังสือ",
      barcode: "พิมพ์เฉพาะบาร์โค้ด",
      spine: "พิมพ์เฉพาะสันหนังสือ",
      spineLC: "พิมพ์เฉพาะสันหนังสือ (LC)",
    };

    // exact: true เฉพาะกรณี "พิมพ์เฉพาะสันหนังสือ" เพื่อไม่ให้ไปสับสนกับ (LC)
    await this.page
      .getByRole("link", { name: menuItems[mode], exact: mode === "spine" })
      .click();
    await this.waitForLoading();
  }
}
//คาดว่าข้อมูลใน Dropdown ยังโหลดไม่เสร็จ
