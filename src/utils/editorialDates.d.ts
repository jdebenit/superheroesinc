export interface EditorialDatesInput {
  pubDate?: Date | string | null;
  datePlayed?: Date | string | null;
  updatedDate?: Date | string | null;
  gitLastModified?: Date | string | null;
}

export interface ResolvedEditorialDates {
  publishedDate: Date | undefined;
  modifiedDate: Date | undefined;
  publishedTime: string | undefined;
  modifiedTime: string | undefined;
}

export function parseValidDate(value: Date | string | number | null | undefined): Date | undefined;
export function maxDate(...candidates: Array<Date | string | number | null | undefined>): Date | undefined;
export function getGitFileDatesMap(cwd?: string): Map<string, { lastModified: Date; firstCommitted: Date }>;
export function clearGitDatesCache(): void;
export function resolveEditorialDates(input: EditorialDatesInput): ResolvedEditorialDates;
export function resolveContentFileDates(
  relativePosixPath: string,
  frontmatterDates?: Omit<EditorialDatesInput, 'gitLastModified'>,
  cwd?: string,
): ResolvedEditorialDates;
export function parseSimpleFrontmatter(content: string): Record<string, string>;
export function buildSitemapLastmodMap(cwd?: string): Map<string, string>;
export function getSitemapLastmodForUrl(urlString: string, lastmodMap: Map<string, string>): string | undefined;
