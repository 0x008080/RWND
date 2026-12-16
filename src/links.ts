export const REPO_URL = 'https://github.com/0x008080/RWND'
export const PORTFOLIO_URL = 'https://0x008080.github.io/BeyondBytecode/'

// A link that opens a new GitHub issue with the title and body filled in.
export function newIssueUrl(title: string, body: string): string {
  return `${REPO_URL}/issues/new?${new URLSearchParams({ title, body })}`
}

// The live site, for shared results.
export const SITE_URL = 'https://0x008080.github.io/RWND/'
