# MCP File Search Server

A Model Context Protocol (MCP) server that provides a tool to search for keywords within files.

## Features

- **search_in_file**: Search for a specified keyword within a file
  - Returns matching lines with line numbers
  - Supports case-sensitive and case-insensitive search
  - Handles file not found errors gracefully

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd mcp-file-search
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Running the Server

```bash
npm start
```

### Testing with MCP Inspector

1. Install MCP Inspector globally (if not already installed):
```bash
npx @modelcontextprotocol/inspector node index.mjs
```

2. The inspector will open in your browser showing available tools

3. Test the `search_in_file` tool with sample input:
```json
{
  "filePath": "C:\\Users\\KIIT\\Desktop\\mcp-file-search\\sample.txt",
  "keyword": "keyword",
  "caseSensitive": false
}
```

## Tool Specification

### search_in_file

**Description**: Search for a specified keyword within a file and return matching lines with line numbers

**Input Schema**:
- `filePath` (string, required): Path to the file to search in
- `keyword` (string, required): Keyword to search for in the file
- `caseSensitive` (boolean, optional): Whether the search should be case-sensitive (default: false)

**Output**: Returns text containing:
- Number of matches found
- Line numbers and content of matching lines

## Example

Given a file `sample.txt` with content:
```
hello world
this is a test line
keyword appears here
another keyword line
end of file
```

Searching for "keyword" returns:
```
Search Results for "keyword" in sample.txt:

Found 2 match(es):

Line 3: keyword appears here
Line 4: another keyword line
```

## Development

### Project Structure

```
mcp-file-search/
├── index.mjs          # Main MCP server implementation
├── package.json       # Project configuration
├── sample.txt         # Sample file for testing
└── README.md          # This file
```

### Technologies Used

- Node.js
- @modelcontextprotocol/sdk
- ES Modules

## License

ISC
