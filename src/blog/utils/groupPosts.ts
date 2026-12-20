import type { BlogPost } from '../types';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

interface YearGroup<T> {
  year: string;
  months: { month: string; posts: T[] }[];
}

/** Expects posts sorted by date; the groups keep that order. */
export function groupPostsByMonth<T extends Pick<BlogPost, 'date'>>(posts: T[]): YearGroup<T>[] {
  const years: YearGroup<T>[] = [];

  for (const post of posts) {
    const [year, monthNumber] = post.date.split('-');
    const month = MONTHS[Number(monthNumber) - 1];

    let yearGroup = years[years.length - 1];
    if (yearGroup?.year !== year) years.push(yearGroup = { year, months: [] });

    const { months } = yearGroup;
    let monthGroup = months[months.length - 1];
    if (monthGroup?.month !== month) months.push(monthGroup = { month, posts: [] });

    monthGroup.posts.push(post);
  }

  return years;
}
