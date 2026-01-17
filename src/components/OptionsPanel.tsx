import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Label} from "@/components/ui/label";
import {Switch} from "@/components/ui/switch";
import {Textarea} from "@/components/ui/textarea";
import type {ConversionOptions} from "@/types";

interface OptionsPanelProps {
	options: ConversionOptions;
	onOptionsChange: (options: ConversionOptions) => void;
}

export function OptionsPanel({options, onOptionsChange}: OptionsPanelProps) {
	const updateOption = <K extends keyof ConversionOptions>(
		key: K,
		value: ConversionOptions[K],
	) => {
		onOptionsChange({...options, [key]: value});
	};

	return (
		<Card className="border-border">
			<CardHeader className="pb-4">
				<CardTitle className="text-lg font-semibold text-foreground">
					Options
				</CardTitle>
			</CardHeader>
			<CardContent className="space-y-5">
				{/* Language Toggle */}
				<div className="flex items-center justify-between">
					<Label
						htmlFor="language"
						className="text-sm font-medium text-foreground">
						TypeScript
					</Label>
					<Switch
						id="language"
						checked={options.language === "typescript"}
						onCheckedChange={checked =>
							updateOption(
								"language",
								checked ? "typescript" : "javascript",
							)
						}
					/>
				</div>

				{/* Multiple Files Toggle */}
				<div className="flex items-center justify-between">
					<div>
						<Label
							htmlFor="multipleFiles"
							className="text-sm font-medium text-foreground">
							Split into multiple files
						</Label>
						<p className="text-xs text-muted-foreground mt-0.5">
							When applicable
						</p>
					</div>
					<Switch
						id="multipleFiles"
						checked={options.multipleFiles}
						onCheckedChange={checked =>
							updateOption("multipleFiles", checked)
						}
					/>
				</div>

				{/* Tailwind Toggle */}
				<div className="flex items-center justify-between">
					<div>
						<Label
							htmlFor="useTailwind"
							className="text-sm font-medium text-foreground">
							Use Tailwind CSS
						</Label>
						<p className="text-xs text-muted-foreground mt-0.5">
							Otherwise uses inline styles
						</p>
					</div>
					<Switch
						id="useTailwind"
						checked={options.useTailwind}
						onCheckedChange={checked => updateOption("useTailwind", checked)}
					/>
				</div>

				{/* Comments Toggle */}
				<div className="flex items-center justify-between">
					<Label
						htmlFor="includeComments"
						className="text-sm font-medium text-foreground">
						Include comments
					</Label>
					<Switch
						id="includeComments"
						checked={options.includeComments}
						onCheckedChange={checked =>
							updateOption("includeComments", checked)
						}
					/>
				</div>

				{/* Props Toggle */}
				<div className="flex items-center justify-between">
					<div>
						<Label
							htmlFor="addProps"
							className="text-sm font-medium text-foreground">
							Add props if available
						</Label>
						<p className="text-xs text-muted-foreground mt-0.5">
							For obvious dynamic data
						</p>
					</div>
					<Switch
						id="addProps"
						checked={options.addPropsIfAvailable}
						onCheckedChange={checked =>
							updateOption("addPropsIfAvailable", checked)
						}
					/>
				</div>

				{/* Additional Notes */}
				<div className="space-y-2">
					<Label
						htmlFor="notes"
						className="text-sm font-medium text-foreground">
						Additional notes (optional)
					</Label>
					<Textarea
						id="notes"
						placeholder="Any specific instructions for the AI..."
						value={options.additionalNotes}
						onChange={e => updateOption("additionalNotes", e.target.value)}
						className="resize-none h-20 text-sm"
					/>
				</div>
			</CardContent>
		</Card>
	);
}
