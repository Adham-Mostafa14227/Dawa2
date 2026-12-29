import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const InputCandidates = [
	"android/App-Ico.png"
];

const SourcePath = InputCandidates.find((File) => fs.existsSync(File));
if (!SourcePath) {
	console.error("Put your source image in assets/SourceIcon.png or assets/icon.png");
	process.exit(1);
}

const BackgroundColor = { r: 24, g: 35, b: 59, alpha: 1 };

const AssetsDir = "assets";
const ResDir = "android/app/src/main/res";
const WebDir = "www";

fs.mkdirSync(AssetsDir, { recursive: true });

const MasterIcon = await sharp(SourcePath)
	.resize(1024, 1024, { fit: "contain", background: BackgroundColor })
	.png()
	.toBuffer();

await sharp(MasterIcon).toFile(path.join(AssetsDir, "IconOnly.png"));

const AndroidDensities = [
	{ Folder: "mipmap-mdpi", Size: 48, Foreground: 108 },
	{ Folder: "mipmap-hdpi", Size: 72, Foreground: 162 },
	{ Folder: "mipmap-xhdpi", Size: 96, Foreground: 216 },
	{ Folder: "mipmap-xxhdpi", Size: 144, Foreground: 324 },
	{ Folder: "mipmap-xxxhdpi", Size: 192, Foreground: 432 }
];

for (const Item of AndroidDensities) {
	const TargetDir = path.join(ResDir, Item.Folder);
	fs.mkdirSync(TargetDir, { recursive: true });

	await sharp(MasterIcon)
		.resize(Item.Size, Item.Size, { fit: "cover" })
		.png()
		.toFile(path.join(TargetDir, "ic_launcher.png"));

	const CircleMask = Buffer.from(
		`<svg width="${Item.Size}" height="${Item.Size}" viewBox="0 0 ${Item.Size} ${Item.Size}" xmlns="http://www.w3.org/2000/svg">` +
		`<circle cx="${Item.Size / 2}" cy="${Item.Size / 2}" r="${Item.Size / 2}" fill="#fff"/>` +
		`</svg>`
	);

	const RoundBuffer = await sharp(MasterIcon)
		.resize(Item.Size, Item.Size, { fit: "cover" })
		.png()
		.toBuffer();

	await sharp(RoundBuffer)
		.composite([{ input: CircleMask, blend: "dest-in" }])
		.png()
		.toFile(path.join(TargetDir, "ic_launcher_round.png"));

	await sharp(MasterIcon)
		.resize(Item.Foreground, Item.Foreground, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.png()
		.toFile(path.join(TargetDir, "ic_launcher_foreground.png"));
}

const SplashSizes = [
	{ Folder: "drawable", Width: 480, Height: 800 },
	{ Folder: "drawable-port-mdpi", Width: 320, Height: 480 },
	{ Folder: "drawable-port-hdpi", Width: 480, Height: 800 },
	{ Folder: "drawable-port-xhdpi", Width: 720, Height: 1280 },
	{ Folder: "drawable-port-xxhdpi", Width: 1080, Height: 1920 },
	{ Folder: "drawable-port-xxxhdpi", Width: 1440, Height: 2560 }
];

const SplashIcon = await sharp(MasterIcon)
	.resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
	.png()
	.toBuffer();

for (const Splash of SplashSizes) {
	const TargetDir = path.join(ResDir, Splash.Folder);
	fs.mkdirSync(TargetDir, { recursive: true });

	await sharp({
		create: {
			width: Splash.Width,
			height: Splash.Height,
			channels: 4,
			background: BackgroundColor
		}
	})
		.composite([{ input: SplashIcon, gravity: "center" }])
		.png()
		.toFile(path.join(TargetDir, "splash.png"));
}

if (fs.existsSync(WebDir)) {
	const WebTargets = [
		{ Name: "favicon-32x32.png", Size: 32 },
		{ Name: "apple-touch-icon.png", Size: 180 },
		{ Name: "icon-192.png", Size: 192 },
		{ Name: "icon-512.png", Size: 512 }
	];

	for (const Item of WebTargets) {
		await sharp(MasterIcon)
			.resize(Item.Size, Item.Size, { fit: "cover" })
			.png()
			.toFile(path.join(WebDir, Item.Name));
	}
}

console.log("All icons and splash assets generated successfully.");