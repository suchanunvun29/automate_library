import { test, expect } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";
import { libraryPage } from "../../pages/library/SignInLibrary.page";
import { BaseAction } from "../../helpers/baseAction.helper";

test("check-in library", async ({ page }) => {
  const search = new libraryPage(page);
  const base = new BaseAction(page);

  await page.goto(getDomain() + "/GeneralManagement/LibraryMain");

  //  STEP 1: เลือกห้องสมุด

  await page.getByRole("textbox", { name: "เลือกห้องสมุด" }).click();
  await page.getByRole("treeitem", { name: "ห้องสมุดประถมวัย" }).click();

  await base.btnClick("ยืนยัน");

  //  STEP 2: ตอนนี้ input ถึงจะมีจริง
  const people = ["พลอย ลี่", "อิคคิว ซัง", "ริว ดราก้อน"];
  for (const name of people) {
    await search.selectPerson("#inputLibraryCheckIn", name);
    await page.waitForTimeout(200);
  }
});
//แก้
