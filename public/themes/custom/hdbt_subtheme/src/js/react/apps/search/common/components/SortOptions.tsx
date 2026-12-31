import { Select } from 'hds-react';
import type { Atom, WritableAtom } from 'jotai';
import { useAtomValue, useSetAtom } from 'jotai';
import type React from 'react';
import { defaultSelectTheme } from '@/react/common/constants/selectTheme';
import { getCurrentLanguage } from '@/react/common/helpers/GetCurrentLanguage';

export type SortOption = {
  label: string;
  sort: 'relevance' | 'name' | 'year' | 'created';
  order: 'ASC' | 'DESC';
};

type URLParams = Record<string, string | string[] | undefined> & {
  sort?: string;
  sort_order?: string;
};

interface SortOptionsProps {
  urlAtom: Atom<URLParams>;
  urlUpdateAtom: WritableAtom<null, [URLParams], void>;
  // The first option is the default sorting, used when the URL has no sort parameters.
  options: SortOption[];
}

const getValue = ({ sort, order }: SortOption) => `${sort}-${order}`;

export const SortOptions: React.FC<SortOptionsProps> = ({ urlAtom, urlUpdateAtom, options }) => {
  const urlParams = useAtomValue(urlAtom);
  const setUrlParams = useSetAtom(urlUpdateAtom);

  const [defaultOption] = options;
  const currentOption =
    options.find(({ sort, order }) => sort === urlParams.sort && order === urlParams.sort_order) ??
    options.find(({ sort }) => sort === urlParams.sort) ??
    defaultOption;

  const handleChange = (value?: string) => {
    const option = options.find((item) => getValue(item) === value);

    if (!option || option === currentOption) return;

    // Changing the sorting returns to the first page.
    const { page, sort, sort_order, ...params } = urlParams;

    setUrlParams(
      (option === defaultOption ? params : { ...params, sort: option.sort, sort_order: option.order }) as URLParams,
    );
  };

  return (
    <Select
      id='search-sort'
      clearable={false}
      onChange={(selectedOptions) => handleChange(selectedOptions[0]?.value)}
      options={options.map((option) => ({ label: option.label, value: getValue(option) }))}
      style={{ minWidth: '280px' }}
      texts={{
        label: Drupal.t('Sort search results', {}, { context: 'Search' }),
        language: getCurrentLanguage(drupalSettings?.path?.currentLanguage),
      }}
      theme={defaultSelectTheme}
      value={getValue(currentOption)}
    />
  );
};

export default SortOptions;
