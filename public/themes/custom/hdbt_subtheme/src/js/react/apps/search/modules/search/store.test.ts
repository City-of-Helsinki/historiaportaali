import { createStore } from 'jotai';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { historySyncCountAtom, stagedFiltersAtom, submitFiltersAtom, syncFromUrlAtom, urlAtom } from './store';

describe('historia search url state', () => {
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
    store.set(stagedFiltersAtom, { q: 'tram', formats: ['photo'] });
    store.set(submitFiltersAtom);

    expect(pushState).toHaveBeenCalledTimes(1);
    const params = new URLSearchParams(window.location.search);
    expect(params.get('q')).toBe('tram');
    expect(params.getAll('formats')).toEqual(['photo']);
  });

  test('syncFromUrlAtom restores url and staged state without pushing to history', () => {
    const store = createStore();
    store.set(stagedFiltersAtom, { q: 'tram' });
    store.set(submitFiltersAtom);
    pushState.mockClear();

    store.set(syncFromUrlAtom, new URLSearchParams('q=ferry&phenomena=a&phenomena=b&formats=map&page=2'));

    const expected = { q: 'ferry', phenomena: ['a', 'b'], formats: ['map'], page: '2' };
    expect(pushState).toHaveBeenCalledTimes(0);
    expect(store.get(urlAtom)).toEqual(expected);
    expect(store.get(stagedFiltersAtom)).toEqual(expected);
    expect(store.get(historySyncCountAtom)).toBe(1);
  });

  test('syncFromUrlAtom clears state and unsubmitted edits on an empty url', () => {
    const store = createStore();
    store.set(stagedFiltersAtom, { q: 'tram' });
    store.set(submitFiltersAtom);
    store.set(stagedFiltersAtom, { q: 'unsubmitted' });

    store.set(syncFromUrlAtom, new URLSearchParams(''));

    expect(store.get(urlAtom)).toEqual({});
    expect(store.get(stagedFiltersAtom)).toEqual({});
  });
});
