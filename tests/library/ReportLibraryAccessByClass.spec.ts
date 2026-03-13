import { test, expect } from "@playwright/test";
import { getDomain } from "../../helpers/byPass.helper";
import { BaseAction } from "../../helpers/baseAction.helper";

test("Report Library Access By Class", async ({ page }) => {
  const baseUrl = getDomain() + "/GeneralManagement/ReportLibraryAccessByClass";
  const base = new BaseAction(page);
  await page.goto(baseUrl);

  await page.locator("#report_type").selectOption("รายวัน");
  // await page.getByRole("textbox", { name: "รายวัน" }).click();
  // await page.getByRole("treeitem", { name: "รายวัน" }).click();

  await page.getByRole("textbox", { name: "วันที่" }).click();

  await page
    .getByRole("row", { name: "15/02/2026 16/02/2026 17/02/" })
    .getByLabel("17/02/")
    .click();

  await page.getByRole("link", { name: "search ค้นหา" }).click();

  await page.locator(".search").click();

  await page.waitForLoadState("networkidle");

  await page.getByRole("button", { name: "download ส่งออก" }).click();

  await page

    .locator(".dropdown-menu .dropdown-item")

    .filter({ hasText: "Excel" })

    .click();

  const excelFileAll = await page.waitForEvent("download");

  expect(excelFileAll.suggestedFilename()).toContain(".xlsx");

  await page.waitForLoadState("networkidle");

  await page.getByRole("button", { name: "download ส่งออก" }).click();

  await page

    .locator(".dropdown-menu .dropdown-item")

    .filter({ hasText: "PDF" })

    .click();

  const pdfFileAll = await page.waitForEvent("download");

  expect(pdfFileAll.suggestedFilename()).toContain(".pdf");
});

//แก้
//.getByLabel("17/02/")
//.click();
//Click getByRole('row', { name: '15/02/2026 16/02/2026 17/02/' }).getByLabel('17/02/')
