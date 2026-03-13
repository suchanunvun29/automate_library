import { test, expect } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";
import { BookCategoryPage } from "../../pages/library/SetUpAbookCategory.page";
import path from "path";
import { BaseAction } from "../../helpers/baseAction.helper";

test("test add and edit book category", async ({ page }) => {
  const bookCategoryPage = new BookCategoryPage(page);
  const baseUrl = getDomain() + "/GeneralManagement/BookCategorySetting";

  await bookCategoryPage.navigate(baseUrl);

  //Add Category
  const _id = 2221;
  const id = "วุ้นเส้น" + _id;
  const name = "หมวดวุ้นเส้น" + _id;
  await bookCategoryPage.addCategory(id, name, "บันทึกข้อมูลเรียบร้อย");
  await bookCategoryPage.addCategory(id, name, "หมวดหนังสือซ้ำ", false);

  await page.waitForLoadState;

  const newID = "วุ้นเส้น" + _id + " แก้ไข";

  //Edit Category
  await bookCategoryPage.editCategory(
    id,
    newID,
    "หมวดวุ้นเส้น" + _id + " แก้ไข",
    "บันทึกข้อมูลเรียบร้อย",
  );

  await page.waitForLoadState("networkidle");

  await bookCategoryPage.deleteCategory(
    newID,
    "ลบรายการเรียบร้อย",
    "คุณต้องการที่จะลบ?",
  );
});

test("manage book category", async ({ page }) => {
  const bookCategoryPage = new BookCategoryPage(page);
  const base = new BaseAction(page);
  const baseUrl = getDomain() + "/GeneralManagement/BookCategorySetting";
  await page.goto(baseUrl);
  await await page
    .getByRole("button", { name: "settings จัดการหมวดหนังสือ" })
    .click();
  await page.getByRole("link", { name: "นำเข้าหมวด" }).click();
  await page.waitForLoadState("networkidle");
  await page
    .locator("#file-upload")
    .setInputFiles(path.join(__dirname, "../../data/Import Book1.xlsx"));
  await page.getByRole("button", { name: "นําเข้าข้อมูลหมวดหนังสือ" }).click();
  await page.getByRole("button", { name: "close ปิด" }).click();

  await page.goto(baseUrl);
  // await page
  //   .getByRole("button", { name: "settings จัดการหมวดหนังสือ" })
  //   .click();
  // await page.getByRole("link", { name: "ส่งออกหมวดหนังสือ" }).click();
  // await page.waitForLoadState("networkidle");

  await page
    .getByRole("button", { name: "settings จัดการหมวดหนังสือ" })
    .click();

  await page.getByRole("link", { name: "ลบหมวดหนังสือทั้งหมด" }).click();
  await base.btnSelectorClick("#selectAll");
  await page.locator("tr .checkbox_td").first().click();
  await base.btnSelectorClick(".delete_all_book_categories");

  await base.waitForSweetAlert("คุณต้องการลบหมวดหมู่ทั้งหมดออกจากระบบใช่ไหม?");

  await base.confirmSweetAlert();
  await page.waitForTimeout(500);

  await base.waitForSweetAlert(
    "เมื่อลบแล้วไม่สามารถกู้คืนข้อมูลหมวดหมู่หนังสือได้",
  );

  await base.confirmSweetAlert();

  await page.waitForLoadState("networkidle");
  await base.waitForModal("#modal_success", "ลบข้อมูลหมวดหนังสือ");
});

//ผ่านน
