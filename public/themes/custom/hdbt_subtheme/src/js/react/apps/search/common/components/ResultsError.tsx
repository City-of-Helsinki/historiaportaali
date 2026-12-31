import { Notification } from 'hds-react';
import { type ForwardedRef, forwardRef } from 'react';

interface ResultsErrorProps {
  className?: string;
}

const ResultsError = forwardRef(({ className }: ResultsErrorProps, ref: ForwardedRef<HTMLDivElement>) => {
  return (
    <div className={className || 'search-error'} ref={ref}>
      <Notification
        label={Drupal.t('An error occurred while loading the content', {}, { context: 'Search' })}
        type='error'
      >
        {Drupal.t('Please reload the page or try again later.', {}, { context: 'Search' })}
      </Notification>
    </div>
  );
});

ResultsError.displayName = 'ResultsError';

export default ResultsError;
