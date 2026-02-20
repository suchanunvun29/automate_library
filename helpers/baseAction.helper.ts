import { Page, expect, Locator } from "@playwright/test";

export class BaseAction {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async wait1second() {
    await this.page.waitForTimeout(1000);
  }
  async fillInput(selector: string, value: string) {
    await this.page.getByRole("textbox", { name: selector }).click();
    await this.page.getByRole("textbox", { name: selector }).fill(value);
  }

  async fillSelectorInput(selector: string, value: string) {
    await this.page.locator(selector).fill(value);
  }

  async btnSelectorClick(selector: string) {
    await this.page.locator(selector).click();
  }
  async btnClick(selector: string) {
    await this.page.getByRole("button", { name: selector }).click();
  }

  async waitForSweetAlert(expectedText?: string) {
    const modalcontent = await this.page.locator(".swal2-content");
    await expect(modalcontent).toBeVisible({ timeout: 5000 });
    const text = await modalcontent.textContent();
    if (expectedText) {
      await expect(text).toContain(expectedText);
    }
  }

  async confirmSweetAlert() {
    await this.page.locator(".swal2-confirm").click();
  }

  async waitForModal(selector?: string, expectedText?: string) {
    const modal = this.page.locator(selector || ".modal");

    await expect(modal).toBeVisible({ timeout: 5000 });

    if (expectedText) {
      const content = this.page.locator(selector + " .modal-body");
      await expect(content).toContainText(expectedText);
    }
  }

  async getRowByName(name: string) {
    const tr = this.page.locator("tr", { hasText: name }).last();
    await tr.waitFor({ state: "visible" });
    return tr;
    tr;
  }
}
