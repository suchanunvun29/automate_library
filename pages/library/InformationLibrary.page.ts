// pages/library/InformationLibrary.page.ts
import { Page } from "@playwright/test";
import { BaseAction } from "../../helpers/baseAction.helper";

export class InformationLibraryPage extends BaseAction {
  constructor(page: Page) {
    super(page);
  }

  // ย้ายฟังก์ชันที่เคยแดงมาไว้ที่นี่ (ในฐานะ Method ของ Class)
  async wait1second() {
    await this.page.waitForTimeout(1000);
  }

  async fillInput(roleName: string, value: string) {
    const input = this.page.getByRole("textbox", { name: roleName });
    await input.click();
    await input.fill(value);
  }

  async selectCategory(text: string) {
    const categorySearch = this.page
      .locator('input[name="book_category"], .select2-search__field')
      .last();
    await categorySearch.fill(text);
    const option = this.page
      .locator(".select2-results__option, .dropdown-item", { hasText: text })
      .filter({ visible: true })
      .first();
    await option.waitFor({ state: "visible" });
    await option.click();
  }

  async waitLoading() {
    await this.page.locator(".loadingdlg").waitFor({ state: "hidden" });
  }
}
