import type React from 'react';
import { SortOptions as SharedSortOptions, type SortOption } from '../../../common/components/SortOptions';
import { urlAtom, urlUpdateAtom } from '../store';

const options: SortOption[] = [
  { label: Drupal.t('Relevance', {}, { context: 'Search' }), sort: 'relevance', order: 'DESC' },
  { label: Drupal.t('Year, newest first', {}, { context: 'Search' }), sort: 'year', order: 'DESC' },
  { label: Drupal.t('Year, oldest first', {}, { context: 'Search' }), sort: 'year', order: 'ASC' },
  { label: Drupal.t('Recently added first', {}, { context: 'Search' }), sort: 'created', order: 'DESC' },
  { label: Drupal.t('Oldest added first', {}, { context: 'Search' }), sort: 'created', order: 'ASC' },
];

export const SortOptions: React.FC = () => (
  <SharedSortOptions urlAtom={urlAtom} urlUpdateAtom={urlUpdateAtom} options={options} />
);

export default SortOptions;
