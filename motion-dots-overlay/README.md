# motion-dots-overlay

A minimal Electron desktop app scaffold for Windows.

## What this app does

This project launches a desktop window with a basic renderer UI and preload bridge. It is set up for local development and Windows installer packaging.

## Requirements

- Windows 10 or Windows 11
- Node.js 18+ (LTS recommended)
- npm (included with Node.js)
- Git

## Get the project

1. Clone the repository:

```bash
git clone https://github.com/majka-domalewska/motion-sickness.git
```

2. Go to the app folder:

```bash
cd motion-sickness/motion-dots-overlay
```

3. Install dependencies:

```bash
npm install
```

## Run the app in development mode

```bash
npm run dev
```

This starts Electron and opens the app window.

## Build unpacked app output

```bash
npm run build
```

This creates an unpacked Windows build in:

- dist/win-unpacked

You can run the executable directly from that folder.

## Create a Windows installer (.exe)

```bash
npm run package
```

Installer output:

- dist/motion-dots-overlay-Setup-1.0.0.exe

## Install and use

1. Run the installer generated in dist.
2. Follow the setup wizard.
3. Launch motion-dots-overlay from the Start menu or desktop shortcut.
4. You should see the app window with a status message confirming the renderer is loaded.

## Common notes

- This project currently uses the default Electron icon.
- The installer is unsigned, so Windows SmartScreen may show a warning on some systems.
- If you change code, rerun npm run package to produce an updated installer.

## Scripts reference

- npm run dev: Start Electron locally
- npm run build: Create unpacked build output
- npm run package: Build NSIS Windows installer
