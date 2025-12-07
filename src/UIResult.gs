// Build a card to display the result from Gemini.

function createResultCard(resultText) {
  const card = CardService.newCardBuilder();

  card.setHeader(
    CardService.newCardHeader()
      .setTitle("AI Assistant Result")
  );

  card.addSection(
    CardService.newCardSection()
      .addWidget(
        CardService.newTextParagraph()
          .setText(resultText || "No result.")
      )
  );

  return card.build();
}
