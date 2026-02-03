export interface FileSystemNode {
  name: string;
  type: 'file' | 'directory';
  size?: number;
  modified?: string;
  children?: FileSystemNode[];
  permissions?: string;
}

export interface FileSystemState {
  currentPath: string;
  root: FileSystemNode;
}

export interface DiskUsage {
  path: string;
  size: string;
  percentage: number;
}

export interface ProcessInfo {
  pid: number;
  name: string;
  cpu: string;
  memory: string;
  status: 'running' | 'sleeping' | 'stopped';
}
