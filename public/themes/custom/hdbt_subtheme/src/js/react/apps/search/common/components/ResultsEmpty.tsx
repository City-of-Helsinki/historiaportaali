import { type ForwardedRef, forwardRef } from 'react';

interface ResultsEmptyProps {
  title?: string;
  content?: string;
  wrapperClass?: string;
}

export const ResultsEmpty = forwardRef(
  (
    { title, content, wrapperClass = 'historia-search__results--empty' }: ResultsEmptyProps,
    ref: ForwardedRef<HTMLHeadingElement>,
  ) => {
    return (
      <div className={wrapperClass}>
        <h3 ref={ref}>{title || Drupal.t('No results', {}, { context: 'Search' })}</h3>
        <p>
          {content ||
            Drupal.t(
              'No results were found for the criteria you entered. Try changing your search criteria.',
              {},
              { context: 'Search' },
            )}
        </p>
      </div>
    );
  },
);

ResultsEmpty.displayName = 'ResultsEmpty';

export default ResultsEmpty;
