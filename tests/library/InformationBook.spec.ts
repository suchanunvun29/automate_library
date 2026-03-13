import { test, expect } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";
import { ManageLibraryPage } from "../../pages/library/ManageLibrary.page";
import { InformationLibraryPage } from "../../pages/library/InformationLibrary.page";
import { BaseAction } from "../../helpers/baseAction.helper";

test("test add book", async ({ page }) => {
  const bookPage = new InformationLibraryPage(page); // สร้าง instance
  const libraryPage = new ManageLibraryPage(page);
  const baseUrl = getDomain() + "/GeneralManagement/ManageLibrary";
  const base = new BaseAction(page);

  await page.goto(baseUrl);
  await page.waitForLoadState("networkidle");

  const originalName = libraryPage.getRandomLibraryName();

  await libraryPage.addLibrary(originalName, "กุ๊ก", "กุ๊กๆ ไก่");

  const row = await base.getRowByName(originalName);

  await row.locator('button[data-toggle="dropdown"]').click();

  await page.getByRole("link", { name: "ข้อมูลหนังสือ" }).click();

  await page.waitForLoadState("networkidle");

  const settingsBtn = page.getByRole("button", { name: /จัดการข้อมูลหนังสือ/ });
  await settingsBtn.click();

  // เพิ่มหนังสือ
  const addBookBtn = page
    .locator(".dropdown-menu")
    .getByText("เพิ่มหนังสือ")
    .filter({ visible: true });
  await addBookBtn.click({ force: true });

  // --- ใช้ Helper จาก bookPage เพื่อ Clean Code ---
  await page.locator('input[name="book_title"]').fill("วส เทส");
  await page.locator('input[name="book_barcode"]').fill("567");
  await page.locator('input[name="writer_translator"]').fill("วุ้นเส้นเขียน");
  await page
    .locator('input[name="publishing_house"]')
    .fill("วุ้นเส้นสำนักพิมพ์");

  // เรียกใช้ selectCategory ที่เราย้ายไปไว้ใน POM
  await bookPage.selectCategory("ภาษา");

  // กรอกข้อมูลอื่นๆ
  await page.locator('input[name="sISBN"]').fill("1234");
  await page.locator('input[name="number_of_page"]').fill("10");
  await page.locator('input[name="number_of_book"]').fill("1");
  await page.locator('input[name="sPrice"]').fill("59");

  // ข้อมูลสันหนังสือ
  await page.locator('input[name="sBookType"]').fill("วุ้นเส้นพิเศษ");
  await page.locator('input[name="sCallNumber"]').fill("1234วุ้น");
  await page.locator('input[name="sDDC"]').fill("12345วุ้นเส้น");
  await page.locator('input[name="publication_year"]').fill("2569");
  await page.locator('input[name="nPrintEdition"]').fill("ครั้งที่1");

  // เลือก Book
  await page.locator(".box").first().click();

  // บันทึก
  await page.getByRole("button", { name: "save Save" }).click();
  await bookPage.waitLoading();
  await page.getByRole("button", { name: "close Close" }).click();
});

//ผ่าน
