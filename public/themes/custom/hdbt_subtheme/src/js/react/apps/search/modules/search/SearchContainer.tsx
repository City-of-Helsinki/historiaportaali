import { useSetAtom } from 'jotai';
import type React from 'react';
import usePopState from '@/react/common/hooks/usePopState';
import { SearchForm } from './components/SearchForm';
import { INDEX_NAME, ITEMS_PER_PAGE } from './constants';
import { ResultsContainer } from './containers/ResultsContainer';
import { syncFromUrlAtom } from './store';

interface SearchContainerProps {
  elasticsearchUrl: string;
}

export const SearchContainer: React.FC<SearchContainerProps> = ({ elasticsearchUrl }) => {
  const syncFromUrl = useSetAtom(syncFromUrlAtom);
  usePopState(syncFromUrl);

  return (
    <div className='historia-search'>
      <SearchForm />
      <ResultsContainer url={elasticsearchUrl} indexName={INDEX_NAME} itemsPerPage={ITEMS_PER_PAGE} />
    </div>
  );
};
