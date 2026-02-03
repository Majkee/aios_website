export interface ExampleCommand {
  command: string;
  description: string;
  category: string;
}

export const exampleCommands: ExampleCommand[] = [
  {
    command: 'show my recent downloads',
    description: 'List files in Downloads folder',
    category: 'Files',
  },
  {
    command: 'find large files',
    description: 'Analyze disk usage',
    category: 'Files',
  },
  {
    command: "what's using my disk",
    description: 'Disk space breakdown',
    category: 'Files',
  },
  {
    command: 'show running processes',
    description: 'View active processes',
    category: 'System',
  },
  {
    command: 'check system performance',
    description: 'System health overview',
    category: 'System',
  },
  {
    command: 'skills',
    description: 'View AI capabilities',
    category: 'Help',
  },
  {
    command: 'tools',
    description: 'List available tools',
    category: 'Help',
  },
  {
    command: 'recipes',
    description: 'Automation workflows',
    category: 'Help',
  },
  {
    command: 'help',
    description: 'Show all commands',
    category: 'Help',
  },
];

export const quickCommands = [
  'help',
  'skills',
  'tools',
  'recipes',
  'show my recent downloads',
  'find large files',
];
