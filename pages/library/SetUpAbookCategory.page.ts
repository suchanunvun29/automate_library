import { Page, Locator } from "@playwright/test";
import { BaseAction } from "../../helpers/baseAction.helper";

export class BookCategoryPage {
  readonly page: Page;
  readonly addButton: Locator;
  readonly categoryIdInput: Locator;
  readonly categoryNameInput: Locator;
  readonly saveButton: Locator;
  readonly closeButton: Locator;
  readonly base: BaseAction;

  constructor(page: Page) {
    this.page = page;
    this.addButton = page.getByRole("button", { name: "add เพิ่มหมวด" });
    this.categoryIdInput = page.getByRole("textbox", { name: "เลขหมวด" });
    this.categoryNameInput = page.getByRole("textbox", { name: "ชื่อหมวด" });
    this.saveButton = page.getByRole("button", { name: "save บันทึก" });
    this.closeButton = page.getByRole("button", { name: "close ปิด" });
    this.base = new BaseAction(this.page);
  }

  async navigate(url: string) {
    await this.page.goto(url);
    await this.page.waitForLoadState("networkidle");
  }

  async addCategory(
    id: string,
    name: string,
    modalText?: string,
    isHappyFlow: boolean = true,
  ) {
    await this.addButton.click();
    await this.categoryIdInput.fill(id);
    await this.categoryNameInput.fill(name);
    await this.saveButton.click();
    // await this.page.waitForLoadState("networkidle");
    // await this.closeButton.waitFor({ state: "visible" });
    // await this.closeButton.click();
    const selector = isHappyFlow ? "#modal_success" : "#modal_danger";
    await this.base.waitForModal(selector, modalText);
    await this.page
      .locator(selector)
      .getByRole("button", { name: "close ปิด" })
      .click();

    if (!isHappyFlow) {
      await this.page.locator("#modalEditBookCategory .close").click();
    }
    // await console.log(`Added category with ID: ${id} and Name: ${name}`);
  }

  async editCategory(
    searchId: string,
    newId: string,
    newName: string,
    modalText?: string,
  ) {
    const row = await this.base.getRowByName(searchId);

    try {
      await row.getByRole("link", { name: "toggle_on" }).click();
    } catch {
      await row.getByRole("link", { name: "toggle_off" }).click();
    }

    await row.locator(".edit").click();

    await this.categoryIdInput.fill(newId);
    await this.categoryNameInput.fill(newName);
    await this.saveButton.click();
    // await this.closeButton.click();

    await this.base.waitForModal("#modal_success", modalText);
    await this.closeButton.click();
  }

  async deleteCategory(
    searchId: string,
    modalText?: string,
    modalComfirmText?: string,
  ) {
    const row = await this.base.getRowByName(searchId);

    // console.log("Deleting category with ID:", searchId);

    await row.locator(".delete").click();
    await this.base.waitForModal("#modal_confirm_delete", modalComfirmText);
    await this.page.getByRole("button", { name: "ยืนยัน" }).click();
    await this.base.waitForModal("#modal_danger", modalText);
    await this.page.getByRole("button", { name: "close ปิด" }).click();
  }
}
