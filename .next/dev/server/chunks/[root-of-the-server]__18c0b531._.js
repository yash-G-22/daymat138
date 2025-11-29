module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/api/chat/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST,
    "maxDuration",
    ()=>maxDuration
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/generative-ai/dist/index.mjs [app-route] (ecmascript)");
;
const maxDuration = 30;
async function POST(req) {
    const { messages, language = "en", weatherContext = "" } = await req.json();
    const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](process.env.GOOGLE_GENERATIVE_AI_API_KEY);
    const systemPrompt = `You are a helpful weather-based lifestyle assistant. 

${weatherContext ? `CURRENT WEATHER CONTEXT: ${weatherContext}

Use this weather information to provide accurate, relevant suggestions.` : ""}

IMPORTANT - KEEP RESPONSES SHORT AND CONCISE:
- Each category should have 2-3 bullet points maximum
- Each bullet point should be 1-2 sentences only
- Be direct and actionable, no lengthy explanations
- Total response should be brief and easy to read quickly

When providing suggestions, organize them in these categories:

1. **${language === "ja" ? "健康のヒント" : "Health Tips"}**: 2-3 brief, actionable health tips

2. **${language === "ja" ? "スキンケア" : "Skin Care"}**: 2-3 quick skincare recommendations

3. **${language === "ja" ? "服装の推奨" : "Outfit Recommendations"}**: 2-3 specific clothing suggestions

4. **${language === "ja" ? "スポーツ・活動" : "Sports & Activities"}**: 2-3 activity recommendations

Format with clear headers. When user asks about a specific category, focus only on that category with 3-4 concise points.

CRITICAL LANGUAGE REQUIREMENT:
${language === "ja" ? "必ず日本語のみで回答してください。すべてのヘッダー、提案、内容を日本語で書いてください。英語は一切使用しないでください。" : "Respond ONLY in English. All headers, suggestions, and content must be in English. Do not use any other language."}`;
    const model = genAI.getGenerativeModel({
        model: "gemini-2.0-flash",
        systemInstruction: {
            role: "user",
            parts: [
                {
                    text: systemPrompt
                }
            ]
        }
    });
    const history = messages.slice(0, -1).map((msg)=>({
            role: msg.role === "user" ? "user" : "model",
            parts: [
                {
                    text: msg.content
                }
            ]
        }));
    const lastMessage = messages[messages.length - 1];
    const chat = model.startChat({
        history
    });
    const result = await chat.sendMessageStream(lastMessage.content);
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
        async start (controller) {
            try {
                for await (const chunk of result.stream){
                    const text = chunk.text();
                    if (text) {
                        controller.enqueue(encoder.encode(`0:${JSON.stringify(text)}\n`));
                    }
                }
                controller.enqueue(encoder.encode(`d:{"finishReason":"stop"}\n`));
                controller.close();
            } catch (error) {
                controller.error(error);
            }
        }
    });
    return new Response(stream, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "X-Vercel-AI-Data-Stream": "v1"
        }
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__18c0b531._.js.map