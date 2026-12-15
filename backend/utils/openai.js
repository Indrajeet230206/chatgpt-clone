import "dotenv/config";

const getOpenAIIAPIResponse = async (message) => {
    const options = {
        method: "POST",
        headers: {
            "content-type": "Application/json",
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: "openai/gpt-oss-20b",
            messages: [{
                role: "user",
                content: message
            }]
        })
    }

    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", options);
        const data = await response.json();
        return data.choices[0].message.content;

    } catch (err) {
        console.log(err);
    }
}

export default getOpenAIIAPIResponse;