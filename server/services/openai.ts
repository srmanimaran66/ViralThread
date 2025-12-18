import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
// Get API key with multiple fallback methods to handle Replit caching
function getApiKey(tempApiKey?: string): string | undefined {
  // First priority: temp key passed directly
  if (tempApiKey) {
    return tempApiKey;
  }
  
  // Second priority: fresh read from environment
  const envKey = process.env.OPENAI_API_KEY;
  if (envKey) {
    return envKey;
  }
  
  return undefined;
}

function createOpenAIClient(apiKey: string): OpenAI {
  // Log the first few characters for debugging (never log full key)
  console.log(`OpenAI client init with key: ${apiKey?.substring(0, 10)}...`);
  
  return new OpenAI({ 
    apiKey: apiKey
  });
}

export interface GeneratedThread {
  tweets: Array<{
    content: string;
    position: number;
  }>;
}

export async function generateThreadWithAI(prompt: string, tempApiKey?: string): Promise<GeneratedThread> {
  try {
    const apiKey = getApiKey(tempApiKey);
    
    if (!apiKey) {
      throw new Error("OpenAI API key is not configured. Please add your OPENAI_API_KEY to the environment variables.");
    }
    
    if (!apiKey.startsWith('sk-')) {
      throw new Error("Invalid OpenAI API key format. The key should start with 'sk-'.");
    }

    // Create fresh client instance to avoid caching issues
    const openai = createOpenAIClient(apiKey);
    
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are an expert Twitter thread creator. Generate engaging, well-structured Twitter threads based on the user's prompt. 

Rules:
- Each tweet should be under 280 characters
- Create 3-7 tweets per thread
- First tweet should be a hook that grabs attention
- Use emojis and formatting to make tweets engaging
- Include thread numbering (1/, 2/, etc.) starting from the second tweet
- Make sure the thread flows logically
- End with a call-to-action or summary

Respond with JSON in this exact format:
{
  "tweets": [
    {
      "content": "First tweet content (hook)",
      "position": 0
    },
    {
      "content": "1/ Second tweet content",
      "position": 1
    }
  ]
}`
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    if (!result.tweets || !Array.isArray(result.tweets)) {
      throw new Error("Invalid response format from OpenAI");
    }

    // Validate and sanitize the response
    const tweets = result.tweets.map((tweet: any, index: number) => ({
      content: String(tweet.content || "").slice(0, 280), // Ensure character limit
      position: index,
    }));

    return { tweets };
  } catch (error) {
    console.error("OpenAI API error:", error);
    
    // Check if it's an authentication error and provide helpful guidance
    if ((error as any)?.status === 401) {
      throw new Error("The OpenAI API key is invalid or expired. Please check your API key at https://platform.openai.com/api-keys and ensure your account has sufficient credits.");
    }
    
    throw new Error("Failed to generate thread with AI: " + (error as Error).message);
  }
}
