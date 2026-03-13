import { test, expect } from "@playwright/test"; // เพิ่ม expect
import { getDomain } from "../../helpers/byPass.helper";
import { ManageLibraryPage } from "../../pages/library/ManageLibrary.page";
import { BaseAction } from "../../helpers/baseAction.helper";

const originalName = ManageLibraryPage.prototype.getRandomLibraryName();
const editedName = `${originalName}-แก้ไข`;
const baseUrl = getDomain() + "/GeneralManagement/ManageLibrary";

test.describe("Library Management Flow", () => {
  let libPage: ManageLibraryPage;

  test.beforeEach(async ({ page }) => {
    libPage = new ManageLibraryPage(page);
    await page.goto(baseUrl);
    await libPage.waitLoading(); // รอให้หน้าโหลดเสร็จจริงก่อนเริ่ม
  });

  test("Should manage library: add, edit, and delete", async () => {
    const base = new BaseAction(libPage.page);

    // 1. เพิ่มห้องสมุด
    await test.step("Add Library", async () => {
      // *** ต้องมี await ตรงนี้ ***
      await libPage.addLibrary(originalName, "กุ๊ก", "กุ๊กๆ ไก่");
    });

    // 2. แก้ไขห้องสมุด
    await test.step("Edit Library", async () => {
      const row = await base.getRowByName(originalName);
      await row.locator('button[data-toggle="dropdown"]').click();
      await libPage.page
        .getByRole("link", { name: "แก้ไขข้อมูลห้องสมุด" })
        .click();

      await libPage.modalInput.fill(editedName);
      await libPage.clearSelect2();
      await libPage.selectFromDropdown("หยาด", "หยาดทิพย์ สารสิริเอกตราาาาาาา");

      await libPage.btnClick("save บันทึก");
      await libPage.waitLoading();
      await libPage.successCloseBtn.click();
    });

    // 3. ลบห้องสมุด
    await test.step("Delete Library", async () => {
      const row = await base.getRowByName(editedName);
      await row.waitFor({ state: "visible", timeout: 10000 });

      await row.locator('button[data-toggle="dropdown"]').click();
      await libPage.page.getByRole("link", { name: "ลบห้องสมุด" }).click();

      // --- ส่วนที่เพิ่ม: ยืนยันการลบ ---
      // รอให้ Popup ยืนยันขึ้นมา (มักเป็นปุ่ม "ตกลง" หรือ "ใช่")
      const confirmBtn = libPage.page.getByRole("button", {
        name: "ยืนยัน",
        exact: false,
      });
      await confirmBtn.waitFor({ state: "visible" });
      await confirmBtn.click();

      // รอจนกว่าจะลบสำเร็จ
      await libPage.waitLoading();

      // ปิด Modal แจ้งเตือนสำเร็จ (ถ้ามี)
      if (await libPage.successCloseBtn.isVisible()) {
        await libPage.successCloseBtn.click();
      }
    });
  });
});

//ผ่าน
