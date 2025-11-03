#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import fs from "fs/promises";
import path from "path";

const server = new Server(
  {
    name: "file-search-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Handle list_tools request
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "search_in_file",
        description: "Search for a specified keyword within a file and return matching lines with line numbers",
        inputSchema: {
          type: "object",
          properties: {
            filePath: {
              type: "string",
              description: "Path to the file to search in",
            },
            keyword: {
              type: "string",
              description: "Keyword to search for in the file",
            },
            caseSensitive: {
              type: "boolean",
              description: "Whether the search should be case-sensitive (default: false)",
              default: false,
            },
          },
          required: ["filePath", "keyword"],
        },
      },
    ],
  };
});

// Handle call_tool request
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name !== "search_in_file") {
    throw new Error(`Unknown tool: ${request.params.name}`);
  }

  const { filePath, keyword, caseSensitive = false } = request.params.arguments;

  if (!filePath || typeof filePath !== "string") {
    throw new Error("filePath is required and must be a string");
  }

  if (!keyword || typeof keyword !== "string") {
    throw new Error("keyword is required and must be a string");
  }

  try {
    // Read the file
    const content = await fs.readFile(filePath, "utf-8");
    const lines = content.split("\n");

    // Search for keyword
    const searchKeyword = caseSensitive ? keyword : keyword.toLowerCase();
    const matches = [];

    lines.forEach((line, index) => {
      const searchLine = caseSensitive ? line : line.toLowerCase();
      if (searchLine.includes(searchKeyword)) {
        matches.push({
          lineNumber: index + 1,
          content: line,
        });
      }
    });

    // Format results
    let resultText = `Search Results for "${keyword}" in ${filePath}:\n\n`;
    
    if (matches.length === 0) {
      resultText += "No matches found.";
    } else {
      resultText += `Found ${matches.length} match(es):\n\n`;
      matches.forEach((match) => {
        resultText += `Line ${match.lineNumber}: ${match.content}\n`;
      });
    }

    return {
      content: [
        {
          type: "text",
          text: resultText,
        },
      ],
    };
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error(`File not found: ${filePath}`);
    }
    throw new Error(`Error reading file: ${error.message}`);
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("File Search MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
