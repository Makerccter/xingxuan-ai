import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: "服务器尚未配置 OPENAI_API_KEY" });
  }

  try {
    const { message, history = [] } = req.body ?? {};
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "请输入消息" });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const transcript = [
      { role: "system", content: "你是星智AI，一个友好、可靠、使用中文交流的智能助手。回答清晰、准确。" },
      ...history.slice(-12).filter(x =>
        x && ["user", "assistant"].includes(x.role) && typeof x.content === "string"
      ),
      { role: "user", content: message.trim() }
    ];

    const response = await client.responses.create({
      model: "gpt-6.2-astra",
      input: transcript
    });

    return res.status(200).json({ reply: response.output_text || "暂时没有生成文字，请再试一次。" });
  } catch (error) {
    console.error("OpenAI request failed:", error?.message || error);
    return res.status(500).json({ error: "AI 服务暂时不可用，请检查 API 额度、密钥和模型权限。" });
  }
}
