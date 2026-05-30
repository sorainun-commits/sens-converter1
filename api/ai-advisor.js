// Vercel Serverless Function — Gemini API プロキシ
// APIキーはVercelの環境変数 GEMINI_API_KEY に設定してください

export default async function handler(req, res) {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY is not set" });
  }

  const { game, sensitivity, dpi, edpi, cm360, style, concern, lang } = req.body;

  if (!game || !sensitivity || !dpi) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const isJa = lang === "ja";

  const prompt = isJa
    ? `あなたはFPSゲームの感度設定の専門家アドバイザーです。
以下のユーザー情報を元に、具体的で実用的な感度アドバイスを日本語で提供してください。

【ユーザー情報】
- メインゲーム: ${game}
- 現在の感度: ${sensitivity}
- DPI: ${dpi}
- eDPI（実効感度）: ${edpi}
- cm/360（1回転に必要なマウス移動距離）: ${cm360} cm
- プレイスタイル: ${style}
- 悩み・相談内容: ${concern}

【回答の形式】
1. 現在の感度の評価（プロの平均と比較して高い/低い/標準かを具体的に）
2. プレイスタイルと感度の相性分析
3. 具体的な改善提案（数値を含めて）
4. 練習方法のアドバイス

回答は400文字以内で、箇条書きを使わず自然な文章で書いてください。`
    : `You are an expert FPS sensitivity advisor.
Based on the user's information below, provide specific and practical sensitivity advice in English.

【User Info】
- Main Game: ${game}
- Current Sensitivity: ${sensitivity}
- DPI: ${dpi}
- eDPI (effective DPI): ${edpi}
- cm/360 (mouse distance per full rotation): ${cm360} cm
- Playstyle: ${style}
- Concern: ${concern}

【Response Format】
1. Evaluation of current sensitivity (compared to pro average)
2. Compatibility analysis of playstyle and sensitivity
3. Specific improvement suggestions (with numbers)
4. Practice advice

Keep the response under 400 characters, written in natural prose without bullet points.`;

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 600
          }
        })
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error("Gemini API error:", errText);
      return res.status(502).json({ error: "Gemini API error" });
    }

    const geminiData = await geminiRes.json();
    const advice = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    if (!advice) {
      return res.status(502).json({ error: "Empty response from Gemini" });
    }

    return res.status(200).json({ advice });
  } catch (err) {
    console.error("Handler error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
