# SMC Year-End BDR Feedback Form

This repository contains the responsive feedback form and its Google Apps Script response collector.

## Files
- `index.html` — public-facing feedback form.
- `Code.gs` — Apps Script endpoint that writes submissions to the dedicated **BDR Responses** tab in the spreadsheet configured in the script.

## Connect the Google Sheet

1. Open [Google Apps Script](https://script.google.com/).
2. Create a new standalone project, for example **SMC Year-End BDR Feedback**.
3. Open `Code.gs` in this repository and copy its complete contents into the Apps Script editor, replacing the starter code.
4. Save the project.
5. Ensure the Google account that deploys the script has **Editor** access to the destination spreadsheet.
6. Select **Deploy → New deployment**.
7. Choose **Web app** as the deployment type.
8. Set **Execute as** to **Me**.
9. Set access to **Anyone** (or the broadest audience allowed by your organization's Google Workspace policy).
10. Deploy, authorize the requested Google permissions, and copy the Web app URL ending in `/exec`.

Google's official guide: https://developers.google.com/apps-script/guides/web

## Finish connecting the website

The website's `index.html` contains a `SCRIPT_URL` setting near the bottom of the file. Replace the empty string with the deployed Web app URL, commit the change, and wait for GitHub Pages to publish the update.

**Important:** Do not share the form with BDRs until the Apps Script URL is configured and a test submission has appeared in the **BDR Responses** tab. A browser-side confirmation alone is not proof that the row was saved.

## Response columns

The script creates a separate `BDR Responses` tab and writes:
- Submission timestamp
- Name, mobile number and email address
- All 14 multiple-choice answers
- The written suggestion / feedback

It does not write to or modify any other sheet tab.
