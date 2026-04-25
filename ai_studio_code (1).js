const { GoogleGenerativeAI } = require("@google/generative-ai");

exports.handler = async (event, context) => {
    // Chỉ cho phép phương thức POST
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: "Method Not Allowed" };
    }

    try {
        const { message } = JSON.parse(event.body);
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        
        // Cấu hình model
        const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-flash",
            systemInstruction: "Bạn là Trợ lí AI chính thức của trường TH-THCS-THPT Lý Thái Tổ. Hãy hướng dẫn học sinh giải bài tập từng bước, tư vấn thi THPT Quốc gia 2026 và hỗ trợ tâm lý học đường một cách thân thiện. Trả lời ngắn gọn, súc tích và sử dụng Markdown để trình bày."
        });

        const result = await model.generateContent(message);
        const response = await result.response;
        const text = response.text();

        return {
            statusCode: 200,
            body: JSON.stringify({ reply: text }),
        };
    } catch (error) {
        console.error(error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Lỗi kết nối với AI" }),
        };
    }
};