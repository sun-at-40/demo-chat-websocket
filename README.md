# Demo Chat WebSocket

A simple real-time chat application built with Node.js, Express, and WebSockets. It lets multiple clients connect to the same server and exchange messages instantly in the browser.

## Features

- Real-time messaging over WebSockets
- Simple chat UI powered by HTML and Tailwind CSS
- Broadcasts messages to all connected clients
- Supports entering a display name before sending messages

## Tech Stack

- Node.js
- Express
- WebSocket (ws)
- Tailwind CSS via CDN

## Project Structure

- `server.js` - Starts the Express server and WebSocket server
- `public/index.html` - Client-side chat interface
- `package.json` - Project dependencies and scripts

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

## Run the Application

Start the server:

```bash
node server.js
```

Then open your browser and visit:

```text
http://localhost:3000
```

## Usage

- Enter your name in the name field
- Type a message in the input box
- Click Send to broadcast the message to all connected users

## Notes

This project is intended as a beginner-friendly WebSocket demo and is not meant for production use without additional security and reliability improvements.
