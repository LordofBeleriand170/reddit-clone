import { useEffect } from "react";

export function useOutsideClick(ref, callback, extraRefs = []) {
  useEffect(() => {
    function listener(event) {
      const refs = [ref, ...extraRefs];
      const isInside = refs.some(
        (currentRef) =>
          currentRef?.current && currentRef.current.contains(event.target),
      );

      if (isInside) {
        return;
      }

      callback(event);
    }

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, callback, extraRefs]);
}
