import { createStore } from 'jotai';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { historySyncCountAtom, stagedFiltersAtom, submitFiltersAtom, syncFromUrlAtom, urlAtom } from './store';

describe('kore search url state', () => {
  let pushState: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    pushState = vi.spyOn(window.history, 'pushState');
  });

  afterEach(() => {
    pushState.mockRestore();
    window.history.replaceState({}, '', '/');
  });

  test('submitting filters pushes the params to history', () => {
    const store = createStore();
    store.set(submitFiltersAtom, { q: 'school', type: 'koulu' });

    expect(pushState).toHaveBeenCalledTimes(1);
    const params = new URLSearchParams(window.location.search);
    expect(params.get('q')).toBe('school');
    expect(params.get('type')).toBe('koulu');
  });

  test('syncFromUrlAtom restores url and staged state without pushing to history', () => {
    const store = createStore();
    store.set(submitFiltersAtom, { q: 'school' });
    pushState.mockClear();

    store.set(syncFromUrlAtom, new URLSearchParams('q=lukio&language=fi&startYear=1900&page=3'));

    const expected = { q: 'lukio', language: 'fi', startYear: '1900', page: '3' };
    expect(pushState).toHaveBeenCalledTimes(0);
    expect(store.get(urlAtom)).toEqual(expected);
    expect(store.get(stagedFiltersAtom)).toEqual(expected);
    expect(store.get(historySyncCountAtom)).toBe(1);
  });

  test('syncFromUrlAtom clears state and unsubmitted edits on an empty url', () => {
    const store = createStore();
    store.set(submitFiltersAtom, { q: 'school' });
    store.set(stagedFiltersAtom, { q: 'unsubmitted' });

    store.set(syncFromUrlAtom, new URLSearchParams(''));

    expect(store.get(urlAtom)).toEqual({});
    expect(store.get(stagedFiltersAtom)).toEqual({});
  });
});
