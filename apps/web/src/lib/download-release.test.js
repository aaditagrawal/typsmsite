import { expect, test } from 'bun:test';
import { getDownload, selectRelease } from './download-release';

const asset = name => ({ name, browser_download_url: `https://example.org/${name}` });
const installer = asset('typsmthng-windows-x64.exe');
const stable = { tag_name: 'v0.1.11', prerelease: false, draft: false, assets: [installer] };
const preview = { ...stable, tag_name: 'v0.1.12-fedora.1', prerelease: true, assets: [] };

test('skips previews and drafts without losing the first published release', () => {
  const draft = { ...stable, draft: true };
  const older = { ...stable, tag_name: 'v0.1.10' };
  expect(selectRelease([preview, draft, stable, older])).toBe(stable);
  expect(selectRelease([preview, draft])).toBeNull();
  expect(selectRelease([])).toBeNull();
});

test.each([
  ['windows-x64', 'typsmthng-windows-x64.exe.sig', installer.name],
  ['windows-x64', 'typsmthng-win-x64-0.1.7.zip.sha256', 'typsmthng-win-x64-0.1.7.zip'],
  ['windows-x64', 'typsmthng-darwin-x64.zip', installer.name],
  ['linux-x64', 'typsmthng-0.1.11-linux-x64.AppImage.sha256', 'typsmthng-0.1.11-linux-x64.AppImage'],
])('selects the %s installer even when %s comes first', (platform, wrong, right) => {
  const release = { ...stable, assets: [asset(wrong), asset(right)] };
  expect(getDownload(release, platform).url).toBe(asset(right).browser_download_url);
});

test('only advertises a platform and version for a direct download', () => {
  expect(getDownload(stable, 'windows-x64')).toEqual({
    url: installer.browser_download_url, label: 'Download for Windows', version: stable.tag_name,
  });
  for (const fallback of [getDownload(null, 'windows-x64'), getDownload(stable, 'linux-x64'), getDownload(stable, null)]) {
    expect(fallback.url).toBeFalsy();
    expect(fallback.label).toBe('Download Desktop');
    expect(fallback.version).toBeFalsy();
  }
});
