// Types for the Image2React conversion request and response

/** User-configurable options for the conversion */
export interface ConversionOptions {
	/** Whether to generate TypeScript or JavaScript */
	language: "typescript" | "javascript";
	/** Whether to allow splitting into multiple component files when applicable */
	multipleFiles: boolean;
	/** Whether to use Tailwind CSS classes or inline styles */
	useTailwind: boolean;
	/** Whether to include comments in the generated code */
	includeComments: boolean;
	/** Whether to add props when obviously needed */
	addPropsIfAvailable: boolean;
	/** Additional notes from the user */
	additionalNotes: string;
}

/** Represents an uploaded image file */
export interface ImageFile {
	/** Base64 encoded image data */
	base64: string;
	/** MIME type of the image */
	mimeType: string;
	/** Original filename */
	name: string;
}

/** Request sent to the server for conversion */
export interface ConversionRequest {
	/** Array of uploaded images (max 3) */
	images: ImageFile[];
	/** User-selected options */
	options: ConversionOptions;
}

/** A single generated component */
export interface ComponentResult {
	/** Filename for this component (e.g., "Button.tsx") */
	filename: string;
	/** The generated code */
	code: string;
	/** Brief description of the component */
	description: string;
}

/** Full response from the conversion API */
export interface ConversionResponse {
	/** Whether the conversion was successful */
	success: boolean;
	/** Array of generated components */
	components: ComponentResult[];
	/** Error message if conversion failed */
	error?: string;
}

/** Default options for new conversions */
export const defaultOptions: ConversionOptions = {
	language: "typescript",
	multipleFiles: true,
	useTailwind: true,
	includeComments: true,
	addPropsIfAvailable: true,
	additionalNotes: "",
};
