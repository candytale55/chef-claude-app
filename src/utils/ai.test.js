import { beforeEach, describe, expect, it, vi } from "vitest";

const { anthropicCreateMock, fetchMock } = vi.hoisted(() => ({
  anthropicCreateMock: vi.fn(),
  fetchMock: vi.fn(),
}));

vi.mock("@anthropic-ai/sdk", () => ({
  default: class Anthropic {
    constructor() {
      this.messages = { create: anthropicCreateMock };
    }
  },
}));

vi.stubGlobal("fetch", fetchMock);

async function loadAiModule() {
  vi.resetModules();
  return import("./ai");
}

describe("recipe provider adapters", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("VITE_ANTHROPIC_API_KEY", "sk-ant-test");
    vi.stubEnv("VITE_HF_ACCESS_TOKEN", "hf-test");
  });

  it("returns the first text block from a successful Claude response", async () => {
    anthropicCreateMock.mockResolvedValue({
      content: [{ text: "# Claude recipe" }],
    });
    const { getRecipeFromChefClaude } = await loadAiModule();

    await expect(getRecipeFromChefClaude(["tomato"])).resolves.toBe(
      "# Claude recipe"
    );
    expect(anthropicCreateMock).toHaveBeenCalledOnce();
  });

  it("rejects a Claude response with no text blocks", async () => {
    anthropicCreateMock.mockResolvedValue({ content: [] });
    const { getRecipeFromChefClaude } = await loadAiModule();

    await expect(getRecipeFromChefClaude(["tomato"])).rejects.toThrow(
      "Claude returned an empty recipe."
    );
  });

  it("returns recipe Markdown from a successful Hugging Face completion", async () => {
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({
          choices: [{ message: { content: "# Hugging Face recipe" } }],
        }),
        { status: 200 }
      )
    );
    const { getRecipeFromHuggingFace } = await loadAiModule();

    await expect(getRecipeFromHuggingFace(["tomato"])).resolves.toBe(
      "# Hugging Face recipe"
    );
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("reports when the Hugging Face token is missing", async () => {
    vi.stubEnv("VITE_HF_ACCESS_TOKEN", "");
    const { getRecipeFromHuggingFace } = await loadAiModule();

    await expect(getRecipeFromHuggingFace(["tomato"])).rejects.toThrow(
      "Missing VITE_HF_ACCESS_TOKEN"
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("surfaces a Hugging Face provider or billing error", async () => {
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({ error: { message: "credits required" } }),
        { status: 402 }
      )
    );
    const { getRecipeFromHuggingFace } = await loadAiModule();

    await expect(getRecipeFromHuggingFace(["tomato"])).rejects.toThrow(
      "credits required"
    );
  });
});
