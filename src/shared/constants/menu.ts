interface MenuItem {
  label: string;
  link?: string;
  dropdown?: { label: string; link: string }[];
  active?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    label: 'Demos',
    dropdown: [
      { label: 'Demo 1', link: '#' },
      { label: 'Demo 2', link: '#' },
      { label: 'Demo 3', link: '#' },
    ],
  },
  {
    label: 'Post',
    dropdown: [
      { label: 'All Posts', link: '#' },
      { label: 'Featured', link: '#' },
      { label: 'Recent', link: '#' },
    ],
  },
  {
    label: 'Features',
    dropdown: [
      { label: 'Feature 1', link: '#' },
      { label: 'Feature 2', link: '#' },
    ],
  },
  {
    label: 'Categories',
    dropdown: [
      { label: 'Lifestyle', link: '#' },
      { label: 'Travel', link: '#' },
      { label: 'Health', link: '#' },
      { label: 'Design', link: '#' },
      { label: 'Music', link: '#' },
    ],
  },
  { label: 'Shop', link: '#' },
  { label: 'Buy Now', link: '#' },
];
