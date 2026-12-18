import { useSetAtom } from 'jotai';
import usePopState from '@/react/common/hooks/usePopState';
import { KoreSearchForm } from './components/KoreSearchForm';
import { INDEX_NAME, ITEMS_PER_PAGE } from './constants';
import { KoreResultsContainer } from './containers/KoreResultsContainer';
import { syncFromUrlAtom } from './store';

interface KoreSearchContainerProps {
  elasticsearchUrl: string;
}

export const KoreSearchContainer: React.FC<KoreSearchContainerProps> = ({ elasticsearchUrl }) => {
  const syncFromUrl = useSetAtom(syncFromUrlAtom);
  usePopState(syncFromUrl);

  return (
    <div className='historia-search kore-search'>
      <KoreSearchForm />
      <KoreResultsContainer url={elasticsearchUrl} indexName={INDEX_NAME} itemsPerPage={ITEMS_PER_PAGE} />
    </div>
  );
};

export default KoreSearchContainer;
