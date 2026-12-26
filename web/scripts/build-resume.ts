#!/usr/bin/env npx tsx
/** Typeset private/resume/resume.html into private/resume.pdf. Fails if it runs past one page. */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { PDFDocument } from "pdf-lib";

async function main() {
  const browser = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
  );
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(resolve("private/resume/resume.html")).href);
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf({ preferCSSPageSize: true });

    const doc = await PDFDocument.load(pdf);
    if (doc.getPageCount() !== 1) {
      throw new Error(`Résumé is ${doc.getPageCount()} pages; trim it to one.`);
    }
    doc.setAuthor("Nyuydine Bill Leynyuy");
    writeFileSync("private/resume.pdf", await doc.save());
    console.log("Wrote private/resume.pdf");
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
