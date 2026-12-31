import { Container } from '@components/Container';
import { Panel } from '@components/Panel';
import { Skeleton } from '@ui/skeleton';

const TIMELINE_ROWS = ['education', 'work', 'client', 'next'];
const FIGURES = ['form', 'users', 'products'];
const ON_STAGE = 'bg-stage-foreground/15';

/** Same outline as the home page, so nothing jumps when the content arrives. */
const HomeLoading = () => {
  return (
    <div aria-busy="true">
      <Panel tone="stage" className="mt-1">
        <div className="grid items-center gap-10 py-10 md:grid-cols-[minmax(0,1fr)_250px] md:py-14 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-18 lg:pt-18">
          <div className="grid gap-5.5">
            <Skeleton className={`h-6 w-56 ${ON_STAGE}`} />
            <div className="grid gap-3">
              <Skeleton className={`h-9 lg:h-14 ${ON_STAGE}`} />
              <Skeleton className={`h-9 lg:h-14 ${ON_STAGE}`} />
              <Skeleton className={`h-9 w-2/3 lg:h-14 ${ON_STAGE}`} />
            </div>
            <Skeleton className={`h-14 max-w-xl ${ON_STAGE}`} />
            <div className="flex gap-3">
              <Skeleton className={`h-12 w-30 rounded-xl ${ON_STAGE}`} />
              <Skeleton className={`h-12 w-30 rounded-xl ${ON_STAGE}`} />
            </div>
          </div>
          <Skeleton
            className={`aspect-square rounded-4xl md:aspect-5/6 ${ON_STAGE}`}
          />
        </div>
        {TIMELINE_ROWS.map(row => {
          return (
            <div
              key={row}
              className="flex h-26 items-center gap-3 border-stage-border border-t md:h-17"
            >
              <Skeleton className={`size-11 rounded-xl ${ON_STAGE}`} />
              <Skeleton className={`h-5 w-32 ${ON_STAGE}`} />
              <Skeleton
                className={`ml-auto hidden h-9 w-1/2 md:block ${ON_STAGE}`}
              />
            </div>
          );
        })}
      </Panel>
      <Container className="grid grid-cols-3 gap-x-4 gap-y-7 pt-14 sm:pt-18 lg:grid-cols-[2.3fr_1fr_1fr_1fr] lg:gap-8">
        <Skeleton className="col-span-full h-32 lg:col-span-1" />
        {FIGURES.map(figure => {
          return <Skeleton key={figure} className="h-32" />;
        })}
      </Container>
      <Container className="grid gap-10 py-16 md:py-20 lg:py-26">
        <div className="flex items-center gap-5">
          <Skeleton className="size-12 rounded-2xl sm:size-15" />
          <Skeleton className="h-10 w-2/3 max-w-md" />
        </div>
        <Skeleton className="h-120 rounded-2xl" />
      </Container>
    </div>
  );
};

export default HomeLoading;
