/** Provides browser-side adapters for the supported recipe providers. */
import Anthropic from "@anthropic-ai/sdk";

/** Shared instructions keep Claude and Hugging Face responses consistent. */
const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page.
When using a Markdown table, put the header, separator, and every row on
separate lines.
`;

const anthropic = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  // This portfolio runs locally; production deployments should proxy requests server-side.
  dangerouslyAllowBrowser: true,
});

/**
 * Generates a recipe with Claude.
 *
 * @param {string[]} ingredientsArray Ingredients supplied by the user.
 * @returns {Promise<string>} Markdown recipe content.
 * @throws {Error} When Claude returns no usable content or the request fails.
 */
export async function getRecipeFromChefClaude(ingredientsArray) {
  const ingredientsString = ingredientsArray.join(", ");
  const message = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
      },
    ],
  });

  // Anthropic returns content blocks, so only the first text block is rendered.
  const recipe = message.content[0]?.text;
  if (!recipe) {
    throw new Error("Claude returned an empty recipe.");
  }
  return recipe;
}

const huggingFaceToken = import.meta.env.VITE_HF_ACCESS_TOKEN;

/**
 * Generates a recipe through Hugging Face's OpenAI-compatible router.
 *
 * @param {string[]} ingredientsArray Ingredients supplied by the user.
 * @returns {Promise<string>} Markdown recipe content.
 * @throws {Error} When the token is missing, the provider rejects the request,
 *   or no usable content is returned.
 */
export async function getRecipeFromHuggingFace(ingredientsArray) {
  if (!huggingFaceToken) {
    throw new Error(
      "Missing VITE_HF_ACCESS_TOKEN. Add it to .env before using Hugging Face."
    );
  }

  const ingredientsString = ingredientsArray.join(", ");
  const response = await fetch(
    "https://router.huggingface.co/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${huggingFaceToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b:cerebras",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
          },
        ],
        max_tokens: 1024,
      }),
    }
  );
  // Provider errors are not guaranteed to be JSON, so parse failures become an empty body.
  const responseBody = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      responseBody.error?.message ||
        `Hugging Face request failed with status ${response.status}.`
    );
  }

  const recipe = responseBody.choices?.[0]?.message?.content;
  if (!recipe) {
    throw new Error("Hugging Face returned an empty recipe.");
  }
  return recipe;
}
