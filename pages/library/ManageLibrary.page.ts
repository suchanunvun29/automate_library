// ManageLibrary.page.ts
import { Page } from "@playwright/test";
import { BaseAction } from "../../helpers/baseAction.helper";

export class ManageLibraryPage extends BaseAction {
  constructor(page: Page) {
    super(page);
  }

  getRandomLibraryName() {
    return `ห้องสมุดน้องวุ้นเส้น-${Math.floor(Math.random() * 10000)}`;
  }

  get modalInput() {
    return this.page.locator('#modalLibrary input[type="text"]');
  }
  get searchInput() {
    return this.page.locator(
      'input.select2-search__field, input[type="search"]',
    );
  }
  get loading() {
    return this.page.locator(".loadingdlg");
  }

  // เพิ่ม Locator เจาะจงสำหรับปุ่มปิดหลังบันทึกสำเร็จ
  get successCloseBtn() {
    return this.page
      .locator("#modal_success")
      .getByRole("button", { name: "close ปิด" });
  }

  async selectFromDropdown(searchText: string, optionText: string) {
    await this.searchInput.fill(searchText);
    // เพิ่ม .filter({ visible: true }) เพื่อให้ไม่ไปกดตัวที่ซ่อนอยู่หลังบ้าน
    const option = this.page
      .locator(".select2-results__option", {
        hasText: optionText,
      })
      .filter({ visible: true });

    await option.waitFor({ state: "visible" });
    await option.click();
  }

  async clearSelect2() {
    await this.page
      .locator("#modalLibrary .select2-selection__choice__remove")
      .last()
      .click();
  }

  async waitLoading() {
    await this.loading.waitFor({ state: "hidden" });
  }

  async addLibrary(name: string, seatchText: string, optionText: string) {
    const base = new BaseAction(this.page);
    await base.btnClick("add เพิ่มห้องสมุด");
    await this.modalInput.fill(name);
    await this.selectFromDropdown(seatchText, optionText);

    await base.btnClick("save บันทึก");
    await this.waitLoading();

    // ใช้ปุ่มปิดจาก Success Modal โดยตรง
    await this.successCloseBtn.click();
  }
}
