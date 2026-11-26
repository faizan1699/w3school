"use client";

import { useEffect, useRef, type RefObject } from "react";

export function useEventListener<
  K extends keyof WindowEventMap,
  T extends HTMLElement = HTMLElement,
>(
  eventName: K,
  handler: (event: WindowEventMap[K]) => void,
  target?: RefObject<T | null>,
) {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    const element = target?.current ?? window;
    const listener = (event: Event) =>
      handlerRef.current(event as WindowEventMap[K]);

    element.addEventListener(eventName, listener);
    return () => element.removeEventListener(eventName, listener);
  }, [eventName, target]);
}

// claymorphism: applied to src\hooks\useEventListener.ts
