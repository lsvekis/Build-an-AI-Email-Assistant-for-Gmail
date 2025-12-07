// Helper to pull out relevant parts of the current email message.

function getEmailContent(e) {
  const messageId = e.gmail.messageId;
  const message = GmailApp.getMessageById(messageId);

  return {
    from: message.getFrom(),
    to: message.getTo(),
    subject: message.getSubject(),
    body: message.getPlainBody()
  };
}
