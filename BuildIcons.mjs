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

const AssetsDir = "assets";
const ResDir = "android/app/src/main/res";
const WebDir = "www";

fs.mkdirSync(AssetsDir, { recursive: true });

function CreateGradientSvg(Width, Height) {
	return Buffer.from(
		`<svg width="${Width}" height="${Height}" viewBox="0 0 ${Width} ${Height}" xmlns="http://www.w3.org/2000/svg">` +
		`<defs>` +
		`<linearGradient id="BgGradient" x1="0%" y1="0%" x2="100%" y2="100%">` +
		`<stop offset="0%" stop-color="#FFFFFF" />` +
		`<stop offset="100%" stop-color="#F0FDFA" />` +
		`</linearGradient>` +
		`</defs>` +
		`<rect width="${Width}" height="${Height}" fill="url(#BgGradient)" />` +
		`</svg>`
	);
}

async function BuildGradientBackground(Width, Height) {
	return sharp(CreateGradientSvg(Width, Height))
		.png()
		.toBuffer();
}

const Gradient1024 = await BuildGradientBackground(1024, 1024);

const SourceForeground = await sharp(SourcePath)
	.resize(860, 860, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
	.png()
	.toBuffer();

const MasterIcon = await sharp(Gradient1024)
	.composite([{ input: SourceForeground, gravity: "center" }])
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

	const LauncherBg = await BuildGradientBackground(Item.Size, Item.Size);
	const LauncherIcon = await sharp(MasterIcon)
		.resize(Item.Size, Item.Size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.png()
		.toBuffer();

	await sharp(LauncherBg)
		.composite([{ input: LauncherIcon, gravity: "center" }])
		.png()
		.toFile(path.join(TargetDir, "ic_launcher.png"));

	const InnerSize = Math.round(Item.Size * 0.85);
	const RoundIcon = await sharp(MasterIcon)
		.resize(InnerSize, InnerSize, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.png()
		.toBuffer();

	const CircleMask = Buffer.from(
		`<svg width="${Item.Size}" height="${Item.Size}" viewBox="0 0 ${Item.Size} ${Item.Size}" xmlns="http://www.w3.org/2000/svg">` +
		`<circle cx="${Item.Size / 2}" cy="${Item.Size / 2}" r="${Item.Size / 2}" fill="#fff"/>` +
		`</svg>`
	);

	await sharp(LauncherBg)
		.composite([{ input: RoundIcon, gravity: "center" }])
		.composite([{ input: CircleMask, blend: "dest-in" }])
		.png()
		.toFile(path.join(TargetDir, "ic_launcher_round.png"));

	const FgSize = Math.round(Item.Foreground * 0.66);
	const FgIcon = await sharp(MasterIcon)
		.resize(FgSize, FgSize, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.png()
		.toBuffer();

	await sharp({
		create: {
			width: Item.Foreground,
			height: Item.Foreground,
			channels: 4,
			background: { r: 0, g: 0, b: 0, alpha: 0 }
		}
	})
		.composite([{ input: FgIcon, gravity: "center" }])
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

	const SplashBg = await BuildGradientBackground(Splash.Width, Splash.Height);

	await sharp(SplashBg)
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
		const WebBg = await BuildGradientBackground(Item.Size, Item.Size);
		const WebIcon = await sharp(MasterIcon)
			.resize(Item.Size, Item.Size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
			.png()
			.toBuffer();

		await sharp(WebBg)
			.composite([{ input: WebIcon, gravity: "center" }])
			.png()
			.toFile(path.join(WebDir, Item.Name));
	}
}

console.log("All icons and gradient splash assets generated successfully.");