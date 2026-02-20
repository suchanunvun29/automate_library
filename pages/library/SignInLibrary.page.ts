import { Page } from "@playwright/test";
import { BaseAction } from "../../helpers/baseAction.helper";

export class libraryPage {
  constructor(private readonly page: Page) {}

  async selectPerson(inputLabel: string, keyword: string) {
    const base = new BaseAction(this.page);
    await this.page.keyboard.press("Escape");
    await base.fillSelectorInput(inputLabel, keyword);

    await this.page.keyboard.press("Enter");
    await base.btnSelectorClick("#btnLibraryCheckIn");
    await this.page.waitForLoadState("networkidle");
  }
}
