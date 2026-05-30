# Setting up Playwright MCP Server

The Playwright Model Context Protocol (MCP) server enables LLMs to interact with web browsers in real-time. It provides tools for navigating websites, clicking elements, typing text, filling out forms, taking screenshots, and executing custom JavaScript.

---

## Prerequisites

Before starting, ensure you have **Node.js** and **npm** installed on your system.

---

## Setup Guide

### 1. Configuration for Claude Desktop

To add the Playwright MCP server to Claude Desktop on Windows:

1. Open your Claude Desktop configuration file. Press `Win + R`, type `%APPDATA%\Claude` and hit Enter, then open `claude_desktop_config.json` in a text editor.
2. Add the `playwright` server configuration inside the `mcpServers` object:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-playwright"
      ]
    }
  }
}
```

3. Save the file and restart Claude Desktop.

---

### 2. Configuration for IDE Extensions (Cursor, Cline, Roo-Cline, etc.)

If you are using Cursor or VS Code extensions that support MCP:

1. Locate your global `mcp_settings.json` file.
   - For Roo-Cline/Cline, this is usually at `%APPDATA%\Code\User\globalStorage\saoudrizwan.claude-dev\settings\mcp_settings.json`.
2. Insert the same configuration snippet:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-playwright"
      ]
    }
  }
}
```

---

## Troubleshooting & Browser Installation

> [!IMPORTANT]
> Playwright requires browser binaries (Chromium, Firefox, WebKit) to operate. 

The MCP server automatically tries to resolve browser dependencies, but if you encounter errors indicating that browsers are missing, run the following command in your terminal:

```bash
npx playwright install
```

This will download and install the required browser engines for your OS.

---

## Exposed Tools

Once connected, the Playwright MCP server exposes the following capabilities:

| Tool Name | Description |
| :--- | :--- |
| `browser_navigate` | Navigates to a specified URL. |
| `browser_click` | Clicks an element identified by a CSS selector. |
| `browser_fill_form` | Fills out input fields on a web page. |
| `browser_type` | Types text into a specific selector. |
| `browser_press_key` | Presses a specific key (e.g., Enter, Backspace). |
| `browser_hover` | Hovers the cursor over a selected element. |
| `browser_take_screenshot` | Captures a screenshot of the current page. |
| `browser_snapshot` | Returns a serialized representation of the DOM. |
| `browser_evaluate` | Executes a custom JavaScript snippet in the browser context. |
| `browser_close` | Closes the current browser instance. |

---

## Running the Automated Playwright Script

A standalone Playwright login automation script has been created in this folder at [login_flow.js](file:///d:/AI%20Blueprint/Playwright_MCP/login_flow.js).

### How to Run It:

1. **Install Playwright in this directory:**
   ```bash
   npm init -y
   npm install playwright
   ```
2. **Ensure browser binaries are installed:**
   ```bash
   npx playwright install chromium
   ```
3. **Execute the script:**
   ```bash
   node login_flow.js
   ```

The script will launch Chromium in non-headless mode, automate the login flow on TrustGrid NCC Staging, capture `login_success.png` upon a successful login, and close after 5 seconds.
