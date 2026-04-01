# System Prompt Library

A lightweight, browser-based application to manage a library of system prompts for LLMs.

## Features

- **CRUD operations** -- Create, read, update, and delete system prompts
- **Search** -- Full-text search across titles, content, tags, and categories (multi-keyword)
- **Categories & Tags** -- Organize prompts with categories and comma-separated tags
- **Copy to clipboard** -- One-click copy of any prompt for use in LLM conversations
- **Filter by category** -- Dropdown filter to narrow prompts by category
- **Export / Import** -- Export all prompts as JSON, import from a JSON file
- **Keyboard shortcuts** -- `Ctrl+K` / `Cmd+K` to focus search, `Escape` to close modals
- **Persistent storage** -- All data saved in browser localStorage
- **Pre-loaded prompts** -- Ships with 10 useful system prompts out of the box
- **Dark theme** -- Modern dark UI, fully responsive

## Usage

Open `index.html` in any modern browser. No build step, no server, no dependencies.

```bash
# Option 1: just open the file
open index.html

# Option 2: serve locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Pre-loaded Prompts

| Prompt | Category |
|--------|----------|
| Code Reviewer | Development |
| Technical Writer | Writing |
| Data Analyst | Analysis |
| Python Expert | Development |
| Creative Brainstormer | Creative |
| DevOps Engineer | Development |
| Email Composer | Writing |
| SQL Query Builder | Development |
| Summarizer | Analysis |
| Translator | Language |

## Data Format

Prompts are stored as JSON arrays. Each prompt has:

```json
{
  "id": "uuid",
  "name": "Prompt Title",
  "category": "Development",
  "tags": ["tag1", "tag2"],
  "content": "You are a...",
  "createdAt": 1700000000000,
  "updatedAt": 1700000000000
}
```

Export and import use this same format, making it easy to share prompt collections.

## Tech Stack

- Vanilla HTML, CSS, JavaScript
- No frameworks, no build tools, no dependencies
- localStorage for persistence
- Works offline
