/**
 * SMC Year-End BDR Feedback Form
 * Destination: the dedicated "BDR Responses" tab in the supplied spreadsheet.
 * Deploy as a Web App: Execute as Me; access Anyone.
 */
const SPREADSHEET_ID = "1d4bXILuaoark4bqe64OCQC7jeKPoO4D2wfQGjXOQLyg";
const RESPONSE_TAB = "BDR Responses";

const HEADERS = [
  "Submitted At", "Full Name", "Mobile Number", "Email ID",
  "Q1 Training Frequency", "Q2 Training Quality", "Q3 Training Relevance",
  "Q4 Additional Training Needed", "Q5 Support Satisfaction", "Q6 Response Time",
  "Q7 Query Resolution", "Q8 Coordination & Communication", "Q9 Product Resources",
  "Q10 Platforms & Applications", "Q11 Timely Updates", "Q12 Overall Association",
  "Q13 Support for Business Goals", "Q14 Recommendation Likelihood", "Q15 Suggestions"
];

function doGet() {
  return ContentService.createTextOutput(
    "SMC Year-End BDR Feedback endpoint is active."
  ).setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("No form data received.");
    }

    const data = JSON.parse(e.postData.contents);
    const required = [
      "name", "mobile", "email", "training_frequency", "training_quality",
      "training_relevance", "training_need", "support_satisfaction",
      "response_time", "query_resolution", "coordination", "resources",
      "platforms", "updates", "overall_satisfaction", "business_goals",
      "recommendation", "suggestions"
    ];
    const missing = required.filter(key => !String(data[key] || "").trim());
    if (missing.length) throw new Error("Missing required form fields.");

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(RESPONSE_TAB);
    if (!sheet) sheet = ss.insertSheet(RESPONSE_TAB);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length)
        .setFontWeight("bold")
        .setBackground("#101d3a")
        .setFontColor("#ffffff");
    }

    const safe = value => {
      const text = String(value == null ? "" : value).trim();
      return /^[=+@\-]/.test(text) ? "'" + text : text;
    };

    const row = [
      new Date(),
      safe(data.name), safe(data.mobile), safe(data.email),
      safe(data.training_frequency), safe(data.training_quality),
      safe(data.training_relevance), safe(data.training_need),
      safe(data.support_satisfaction), safe(data.response_time),
      safe(data.query_resolution), safe(data.coordination),
      safe(data.resources), safe(data.platforms), safe(data.updates),
      safe(data.overall_satisfaction), safe(data.business_goals),
      safe(data.recommendation), safe(data.suggestions)
    ];

    sheet.appendRow(row);
    return ContentService.createTextOutput(
      JSON.stringify({ success: true, message: "Feedback saved." })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, message: String(err.message || err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
