export type PageId =
  | 'home'
  | 'about'
  | 'install'
  | 'usage'
  | 'changelog'
  | 'readme'
  | 'report-bug'
  | 'contribute';

export interface MenuItem {
  id: PageId;
  label: string;
  icon: string;
  shortcut?: string;
}

export interface PageContent {
  title: string;
  content: string;
}
