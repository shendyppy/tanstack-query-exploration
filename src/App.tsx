import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import BasicQuery from './pages/01-BasicQuery';
import QueryKeys from './pages/02-QueryKeys';
import QueryFunctions from './pages/03-QueryFunctions';
import Mutations from './pages/04-Mutations';
import QueryInvalidation from './pages/05-QueryInvalidation';
import ImportantDefaults from './pages/06-ImportantDefaults';
import ParallelQueries from './pages/07-ParallelQueries';
import DependentQueries from './pages/08-DependentQueries';
import PaginatedQueries from './pages/09-PaginatedQueries';
import InfiniteQueries from './pages/10-InfiniteQueries';
import OptimisticUpdates from './pages/11-OptimisticUpdates';
import Prefetching from './pages/12-Prefetching';
import InitialPlaceholder from './pages/13-InitialPlaceholder';
import RetryCancellation from './pages/14-RetryCancellation';
import WindowFocus from './pages/15-WindowFocus';
import DisablingQueries from './pages/16-DisablingQueries';
import QueryFilters from './pages/17-QueryFilters';
import DevToolsPage from './pages/18-DevTools';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 30, // 30 seconds default stale time
      gcTime: 1000 * 60 * 5, // 5 minutes cache time
      refetchOnWindowFocus: true,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/01-basic-query" element={<BasicQuery />} />
            <Route path="/02-query-keys" element={<QueryKeys />} />
            <Route path="/03-query-functions" element={<QueryFunctions />} />
            <Route path="/04-mutations" element={<Mutations />} />
            <Route path="/05-query-invalidation" element={<QueryInvalidation />} />
            <Route path="/06-important-defaults" element={<ImportantDefaults />} />
            <Route path="/07-parallel-queries" element={<ParallelQueries />} />
            <Route path="/08-dependent-queries" element={<DependentQueries />} />
            <Route path="/09-paginated-queries" element={<PaginatedQueries />} />
            <Route path="/10-infinite-queries" element={<InfiniteQueries />} />
            <Route path="/11-optimistic-updates" element={<OptimisticUpdates />} />
            <Route path="/12-prefetching" element={<Prefetching />} />
            <Route path="/13-initial-placeholder" element={<InitialPlaceholder />} />
            <Route path="/14-retry-cancellation" element={<RetryCancellation />} />
            <Route path="/15-window-focus" element={<WindowFocus />} />
            <Route path="/16-disabling-queries" element={<DisablingQueries />} />
            <Route path="/17-query-filters" element={<QueryFilters />} />
            <Route path="/18-devtools" element={<DevToolsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
