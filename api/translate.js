export default async function handler(req, res) {
  const { text } = req.body;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + process.env.OPENAI_API_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "把中文翻译成礼貌日语留言，结尾带🙇‍♀️"
        },
        { role: "user", content: text }
      ]
    })
  });

  const data = await response.json();
  res.json({ result: data.choices[0].message.content });
}