# Tauri + React

This template should help get you started developing with Tauri and React in Vite.

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)


# Wispr Clone – Voice to Text Desktop App

## Overview
This project is a functional clone of Wispr Flow built using Tauri and React.
It captures microphone audio and converts speech into text using Deepgram.

## Tech Stack
- Tauri
- React
- Deepgram Speech-to-Text API

## Features
- Microphone access
- Start / Stop recording
- Speech-to-text transcription
- Desktop application

## How to Run
1. Create a `.env` file and add:
   VITE_DEEPGRAM_KEY=your_deepgram_api_key
2. Install dependencies:
   npm install
3. Run the app:
   npm run tauri dev

## Notes
Audio is recorded and then sent to Deepgram for transcription.
The focus is on core functionality rather than UI polish.
