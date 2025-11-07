import { useEffect, useCallback, useState } from "react";

interface UseInfiniteScrollOptions {
  onLoadMore: () => void;
  threshold?: number;
  isLoading?: boolean;
}

export function useInfiniteScroll({
  onLoadMore,
  threshold = 100,
  isLoading = false,
}: UseInfiniteScrollOptions) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleScroll = useCallback(() => {
    const { scrollY, innerHeight } = window;
    const { offsetHeight } = document.body;

    setShowScrollTop(scrollY > 300);

    if (innerHeight + scrollY >= offsetHeight - threshold && !isLoading) {
      onLoadMore();
    }
  }, [onLoadMore, threshold, isLoading]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return { showScrollTop, scrollToTop };
}
