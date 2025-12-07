// Action: Summarize the current email.

function actionSummarize(e) {
  const body = (e.parameters && e.parameters.emailBody) || "";
  const prompt = [
    "Summarize the following email in a few bullet points.",
    "- Provide a short overview.",
    "- Highlight key points.",
    "- List any decisions or next steps."
  ].join("\n");

  const result = callGemini(prompt, body);
  return createResultCard(result || "No response from Gemini.");
}

// Action: Draft a reply.

function actionDraftReply(e) {
  const body = (e.parameters && e.parameters.emailBody) || "";
  const prompt = [
    "Draft a professional, concise, and friendly reply to the email below.",
    "Do not include greetings like 'Hi' or signatures; focus on the main body of the reply.",
    "Assume the sender will customize the greeting and signature."
  ].join("\n");

  const result = callGemini(prompt, body);
  return createResultCard(result || "No response from Gemini.");
}

// Action: Extract tasks and deadlines.

function actionExtractTasks(e) {
  const body = (e.parameters && e.parameters.emailBody) || "";
  const prompt = [
    "From the email below, extract all tasks, deadlines, and follow-up items.",
    "Respond as a clear checklist with:",
    "- Task description",
    "- Owner (if mentioned)",
    "- Due date (if mentioned)",
    "- Priority (if implied: low/medium/high)"
  ].join("\n");

  const result = callGemini(prompt, body);
  return createResultCard(result || "No response from Gemini.");
}
