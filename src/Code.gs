// Entry point for the Gmail contextual add-on.
// This runs when the user opens a message in Gmail.

function onGmailMessageOpen(e) {
  return buildMainCard(e);
}
