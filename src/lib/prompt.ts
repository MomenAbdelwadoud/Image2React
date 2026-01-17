import type {ConversionOptions} from "@/types";
export function buildPrompt(options: ConversionOptions): string {
	const {
		language,
		multipleFiles,
		useTailwind,
		includeComments,
		addPropsIfAvailable,
		additionalNotes,
	} = options;

	const extension = language === "typescript" ? "tsx" : "jsx";
	const typeAnnotations =
		language === "typescript"
			? "Include TypeScript type annotations for props and state."
			: "Do not include TypeScript types, use plain JavaScript.";

	const stylingInstructions = useTailwind
		? "Use Tailwind CSS classes for all styling. Use common utility classes."
		: "Use inline style={{}} objects for all styling. Do not use any CSS classes.";

	const componentSplit = multipleFiles
		? "If the UI clearly has distinct, reusable components (like a header, card, button, etc.), split them into separate files. Otherwise, keep everything in a single file if it makes more sense."
		: "Keep all code in a single file, even if there are multiple logical components.";

	const propsGuidance = addPropsIfAvailable
		? "If a component has obvious dynamic data (like text, images, colors that would change), add props for them. If everything looks static, don't force props."
		: "Make components fully static with hardcoded values. Do not add any props.";

	const commentsGuidance = includeComments
		? "Add brief, helpful comments explaining key parts of the code."
		: "Do not include any comments in the code.";

	const userNotes = additionalNotes
		? `\n\nAdditional user notes: ${additionalNotes}`
		: "";

	return `You are an expert React developer. Analyze the provided UI screenshot(s) and generate React component code.

## Requirements:
1. ${typeAnnotations}
2. ${stylingInstructions}
3. ${componentSplit}
4. ${propsGuidance}
5. ${commentsGuidance}
6. Use modern React practices (functional components, hooks if needed).
7. Make the components pixel-perfect to the design.
8. Use semantic HTML elements where appropriate.
9. All component files should be named in PascalCase with .${extension} extension.
10. Import statements should assume all components are in the same folder.

## Response Format:
You MUST respond with valid JSON in this exact format:
{
  "components": [
    {
      "filename": "ComponentName.${extension}",
      "code": "// Full component code here",
      "description": "Brief description of what this component does"
    }
  ]
}

IMPORTANT:
- The "code" field must be a valid string with escaped newlines (\\n) and quotes.
- Do NOT use markdown code blocks. Return only raw JSON.
- If there are multiple components, include all of them in the components array.
- The main/parent component should be listed first.${userNotes}

Now analyze the provided image(s) and generate the React component(s).`;
}
