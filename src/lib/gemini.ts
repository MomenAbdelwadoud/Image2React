import type {
	ComponentResult,
	ConversionRequest,
	ConversionResponse,
	ImageFile,
} from "@/types";
import {GoogleGenerativeAI} from "@google/generative-ai";
import {createServerFn} from "@tanstack/react-start";
import {buildPrompt} from "./prompt";

/**
 * Server function to convert images to React components using Gemini AI
 */
export const convertImageToReact = createServerFn({method: "POST"})
	.inputValidator((data: ConversionRequest): ConversionRequest => data)
	.handler(async (ctx): Promise<ConversionResponse> => {
		const {images, options} = ctx.data;

		const apiKey = process.env.GEMINI_API_KEY;
		if (!apiKey || apiKey === "your_api_key_here") {
			return {
				success: false,
				components: [],
				error: "Gemini API key is not configured. Please add your API key to the .env file.",
			};
		}

		if (images.length === 0) {
			return {
				success: false,
				components: [],
				error: "Please upload at least one image.",
			};
		}

		if (images.length > 3) {
			return {
				success: false,
				components: [],
				error: "Maximum 3 images allowed.",
			};
		}

		try {
			const genAI = new GoogleGenerativeAI(apiKey);
			const model = genAI.getGenerativeModel({
				model: "gemini-2.5-flash-preview-05-20",
			});

			const prompt = buildPrompt(options);

			// Prepare image parts for Gemini
			const imageParts = images.map((img: ImageFile) => ({
				inlineData: {
					mimeType: img.mimeType,
					data: img.base64,
				},
			}));

			const result = await model.generateContent([prompt, ...imageParts]);
			const response = result.response;
			const text = response.text();

			// Parse the JSON response
			let parsedResponse: {components: ComponentResult[]};
			try {
				// Try to extract JSON from the response (in case it's wrapped in markdown)
				const jsonMatch = text.match(/\{[\s\S]*\}/);
				if (!jsonMatch) {
					throw new Error("No JSON found in response");
				}
				parsedResponse = JSON.parse(jsonMatch[0]);
			} catch {
				return {
					success: false,
					components: [],
					error: "Failed to parse AI response. Please try again.",
				};
			}

			if (!parsedResponse.components || !Array.isArray(parsedResponse.components)) {
				return {
					success: false,
					components: [],
					error: "Invalid response format from AI.",
				};
			}

			return {
				success: true,
				components: parsedResponse.components,
			};
		} catch (error) {
			const errorMessage =
				error instanceof Error ? error.message : "Unknown error occurred";
			return {
				success: false,
				components: [],
				error: `AI conversion failed: ${errorMessage}`,
			};
		}
	});
