import type { estypes } from '@elastic/elasticsearch';
import type React from 'react';
import { GhostList } from '@/react/common/GhostList';
import useSearchFocusManagement from '@/react/common/hooks/useSearchFocusManagement';
import Pagination from './Pagination';
import ResultsEmpty from './ResultsEmpty';
import ResultsError from './ResultsError';
import ResultsHeader from './ResultsHeader';

type ResultsWrapperProps<T = unknown> = {
  currentPageIndex: number; // 0-based index
  data?: estypes.SearchResponse<T>;
  error?: Error | string | null;
  // Class for the ghost card list, e.g. card--ghost--no-image to hide the image placeholders.
  ghostListClass?: string;
  // SWR isValidating flag. Requires keepPreviousData: true in the SWR options.
  isValidating: boolean;
  // The SWR key of the current search.
  queryString: string;
  resultItemCallBack: (item: estypes.SearchHit<T>) => React.JSX.Element | null;
  setPageIndex: (pageIndex: number) => void; // 0-based index
  sortElement?: React.JSX.Element;
  itemsPerPage?: number;
  // Value that changes whenever the user (re)submits a search, e.g. the URL params atom.
  trigger: unknown;
};

export const ResultsWrapper = <T,>({
  currentPageIndex,
  data,
  error,
  ghostListClass,
  isValidating,
  queryString,
  resultItemCallBack,
  setPageIndex,
  sortElement,
  itemsPerPage = 20,
  trigger,
}: ResultsWrapperProps<T>) => {
  const { scrollTarget, loadingHeaderRef, resultsListRef, onPageChange, isSearching } = useSearchFocusManagement(
    isValidating,
    queryString,
    data,
    error,
    trigger,
  );

  const handlePageChange = (e: React.MouseEvent, pageIndex: number) => {
    e.preventDefault();
    setPageIndex(pageIndex); // Pass 0-based index directly
    onPageChange();
  };

  // Show ghost cards while loading. GhostList announces the loading state to screen readers.
  if (isSearching) {
    return (
      // Different keys make React replace the DOM between ghost cards and results.
      <div key='ghost' className='historia-search__results'>
        <ResultsHeader
          resultText={Drupal.t('Searching for results...', {}, { context: 'React search: Fetching results title' })}
          ref={loadingHeaderRef}
        />
        <GhostList bordered count={itemsPerPage} modifierClass={ghostListClass} />
      </div>
    );
  }

  // Show error
  if (error) {
    return (
      <div key='error' className='historia-search__results'>
        <div className='visually-hidden' aria-live='polite' aria-atomic='true'>
          {Drupal.t('Results could not be loaded', {}, { context: 'Search' })}
        </div>
        <ResultsError className='historia-search__error' ref={scrollTarget} />
      </div>
    );
  }

  // No data yet
  if (!data?.hits?.hits) {
    return null;
  }

  const results = data.hits.hits;
  const total = data.hits.total;
  const totalCount = typeof total === 'number' ? total : (total?.value ?? 0);
  const resultsLabel = Drupal.formatPlural(totalCount, '1 result', '@count results', {}, { context: 'Search' });

  // Show empty state
  if (totalCount === 0) {
    return (
      <div key='empty' className='historia-search__results'>
        <div className='visually-hidden' aria-live='polite' aria-atomic='true'>
          {resultsLabel}
        </div>
        <ResultsEmpty wrapperClass='historia-search__results' ref={scrollTarget} />
      </div>
    );
  }

  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const pageLabel =
    totalPages > 1
      ? Drupal.t(
          'Page @current of @total',
          {
            '@current': currentPageIndex + 1,
            '@total': totalPages,
          },
          { context: 'Search' },
        )
      : '';
  const liveAnnouncement = pageLabel ? `${resultsLabel}. ${pageLabel}.` : `${resultsLabel}.`;

  return (
    <div key='results' className='historia-search__results'>
      <div className='visually-hidden' aria-live='polite' aria-atomic='true'>
        {liveAnnouncement}
      </div>
      <ResultsHeader
        resultText={resultsLabel}
        actions={sortElement}
        actionsClass='hdbt-search--react__results--sort'
        ref={scrollTarget}
      />

      <div className='results-list' ref={resultsListRef}>
        {results.map((item) => resultItemCallBack(item))}
      </div>

      {totalPages > 1 && (
        <Pagination
          updatePage={handlePageChange}
          currentPage={currentPageIndex} // Pass 0-based index
          totalPages={totalPages}
        />
      )}
    </div>
  );
};

export default ResultsWrapper;
