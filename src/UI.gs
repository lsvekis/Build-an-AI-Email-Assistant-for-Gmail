// Build the main AI Email Assistant card.

function buildMainCard(e) {
  const msg = getEmailContent(e);

  const card = CardService.newCardBuilder();

  card.setHeader(
    CardService.newCardHeader()
      .setTitle("AI Email Assistant")
      .setSubtitle("Powered by Gemini")
  );

  const contextText = [
    "<b>From:</b> " + sanitize_(msg.from),
    "<b>Subject:</b> " + sanitize_(msg.subject)
  ].join("<br>");

  card.addSection(
    CardService.newCardSection()
      .addWidget(
        CardService.newTextParagraph().setText(contextText)
      )
  );

  const summarizeAction = CardService.newAction()
    .setFunctionName("actionSummarize")
    .setParameters({ emailBody: msg.body });

  const replyAction = CardService.newAction()
    .setFunctionName("actionDraftReply")
    .setParameters({ emailBody: msg.body });

  const tasksAction = CardService.newAction()
    .setFunctionName("actionExtractTasks")
    .setParameters({ emailBody: msg.body });

  const section = CardService.newCardSection()
    .addWidget(CardService.newTextParagraph()
      .setText("<b>What would you like to do?</b>"))
    .addWidget(
      CardService.newTextButton()
        .setText("🧾 Summarize Email")
        .setOnClickAction(summarizeAction)
    )
    .addWidget(
      CardService.newTextButton()
        .setText("✉️ Draft a Reply")
        .setOnClickAction(replyAction)
    )
    .addWidget(
      CardService.newTextButton()
        .setText("📌 Extract Tasks & Deadlines")
        .setOnClickAction(tasksAction)
    );

  card.addSection(section);

  return card.build();
}

function sanitize_(text) {
  if (!text) return "";
  return text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
