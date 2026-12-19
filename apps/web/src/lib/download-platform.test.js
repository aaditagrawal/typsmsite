import { describe, expect, test } from 'bun:test';
import { detectPlatform, PLATFORMS } from './download-platform';
describe('desktop downloads', () => {
  test('accepts the current Windows packaging name and the older name', () => {
    expect(PLATFORMS['windows-x64'].match('typsmthng-windows-x64-0.1.8.zip')).toBe(true);
    expect(PLATFORMS['windows-x64'].match('typsmthng-win-x64-0.1.7.zip')).toBe(true);
    expect(PLATFORMS['windows-x64'].match('typsmthng-macos-arm64.dmg')).toBe(false);
  });
  test('requires selection when Mac CPU information is unavailable', () => {
    expect(detectPlatform({ userAgent: 'Macintosh', platform: 'MacIntel' })).toBe(null);
    expect(detectPlatform({ userAgent: 'Macintosh', platform: 'MacIntel', userAgentData: { architecture: 'arm' } })).toBe('macos-arm64');
    expect(detectPlatform({ userAgent: 'Macintosh', platform: 'MacIntel', userAgentData: { architecture: 'x86' } })).toBe('macos-x64');
  });
  test.each([
    'Mozilla/5.0 (Linux; Android 14; Pixel 8)',
    'Linux x86_64; Android 12',
    'Windows Phone 10.0; Android 6.0',
    'Darwin/23.0 x86_64',
    'X11; Linux aarch64',
    'X11; Linux armv7l',
    'X11; Linux i686',
    'Windows NT 6.1; Win32; x86',
    'Windows NT 10.0; ARM64',
    'Windows NT 10.0',
    'Linux',
  ])('leaves %s to the picker', (userAgent) => {
    expect(detectPlatform({ userAgent, platform: '' })).toBeNull();
  });
  test.each([
    'iPhone; CPU iPhone OS 17 like Mac OS X',
    'X11; Linux x86_64',
    'Windows NT 10.0; Win64; x64',
  ])('respects an ARM hint on %s', (userAgent) => {
    expect(detectPlatform({ userAgent, platform: '', userAgentData: { architecture: 'arm' } })).toBeNull();
  });
  test('keeps recognized desktop targets', () => {
    expect(detectPlatform(null)).toBeNull();
    expect(detectPlatform({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64)', platform: 'Linux x86_64' })).toBe('linux-x64');
    expect(detectPlatform({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', platform: 'Win32' })).toBe('windows-x64');
    expect(detectPlatform({ userAgent: 'Windows NT 10.0; WOW64', platform: 'Win32' })).toBe('windows-x64');
  });
});
