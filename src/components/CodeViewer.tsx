import {Button} from "@/components/ui/button";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import type {ComponentResult} from "@/types";
import {Check, Copy, FileCode} from "lucide-react";
import {useEffect, useState} from "react";
import {Prism as SyntaxHighlighter} from "react-syntax-highlighter";
import materialOceanic from "react-syntax-highlighter/dist/esm/styles/prism/material-oceanic";

interface CodeViewerProps {
	components: ComponentResult[];
}

export function CodeViewer({components}: CodeViewerProps) {
	const [activeTab, setActiveTab] = useState(components[0]?.filename || "");
	const [copiedFile, setCopiedFile] = useState<string | null>(null);

	// Ensure active tab is valid when components change
	useEffect(() => {
		if (components.length > 0 && !components.find(c => c.filename === activeTab)) {
			setActiveTab(components[0].filename);
		}
	}, [components, activeTab]);

	const copyToClipboard = async (code: string, filename: string) => {
		await navigator.clipboard.writeText(code);
		setCopiedFile(filename);
		setTimeout(() => setCopiedFile(null), 2000);
	};

	const customStyle = {
		margin: 0,
		borderRadius: 0,
		height: "100%",
		fontSize: "14px",
	};

	if (components.length === 0) {
		return (
			<Card className="h-full shadow-soft">
				<CardContent className="flex flex-col items-center justify-center h-64 text-center">
					<div className="p-4 rounded-full bg-muted mb-4">
						<FileCode className="h-8 w-8 text-muted-foreground" />
					</div>
					<p className="text-muted-foreground font-medium">
						Upload images and click Generate to see your React components here
					</p>
				</CardContent>
			</Card>
		);
	}

	// Single component - no tabs needed
	if (components.length === 1) {
		const component = components[0];
		return (
			<Card className="h-full flex flex-col shadow-soft overflow-hidden">
				<CardHeader className="flex-row items-center justify-between space-y-0 pb-3 border-b shrink-0">
					<div className="min-w-0">
						<CardTitle className="text-base font-mono font-semibold text-foreground truncate">
							{component.filename}
						</CardTitle>
						<p className="text-xs text-muted-foreground mt-1 truncate">
							{component.description}
						</p>
					</div>
					<Button
						variant="outline"
						size="sm"
						className="shadow-soft shrink-0 ml-2"
						onClick={() =>
							copyToClipboard(component.code, component.filename)
						}>
						{copiedFile === component.filename ? (
							<>
								<Check className="h-4 w-4 mr-1 text-green-500" />
								Copied
							</>
						) : (
							<>
								<Copy className="h-4 w-4 mr-1" />
								Copy
							</>
						)}
					</Button>
				</CardHeader>
				<CardContent className="flex-1 overflow-hidden p-0 relative">
					<div className="absolute inset-0 overflow-auto w-full max-w-full">
						<SyntaxHighlighter
							language="tsx"
							style={materialOceanic}
							customStyle={customStyle}
							showLineNumbers={true}>
							{component.code}
						</SyntaxHighlighter>
					</div>
				</CardContent>
			</Card>
		);
	}

	// Multiple components - use tabs
	return (
		<Card className="h-full flex flex-col shadow-soft overflow-hidden">
			<Tabs
				value={activeTab}
				onValueChange={setActiveTab}
				className="flex-1 flex flex-col min-h-0">
				<CardHeader className="pb-0 border-b shrink-0">
					<div className="flex items-center justify-between gap-4">
						<TabsList className="h-auto flex-wrap bg-muted/50 gap-2">
							{components.map(comp => (
								<TabsTrigger
									key={comp.filename}
									value={comp.filename}
									className="text-xs font-mono font-medium">
									{comp.filename}
								</TabsTrigger>
							))}
						</TabsList>
						<Button
							variant="outline"
							size="sm"
							className="shadow-soft shrink-0"
							onClick={() => {
								const current = components.find(
									c => c.filename === activeTab,
								);
								if (current)
									copyToClipboard(current.code, current.filename);
							}}>
							{copiedFile === activeTab ? (
								<>
									<Check className="h-4 w-4 mr-1 text-green-500" />
									Copied
								</>
							) : (
								<>
									<Copy className="h-4 w-4 mr-1" />
									Copy
								</>
							)}
						</Button>
					</div>
				</CardHeader>
				<CardContent className="flex-1 overflow-hidden p-0 relative">
					{components.map(comp => (
						<TabsContent
							key={comp.filename}
							value={comp.filename}
							className="mt-0 h-full w-full absolute inset-0">
							<div className="flex flex-col h-full">
								{comp.description && (
									<div className="p-3 border-b bg-muted/20 shrink-0">
										<p className="text-xs text-muted-foreground">
											{comp.description}
										</p>
									</div>
								)}
								<div className="flex-1 overflow-auto relative w-full max-w-full">
									<SyntaxHighlighter
										language="tsx"
										style={materialOceanic}
										customStyle={{
											...customStyle,
											minHeight: "100%",
											height: "auto", // Override height for scrolling container inside tabs
										}}
										showLineNumbers={true}>
										{comp.code}
									</SyntaxHighlighter>
								</div>
							</div>
						</TabsContent>
					))}
				</CardContent>
			</Tabs>
		</Card>
	);
}
