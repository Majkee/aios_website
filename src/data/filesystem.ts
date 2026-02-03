import { FileSystemNode } from '../types/filesystem';

export const simulatedFileSystem: FileSystemNode = {
  name: '~',
  type: 'directory',
  children: [
    {
      name: 'Downloads',
      type: 'directory',
      children: [
        { name: 'project-assets.zip', type: 'file', size: 47420416, modified: '2 hours ago' },
        { name: 'invoice-2024-march.pdf', type: 'file', size: 1258291, modified: '5 hours ago' },
        { name: 'screenshot-2024-03-15.png', type: 'file', size: 876544, modified: 'Yesterday' },
        { name: 'meeting-notes.docx', type: 'file', size: 239616, modified: 'Yesterday' },
        { name: 'setup-installer.exe', type: 'file', size: 134742016, modified: '2 days ago' },
        { name: 'presentation-final-v3.pptx', type: 'file', size: 13421773, modified: '3 days ago' },
        { name: 'data-export-20240312.csv', type: 'file', size: 9332122, modified: '4 days ago' },
      ],
    },
    {
      name: 'Documents',
      type: 'directory',
      children: [
        { name: 'Projects', type: 'directory', children: [] },
        { name: 'Work', type: 'directory', children: [] },
        { name: 'Personal', type: 'directory', children: [] },
      ],
    },
    {
      name: 'Desktop',
      type: 'directory',
      children: [
        { name: 'notes.txt', type: 'file', size: 1024 },
        { name: 'screenshot.png', type: 'file', size: 524288 },
      ],
    },
    {
      name: 'Pictures',
      type: 'directory',
      children: [
        { name: 'Screenshots', type: 'directory', children: [] },
        { name: 'Photos', type: 'directory', children: [] },
      ],
    },
    {
      name: 'Movies',
      type: 'directory',
      children: [
        { name: 'vacation-2023.mp4', type: 'file', size: 8804682956 },
      ],
    },
  ],
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

export const getFileIcon = (filename: string): string => {
  const ext = filename.split('.').pop()?.toLowerCase();
  const iconMap: Record<string, string> = {
    pdf: '📄',
    doc: '📝',
    docx: '📝',
    xls: '📊',
    xlsx: '📊',
    ppt: '📽️',
    pptx: '📽️',
    zip: '📦',
    rar: '📦',
    '7z': '📦',
    png: '🖼️',
    jpg: '🖼️',
    jpeg: '🖼️',
    gif: '🖼️',
    mp4: '🎬',
    mov: '🎬',
    mp3: '🎵',
    wav: '🎵',
    exe: '⚙️',
    dmg: '💿',
    csv: '📊',
    txt: '📄',
    md: '📝',
    js: '📜',
    ts: '📜',
    py: '🐍',
  };
  return iconMap[ext || ''] || '📄';
};
