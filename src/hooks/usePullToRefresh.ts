import { useCallback, useState } from 'react';

/**
 * Pull-to-refresh state that only reflects *user-initiated* refreshes, so the
 * spinner doesn't appear for background refetches (focus, reconnect, cache
 * invalidation). Pass one or more RTK Query `refetch` functions.
 */
export const usePullToRefresh = (
  ...refetchers: Array<() => PromiseLike<unknown> | unknown>
) => {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await Promise.allSettled(
        refetchers.map(refetch => Promise.resolve(refetch())),
      );
    } finally {
      setRefreshing(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, refetchers);

  return { refreshing, onRefresh };
};
