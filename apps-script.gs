// Paste this into Google Apps Script (Google Sheet -> Extensions -> Apps Script).
// Replace the email address below with yours.

const NOTIFY_EMAIL = "youremail@gmail.com";

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  // Create the header row the first time
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Order ID", "Name", "Phone", "Address", "Delivery Date",
                     "Payment", "GCash Ref", "Items", "Total", "Notes", "Status"]);
  }

  const d = JSON.parse(e.postData.contents);

  sheet.appendRow([new Date(), d.orderId, d.name, d.phone, d.address, d.deliveryDate,
                   d.payment, d.gcashRef, d.items, d.total, d.notes, "New"]);

  try {
    MailApp.sendEmail(
      NOTIFY_EMAIL,
      "New order " + d.orderId,
      "Name: " + d.name + "\nPhone: " + d.phone + "\nAddress: " + d.address +
      "\nPayment: " + d.payment + (d.gcashRef ? " (Ref: " + d.gcashRef + ")" : "") +
      "\nItems: " + d.items + "\nTotal: PHP " + d.total + "\nNotes: " + d.notes
    );
  } catch (err) {
    // Email failed, but the order is still saved in the sheet
  }

  return ContentService.createTextOutput("ok");
}
