'use server';

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.1-8b-instant';

/**
 * Robust JSON parser to handle potential LLM conversational garbage
 */
function safeJSONParse(raw: string) {
    const cleaned = raw.replace(/```json|```/gi, '').trim();
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start === -1 || end === -1) throw new Error('AI response did not contain valid JSON');
    return JSON.parse(cleaned.slice(start, end + 1));
}

/**
 * Core Groq API Caller
 */
async function callGroq(messages: any[], temperature = 0.5) {
    if (!process.env.GROQ_API_KEY) {
        throw new Error("GROQ_API_KEY is missing in your environment variables.");
    }

    const res = await fetch(GROQ_URL, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: MODEL,
            messages,
            temperature,
            response_format: { type: "json_object" }
        })
    });

    if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Groq API Error: ${res.status} - ${errorText}`);
    }

    const json = await res.json();
    const content = json?.choices?.[0]?.message?.content;

    if (!content) throw new Error('Empty response from Groq');
    return safeJSONParse(content);
}

/**
 * Fetches real-time technology demand indexing
 */
export async function getMarketTrends() {
    try {
        const data = await callGroq([
            {
                role: 'system',
                content: `You are a Global Tech Market Analyst. 
                Estimate 6 technology sectors that may warrant attention in the current market.
                This is an AI-generated directional snapshot, not a verified market dataset. Do not imply observed survey data.
                
                CRITICAL: All "value" scores must be integers between 10 and 100.
                Keep the direction field qualitative (e.g. "Growing interest", "Steady", "Emerging"). Do not invent percentages.
                
                Return STRICT JSON ONLY:
                {
                    "trends": [
                        { 
                            "label": "string (e.g. Agentic AI)", 
                            "value": number (10-100), 
                            "growth": "short qualitative direction, never a percentage"
                        }
                    ]
                }`
            },
            { role: 'user', content: "Generate 6 real-time technology demand vectors." }
        ]);

        return data.trends;
    } catch (err) {
        console.error("Market Trends Fetch Failed:", err);
        // Fallback to high-fidelity dummy data if API fails
        return [
            { label: "Agentic AI", value: 98, growth: "Emerging" },
            { label: "Vector DBs", value: 89, growth: "Strong signal" },
            { label: "Rust Systems", value: 82, growth: "Growing interest" },
            { label: "Zero Trust", value: 76, growth: "Steady" },
            { label: "Sovereign Cloud", value: 64, growth: "Developing" },
            { label: "Wasm Edge", value: 55, growth: "Early signal" }
        ];
    }
}

/**
 * Fetches high-velocity job opportunities globally
 */
export async function getTrendingJobs() {
    try {
        const data = await callGroq([
            {
                role: 'system',
                content: `You are an Elite Tech Recruiter.
                Generate 6 illustrative technology role profiles that help a user explore possible paths.
                These are not real job postings, companies, vacancies, or salary data. Make company names clearly fictional.
                Mix locations: Remote, SF, London, Bangalore, NYC.
                
                Return STRICT JSON ONLY:
                {
                    "jobs": [
                        { 
                            "id": "string", 
                            "title": "string", 
                            "company": "string (Modern-sounding tech company)", 
                            "location": "string", 
                            "salary": "illustrative range; prefix with 'Example:'",
                            "growth": "qualitative direction only; do not invent percentages",
                            "tags": ["string", "string"] 
                        }
                    ]
                }`
            },
            { role: 'user', content: "Generate 6 high-velocity tech opportunities." }
        ]);

        return data.jobs;
    } catch (err) {
        console.error("Trending Jobs Fetch Failed:", err);
        return [
            { id: "1", title: "AI Agent Architect", company: "Example studio", location: "Remote", salary: "Example: $180k–$250k", growth: "Emerging", tags: ["LLMs", "Python"] },
            { id: "2", title: "Rust Systems Engineer", company: "Example infrastructure lab", location: "San Francisco", salary: "Example: $160k–$220k", growth: "Growing interest", tags: ["Rust", "Wasm"] },
            { id: "3", title: "Infrastructure Lead", company: "Example cloud team", location: "London", salary: "Example: £120k–£160k", growth: "Steady", tags: ["Cloud", "Go"] },
            { id: "4", title: "Quant Analyst", company: "Example research group", location: "New York", salary: "Example: $200k+", growth: "Established", tags: ["C++", "Finance"] }
        ];
    }
}
