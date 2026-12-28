import React, { useLayoutEffect, useRef } from 'react';

/** A row of choices with one underline that slides to the selected one */
export default function Tabs({ label, options, value, onChange }) {
  const ref = useRef(null);
  const barRef = useRef(null);

  useLayoutEffect(() => {
    const place = () => {
      const tab = ref.current.querySelector('[aria-pressed="true"]');
      const pad = parseFloat(getComputedStyle(tab).paddingLeft);
      barRef.current.style.width = `${tab.offsetWidth - pad * 2}px`;
      barRef.current.style.transform = `translateX(${tab.offsetLeft + pad}px)`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(ref.current);
    ref.current.querySelectorAll('button').forEach((b) => observer.observe(b));
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="set tabs" role="group" aria-label={label} ref={ref}>
      {options.map((o) => (
        <button key={o.id} aria-pressed={o.id === value} onClick={(e) => { if (o.id !== value) onChange(o.id, e.currentTarget); }}>
          {o.label}
        </button>
      ))}
      <i className="bar" ref={barRef} />
    </div>
  );
}
