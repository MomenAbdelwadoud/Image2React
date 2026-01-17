import {Button} from "@/components/ui/button";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import type {ComponentResult} from "@/types";
import {Check, Copy, FileCode} from "lucide-react";
import Prism from "prismjs";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-typescript";
import {useEffect, useState} from "react";

interface CodeViewerProps {
	components: ComponentResult[];
}

export function CodeViewer({components}: CodeViewerProps) {
	const [activeTab, setActiveTab] = useState(components[0]?.filename || "");
	const [copiedFile, setCopiedFile] = useState<string | null>(null);

	useEffect(() => {
		if (components.length > 0 && !components.find(c => c.filename === activeTab)) {
			setActiveTab(components[0].filename);
		}
	}, [components, activeTab]);

	useEffect(() => {
		Prism.highlightAll();
	}, [components, activeTab]);

	const copyToClipboard = async (code: string, filename: string) => {
		await navigator.clipboard.writeText(code);
		setCopiedFile(filename);
		setTimeout(() => setCopiedFile(null), 2000);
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
			<Card className="h-full flex flex-col shadow-soft">
				<CardHeader className="flex-row items-center justify-between space-y-0 pb-3 border-b">
					<div>
						<CardTitle className="text-base font-mono font-semibold text-foreground">
							{component.filename}
						</CardTitle>
						<p className="text-xs text-muted-foreground mt-1">
							{component.description}
						</p>
					</div>
					<Button
						variant="outline"
						size="sm"
						className="shadow-soft"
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
				<CardContent className="flex-1 overflow-auto pt-4">
					<pre className="text-sm rounded-lg bg-muted/50 p-4 overflow-x-auto border">
						<code className={`language-tsx`}>{component.code}</code>
					</pre>
				</CardContent>
			</Card>
		);
	}

	// Multiple components - use tabs
	return (
		<Card className="h-full flex flex-col shadow-soft">
			<Tabs
				value={activeTab}
				onValueChange={setActiveTab}
				className="flex-1 flex flex-col">
				<CardHeader className="pb-0 border-b">
					<div className="flex items-center justify-between gap-4">
						<TabsList className="h-auto flex-wrap bg-muted/50">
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
				<CardContent className="flex-1 overflow-auto pt-4">
					{components.map(comp => (
						<TabsContent
							key={comp.filename}
							value={comp.filename}
							className="mt-0 h-full">
							<p className="text-xs text-muted-foreground mb-3">
								{comp.description}
							</p>
							<pre className="text-sm rounded-lg bg-muted/50 p-4 overflow-x-auto border">
								<code className={`language-tsx`}>{comp.code}</code>
							</pre>
						</TabsContent>
					))}
				</CardContent>
			</Tabs>
		</Card>
	);
}
