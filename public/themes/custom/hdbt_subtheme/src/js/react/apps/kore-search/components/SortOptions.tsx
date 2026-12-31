import type React from 'react';
import { SortOptions as SharedSortOptions, type SortOption } from '../../search/common/components/SortOptions';
import { urlAtom, urlUpdateAtom } from '../store';

const options: SortOption[] = [
  {
    label: Drupal.t('School name @AO', { '@AO': 'A-Ö' }, { context: 'Kore search' }),
    sort: 'name',
    order: 'ASC',
  },
  {
    label: Drupal.t('School name @OA', { '@OA': 'Ö-A' }, { context: 'Kore search' }),
    sort: 'name',
    order: 'DESC',
  },
  { label: Drupal.t('Year, newest first', {}, { context: 'Search' }), sort: 'year', order: 'DESC' },
  { label: Drupal.t('Year, oldest first', {}, { context: 'Search' }), sort: 'year', order: 'ASC' },
];

export const SortOptions: React.FC = () => (
  <SharedSortOptions urlAtom={urlAtom} urlUpdateAtom={urlUpdateAtom} options={options} />
);

export default SortOptions;
