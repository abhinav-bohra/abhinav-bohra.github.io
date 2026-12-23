import { useEffect, useState } from "react";

// Returns the id of the section currently in view, updated on scroll.
export function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    if (!enabled) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);
      if (!sections.length) return;

      // On tall screens the page bottoms out before the last sections reach the
      // marker line. There, prefer the section just navigated to, else the last.
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const target = sections.find((el) => `#${el.id}` === window.location.hash);
      const targetInView = target && target.getBoundingClientRect().top >= -1;
      const line = window.innerHeight * 0.35;
      const current = atBottom
        ? (targetInView ? target : sections[sections.length - 1])
        : sections.filter((el) => el.getBoundingClientRect().top <= line).pop() ?? sections[0];
      setActive(current.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [ids, enabled]);

  return active;
}
