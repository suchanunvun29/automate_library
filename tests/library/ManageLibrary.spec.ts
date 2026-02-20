import { test } from "@playwright/test";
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
  });

  test("add library", async () => {
    // await libPage.btnClick("add เพิ่มห้องสมุด");
    // await libPage.modalInput.fill(originalName);
    // await libPage.selectFromDropdown("กุ๊ก", "กุ๊กๆ ไก่");

    // await libPage.btnClick("save บันทึก");
    // await libPage.waitLoading();

    // // ใช้ปุ่มปิดจาก Success Modal โดยตรง
    // await libPage.successCloseBtn.click();
    libPage.addLibrary(originalName, "กุ๊ก", "กุ๊กๆ ไก่");
  });

  test("edit library", async () => {
    const base = new BaseAction(libPage.page);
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

    // ใช้ปุ่มปิดจาก Success Modal เพื่อเลี่ยง Error ปุ่มซ้ำ
    await libPage.successCloseBtn.click();
  });

  test("delete library", async () => {
    // 1. รีโหลดหน้าจอเพื่อให้ตารางอัปเดตข้อมูลล่าสุด
    // await libPage.page.reload();
    // await libPage.waitLoading();

    // 2. ใช้ชื่อส่วนที่มั่นใจว่ามีอยู่ในแถวแน่นอน (เช่น ชื่อห้องสมุดที่แก้แล้ว)
    const base = new BaseAction(libPage.page);
    const row = await base.getRowByName(editedName);

    // เพิ่มการรอที่ยืดหยุ่นขึ้น
    await row.waitFor({ state: "visible", timeout: 10000 });

    await row.locator('button[data-toggle="dropdown"]').click();
    await libPage.page.getByRole("link", { name: "ลบห้องสมุด" }).click();
    // ... ขั้นตอนการยืนยันลบ ...
  });

  test.afterAll(async () => {
    await libPage.page.close();
  });
});

//ฟังก์ชันลบยังใช้ไม่ได้
