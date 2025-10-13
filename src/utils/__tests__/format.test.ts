import { formatStretchTiming, formatCommaSeparatedList, getYouTubeVideoId } from '../format';
import '@testing-library/jest-dom';

describe('formatStretchTiming', () => {
  it('formats seconds correctly', () => {
    expect(formatStretchTiming('30')).toBe('30 seconds');
    expect(formatStretchTiming('1')).toBe('1 second');
  });

  it('formats minutes correctly', () => {
    expect(formatStretchTiming('60')).toBe('1 minute');
    expect(formatStretchTiming('90')).toBe('1 minute and 30 seconds');
    expect(formatStretchTiming('120')).toBe('2 minutes');
  });

  it('formats hours correctly', () => {
    expect(formatStretchTiming('3600')).toBe('1 hour');
    expect(formatStretchTiming('3660')).toBe('1 hour and 1 minute');
    expect(formatStretchTiming('3661')).toBe('1 hour, 1 minute, and 1 second');
  });
});

describe('formatCommaSeparatedList', () => {
  it('handles empty or undefined input', () => {
    expect(formatCommaSeparatedList('')).toBe('');
    expect(formatCommaSeparatedList(undefined)).toBe('');
  });

  it('formats single item correctly', () => {
    expect(formatCommaSeparatedList('yoga')).toBe('yoga');
  });

  it('formats two items with "and"', () => {
    expect(formatCommaSeparatedList('yoga, pilates')).toBe('yoga and pilates');
  });

  it('formats multiple items with commas and "and"', () => {
    expect(formatCommaSeparatedList('yoga,pilates,stretching')).toBe('yoga, pilates, and stretching');
  });

  it('handles extra whitespace', () => {
    expect(formatCommaSeparatedList('  yoga  ,  pilates  ')).toBe('yoga and pilates');
  });
});

describe('getYouTubeVideoId', () => {
  it('extracts video ID from standard YouTube URL', () => {
    expect(getYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('extracts video ID from shortened URL', () => {
    expect(getYouTubeVideoId('https://youtu.be/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('extracts video ID from embed URL', () => {
    expect(getYouTubeVideoId('https://www.youtube.com/embed/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('returns empty string for invalid URLs', () => {
    expect(getYouTubeVideoId('https://example.com')).toBe('');
  });
});