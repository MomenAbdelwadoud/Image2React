import {CodeViewer} from "@/components/CodeViewer";
import {ImageUpload} from "@/components/ImageUpload";
import {OptionsPanel} from "@/components/OptionsPanel";
import {ThemeToggle} from "@/components/ThemeToggle";
import {Button} from "@/components/ui/button";
import {Card, CardContent} from "@/components/ui/card";
import {convertImageToReact} from "@/lib/gemini";
import type {ComponentResult, ConversionOptions, ImageFile} from "@/types";
import {defaultOptions} from "@/types";
import {createFileRoute} from "@tanstack/react-router";
import {Code, Loader2, Sparkles, Upload} from "lucide-react";
import {useState} from "react";
import {toast} from "sonner";

export const Route = createFileRoute("/")({component: App});

type TabValue = "upload" | "result";

function App() {
	const [images, setImages] = useState<ImageFile[]>([]);
	const [options, setOptions] = useState<ConversionOptions>(defaultOptions);
	const [components, setComponents] = useState<ComponentResult[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [activeTab, setActiveTab] = useState<TabValue>("upload");

	const handleGenerate = async () => {
		if (images.length === 0) {
			toast.error("Please upload at least one image");
			return;
		}

		setIsLoading(true);
		setActiveTab("result");

		try {
			const response = await convertImageToReact({
				data: {images, options},
			});

			if (!response.success) {
				toast.error(response.error || "Failed to convert image");
				return;
			}

			setComponents(response.components);
		} catch (error) {
			const message =
				error instanceof Error ? error.message : "An unexpected error occurred";
			toast.error(message);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-background">
			{/* Header */}
			<header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50 shadow-soft">
				<div className="container mx-auto px-4 h-16 flex items-center justify-between">
					<div className="flex items-center gap-2">
						<div className="p-2 rounded-lg bg-primary/10">
							<Sparkles className="h-5 w-5 text-primary" />
						</div>
						<h1 className="text-xl font-bold text-foreground">Image2React</h1>
					</div>
					<ThemeToggle />
				</div>
			</header>

			{/* Main Content */}
			<main className="container mx-auto px-4 py-8">
				<div className="max-w-7xl mx-auto">
					{/* Hero Section */}
					<div className="text-center mb-10">
						<h2 className="text-3xl font-bold tracking-tight text-foreground mb-3">
							Convert UI Screenshots to React Components
						</h2>
						<p className="text-muted-foreground max-w-2xl mx-auto text-base">
							Upload your UI designs and let AI generate ready-to-use React
							components with TypeScript support, Tailwind CSS, and more.
						</p>
					</div>

					<div className="grid lg:grid-cols-[1fr_320px] gap-8">
						{/* Left Column - Vertical Tabs with Content */}
						<div className="space-y-4">
							{/* Vertical Tab Navigation */}
							<div className="flex gap-2">
								<Button
									variant={
										activeTab === "upload" ? "default" : "outline"
									}
									onClick={() => setActiveTab("upload")}
									className="gap-2 shadow-soft">
									<Upload className="h-4 w-4" />
									Upload
								</Button>
								<Button
									variant={
										activeTab === "result" ? "default" : "outline"
									}
									onClick={() => setActiveTab("result")}
									className="gap-2 shadow-soft"
									disabled={components.length === 0 && !isLoading}>
									<Code className="h-4 w-4" />
									Result
									{components.length > 0 && (
										<span className="ml-1 text-xs bg-primary-foreground/20 px-1.5 py-0.5 rounded-full">
											{components.length}
										</span>
									)}
								</Button>
							</div>

							{/* Tab Content */}
							{activeTab === "upload" && (
								<Card className="shadow-soft">
									<CardContent className="pt-6">
										<div className="space-y-6">
											<div className="flex items-center justify-between">
												<h3 className="text-lg font-semibold text-foreground">
													Upload Images
												</h3>
												<span className="text-sm text-muted-foreground font-medium">
													{images.length}/3 images
												</span>
											</div>
											<ImageUpload
												images={images}
												onImagesChange={setImages}
											/>

											{/* Generate Button */}
											<Button
												size="lg"
												className="w-full shadow-soft"
												onClick={handleGenerate}
												disabled={
													isLoading || images.length === 0
												}>
												{isLoading ? (
													<>
														<Loader2 className="h-5 w-5 mr-2 animate-spin" />
														Generating...
													</>
												) : (
													<>
														<Sparkles className="h-5 w-5 mr-2" />
														Generate Components
													</>
												)}
											</Button>
										</div>
									</CardContent>
								</Card>
							)}

							{activeTab === "result" && (
								<div className="min-h-[400px]">
									{isLoading ? (
										<Card className="shadow-soft h-full">
											<CardContent className="flex flex-col items-center justify-center h-[400px] text-center">
												<div className="relative">
													<div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
													<div className="relative p-4 rounded-full bg-primary/10">
														<Sparkles className="h-8 w-8 text-primary animate-pulse" />
													</div>
												</div>
												<p className="mt-6 text-lg font-medium text-foreground">
													Generating components...
												</p>
												<p className="mt-2 text-sm text-muted-foreground">
													AI is analyzing your design and
													creating React code
												</p>
											</CardContent>
										</Card>
									) : (
										<CodeViewer components={components} />
									)}
								</div>
							)}
						</div>

						{/* Right Column - Options */}
						<div className="lg:sticky lg:top-24 lg:self-start">
							<div className="shadow-soft rounded-lg">
								<OptionsPanel
									options={options}
									onOptionsChange={setOptions}
								/>
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
