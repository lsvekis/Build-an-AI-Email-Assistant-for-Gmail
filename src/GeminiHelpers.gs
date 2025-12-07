// Shared Gemini call helper.

function callGemini(prompt, text) {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_API_KEY_HERE") {
    return "Gemini API key is not configured. Set GEMINI_API_KEY in Config.gs.";
  }

  const url = "https://generativelanguage.googleapis.com/v1/models/" +
              GEMINI_MODEL + ":generateContent?key=" + GEMINI_API_KEY;

  const payload = {
    contents: [
      {
        parts: [
          { text: prompt + "\n\n" + (text || "") }
        ]
      }
    ]
  };

  const res = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  const body = res.getContentText();
  const json = JSON.parse(body);

  if (json.candidates &&
      json.candidates[0] &&
      json.candidates[0].content &&
      json.candidates[0].content.parts &&
      json.candidates[0].content.parts[0].text) {
    return json.candidates[0].content.parts[0].text;
  }

  if (json.error) {
    return "Gemini API error: " + json.error.message +
           (json.error.status ? " (" + json.error.status + ")" : "");
  }

  return "Unexpected Gemini response:\n" + body;
}

// Simple test you can run from the Script Editor.
function testGeminiEmailAssistant() {
  const result = callGemini(
    "Summarize this email in one sentence:",
    "Hi team, just a reminder that our project review meeting is tomorrow at 10 AM. Please bring the latest metrics and be ready to discuss next steps."
  );
  Logger.log(result);
}
