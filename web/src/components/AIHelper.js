import React, { useRef, useState, useEffect } from "react";
import "./AIHelper.css";

// AIHelper: a small UI to send a prompt + current expenses to an AI endpoint.
// Configure endpoint and optional key in .env.local as REACT_APP_AI_URL and REACT_APP_AI_KEY
function AIHelper({ expenses = [] }) {
  const [prompt, setPrompt] = useState("Tóm tắt chi tiêu của tôi.");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const controllerRef = useRef(null);

  const apiUrl = process.env.REACT_APP_AI_URL;
  const apiKey = process.env.REACT_APP_AI_KEY;
  console.log("API URL:", apiUrl);
  console.log("API Key:", apiKey);

  useEffect(() => {
    return () => {
      // cleanup on unmount
      if (controllerRef.current) controllerRef.current.abort();
    };
  }, []);

  async function callAI() {
    setLoading(true);
    setError("");
    setResult("");

    if (!apiUrl) {
      setError("Vui lòng cấu hình REACT_APP_AI_URL trong .env.local");
      setLoading(false);
      return;
    }

    controllerRef.current = new AbortController();
    const signal = controllerRef.current.signal;

    try {
      // Build a friendly prompt including a short summary of expenses
      const summary = expenses
        .slice(0, 10)
        .map((e) => `- ${e.title} | ${e.category || "-"}: ${e.amount}`)
        .join("\n");
      const fullPrompt = `Bạn là trợ lý AI thân thiện. Dưới đây là dữ liệu chi tiêu (mới nhất lên đầu):\n${summary}\n\nYêu cầu: ${prompt}`;

      // Build fetchUrl (use apiUrl if provided, otherwise fall back to Google Gemini if apiKey exists)
      let fetchUrl = apiUrl;
      let isGoogle = false;
      if (!fetchUrl && apiKey) {
        // construct Google Generative Language endpoint URL with key
        fetchUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${encodeURIComponent(
          apiKey
        )}`;
        isGoogle = true;
      }

      let fetchOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: null,
        signal,
      };

      // Special-case Google Generative Language (PaLM/gemini) endpoint pattern
      const maybeGoogle =
        isGoogle ||
        (fetchUrl &&
          (fetchUrl.includes("generativelanguage.googleapis.com") ||
            fetchUrl.includes("googleapis.com")));
      if (maybeGoogle) {
        // If user provided an explicit google apiUrl and an apiKey, attach key as query param if not present
        if (!isGoogle && apiKey && fetchUrl && !fetchUrl.includes("key=")) {
          const sep = fetchUrl.includes("?") ? "&" : "?";
          fetchUrl = `${fetchUrl}${sep}key=${encodeURIComponent(apiKey)}`;
        }

        // Use a payload shape compatible with generateContent used in examples
        fetchOptions.body = JSON.stringify({
          contents: [{ parts: [{ text: fullPrompt }] }],
        });
      } else {
        // Generic endpoint: send prompt and expenses
        fetchOptions.body = JSON.stringify({ prompt: fullPrompt, expenses });
        if (apiKey) {
          // common pattern: Bearer token
          fetchOptions.headers = {
            ...fetchOptions.headers,
            Authorization: `Bearer ${apiKey}`,
          };
        }
      }

      const res = await fetch(fetchUrl, fetchOptions);
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`HTTP ${res.status} ${res.statusText} ${text}`);
      }

      const data = await res.json().catch(() => null);

      // Parse response heuristically
      let out = "";
      if (!data) out = "";
      else if (data.text) out = data.text;
      else if (data.result) out = data.result;
      else if (data.reply) out = data.reply;
      else if (data.output) out = JSON.stringify(data.output);
      else if (data.candidates?.[0]?.content?.parts?.[0]?.text)
        out = data.candidates[0].content.parts[0].text;
      else out = JSON.stringify(data, null, 2);

      setResult(out || "Không có phản hồi cụ thể.");
    } catch (err) {
      if (err.name === "AbortError") setError("Đã hủy yêu cầu.");
      else setError("Lỗi khi gọi AI: " + String(err.message || err));
    } finally {
      setLoading(false);
      controllerRef.current = null;
    }
  }

  function cancel() {
    if (controllerRef.current) controllerRef.current.abort();
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(result || "");
    } catch (e) {
      // ignore
    }
  }

  return (
    <div className="ai-helper">
      <h3>Trợ lý AI</h3>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={4}
      />
      <div className="ai-controls">
        <button className="btn btn-primary" onClick={callAI} disabled={loading}>
          {loading ? "Đang..." : "Gửi tới AI"}
        </button>
        {loading && (
          <button
            className="btn btn-ghost"
            onClick={cancel}
            style={{ marginLeft: 8 }}
          >
            Hủy
          </button>
        )}
        <button className="btn" onClick={copyResult} style={{ marginLeft: 8 }}>
          Sao chép kết quả
        </button>
      </div>

      {error && (
        <div style={{ color: "var(--danger)", marginTop: 8 }}>{error}</div>
      )}

      <div className="ai-result" style={{ marginTop: 8 }}>
        <pre>{result}</pre>
      </div>
    </div>
  );
}

export default AIHelper;
