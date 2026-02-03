export interface Command {
  name: string;
  aliases?: string[];
  description: string;
  usage?: string;
  examples?: string[];
  handler: (args: string[]) => CommandResult;
}

export interface CommandResult {
  output: string;
  isError?: boolean;
  isTyped?: boolean;
  typingSpeed?: number;
}

export interface CommandMatch {
  command: Command;
  args: string[];
  confidence: number;
}

export type CommandCategory =
  | 'system'
  | 'files'
  | 'ai'
  | 'help'
  | 'misc';

export interface CommandDefinition {
  patterns: string[];
  category: CommandCategory;
  description: string;
  response: string | (() => string);
  isTyped?: boolean;
}
