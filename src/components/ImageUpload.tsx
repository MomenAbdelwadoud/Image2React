import {Button} from "@/components/ui/button";
import {Card} from "@/components/ui/card";
import type {ImageFile} from "@/types";
import {Image as ImageIcon, Upload, X} from "lucide-react";
import {useEffect, useRef} from "react";

interface ImageUploadProps {
	images: ImageFile[];
	onImagesChange: (images: ImageFile[]) => void;
}

export function ImageUpload({images, onImagesChange}: ImageUploadProps) {
	const inputRef = useRef<HTMLInputElement>(null);

	const handleFileSelect = async (files: FileList | null) => {
		if (!files) return;

		const newImages: ImageFile[] = [];
		const remainingSlots = 3 - images.length;

		for (let i = 0; i < Math.min(files.length, remainingSlots); i++) {
			const file = files[i];
			if (file.type.startsWith("image/")) {
				const base64 = await fileToBase64(file);
				newImages.push({
					base64: base64.split(",")[1],
					mimeType: file.type,
					name: file.name,
				});
			}
		}

		onImagesChange([...images, ...newImages]);
	};

	const fileToBase64 = (file: File): Promise<string> => {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = () => resolve(reader.result as string);
			reader.onerror = reject;
			reader.readAsDataURL(file);
		});
	};

	const removeImage = (index: number) => {
		onImagesChange(images.filter((_, i) => i !== index));
	};

	const handleDrop = (e: React.DragEvent) => {
		e.preventDefault();
		handleFileSelect(e.dataTransfer.files);
	};

	const handleDragOver = (e: React.DragEvent) => {
		e.preventDefault();
	};

	useEffect(() => {
		const handlePaste = (e: ClipboardEvent) => {
			if (e.clipboardData?.files?.length) {
				const files = e.clipboardData.files;
				// Check if any file is an image
				let hasImage = false;
				for (let i = 0; i < files.length; i++) {
					if (files[i].type.startsWith("image/")) {
						hasImage = true;
						break;
					}
				}

				if (hasImage) {
					e.preventDefault();
					handleFileSelect(files);
				}
			}
		};

		window.addEventListener("paste", handlePaste);
		return () => window.removeEventListener("paste", handlePaste);
	}, [images, onImagesChange]);

	return (
		<div className="space-y-4">
			<input
				ref={inputRef}
				type="file"
				accept="image/*"
				multiple
				className="hidden"
				onChange={e => handleFileSelect(e.target.files)}
			/>

			{images.length < 3 && (
				<Card
					className="border-2 border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer bg-muted/30 shadow-soft"
					onClick={() => inputRef.current?.click()}
					onDrop={handleDrop}
					onDragOver={handleDragOver}>
					<div className="flex flex-col items-center justify-center p-8 text-center">
						<div className="p-3 rounded-full bg-primary/10 mb-4">
							<Upload className="h-6 w-6 text-primary" />
						</div>
						<p className="text-sm font-medium text-foreground">
							Drag & drop, paste or click to upload images
						</p>
						<p className="text-xs text-muted-foreground mt-1">
							Upload up to {3 - images.length} more image
							{3 - images.length !== 1 ? "s" : ""}
						</p>
					</div>
				</Card>
			)}

			{images.length > 0 && (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
					{images.map((image, index) => (
						<Card
							key={index}
							className="relative group overflow-hidden shadow-soft">
							<img
								src={`data:${image.mimeType};base64,${image.base64}`}
								alt={image.name}
								className="w-full h-32 object-cover"
							/>
							<div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
								<Button
									variant="destructive"
									size="icon"
									className="h-8 w-8"
									onClick={() => removeImage(index)}>
									<X className="h-4 w-4" />
								</Button>
							</div>
							<div className="absolute bottom-0 left-0 right-0 bg-black/60 px-2 py-1">
								<p className="text-xs text-white truncate flex items-center gap-1 font-medium">
									<ImageIcon className="h-3 w-3" />
									{image.name}
								</p>
							</div>
						</Card>
					))}
				</div>
			)}
		</div>
	);
}
