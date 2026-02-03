import { CommandResult } from '../types/command';
import { commands, defaultResponse, getCommandByInput } from '../data/commands';

export function processCommand(input: string): CommandResult {
  const trimmedInput = input.trim().toLowerCase();

  // Check for clear command - special handling
  if (['clear', 'cls', 'reset'].includes(trimmedInput)) {
    return {
      output: '__CLEAR__',
      isError: false,
      isTyped: false,
    };
  }

  // Find matching command
  const matchedCommand = getCommandByInput(trimmedInput);

  if (matchedCommand) {
    const response =
      typeof matchedCommand.response === 'function'
        ? matchedCommand.response()
        : matchedCommand.response;

    return {
      output: response,
      isError: false,
      isTyped: matchedCommand.isTyped ?? true,
    };
  }

  // No match found - return default response
  return {
    output: defaultResponse,
    isError: false,
    isTyped: true,
  };
}

export function getAutocompleteOptions(input: string): string[] {
  if (!input.trim()) return [];

  const normalizedInput = input.toLowerCase().trim();
  const suggestions: string[] = [];

  for (const cmd of commands) {
    for (const pattern of cmd.patterns) {
      if (pattern.toLowerCase().startsWith(normalizedInput)) {
        suggestions.push(pattern);
      }
    }
  }

  return [...new Set(suggestions)].slice(0, 5);
}

export function formatCommandOutput(output: string): string {
  return output.trim();
}
