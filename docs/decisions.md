# Decision notes

**Redux and React Query together, each doing its own job.** I've seen projects stash API responses in Redux and end up hand-rolling loading, error, and cache handling. Here it's simple: the server side belongs to React Query, the interface side belongs to Redux. If I ever drop one of them, I know exactly what breaks.

**No navigation library.** Two screens don't justify the dependency, and the point was to show state management. The trade-off is obvious: no deep links, no proper back gesture. When a third screen shows up, React Navigation comes with it.

**Mock fetcher instead of a real API.** The hook returns hard-coded data, but it goes through React Query the same way a real request would, so the loading state on the transactions screen is real code and not something I'd have to bolt on later. Swapping in an actual endpoint should mostly mean replacing the fetcher function.

**Tests on the reducer, not the screen.** The rules that matter (balance, removal) live in the slice. Testing them there is fast, and the tests don't break every time I tweak something visual.
