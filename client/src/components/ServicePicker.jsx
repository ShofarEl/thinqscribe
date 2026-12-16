import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export default function ServicePicker({ id, options, value, onChange }) {
  const picker = useRef(null);
  const trigger = useRef(null);
  const listbox = useRef(null);
  const [menu, setMenu] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value));
  const selected = options[selectedIndex];
  const SelectedIcon = selected.icon;

  useEffect(() => {
    if (!menu) return;

    listbox.current.focus({ preventScroll: true });

    function closeOnOutsidePress(event) {
      if (!picker.current?.contains(event.target)) setMenu(null);
    }

    document.addEventListener('pointerdown', closeOnOutsidePress);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePress);
  }, [menu]);

  useEffect(() => {
    const list = listbox.current;
    const option = list?.children[activeIndex];
    if (!option) return;

    const bottom = option.offsetTop + option.offsetHeight;
    if (option.offsetTop < list.scrollTop) {
      list.scrollTop = option.offsetTop;
    } else if (bottom > list.scrollTop + list.clientHeight) {
      list.scrollTop = bottom - list.clientHeight;
    }
  }, [menu, activeIndex]);

  function open() {
    const bounds = trigger.current.getBoundingClientRect();
    const below = window.innerHeight - bounds.bottom;
    const above = bounds.top;
    const placement = below < 280 && above > below ? 'above' : 'below';

    setActiveIndex(selectedIndex);
    setMenu({ placement, maxHeight: Math.max(90, (placement === 'above' ? above : below) - 18) });
  }

  function close() {
    setMenu(null);
    trigger.current?.focus({ preventScroll: true });
  }

  function choose(index) {
    onChange(options[index].value);
    close();
  }

  function handleTriggerKey(event) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

    event.preventDefault();
    open();
  }

  function handleListKeys(event) {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((index) => Math.min(index + 1, options.length - 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((index) => Math.max(index - 1, 0));
        break;
      case 'Home':
      case 'End':
        event.preventDefault();
        setActiveIndex(event.key === 'Home' ? 0 : options.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(activeIndex);
        break;
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'Tab':
        if (event.shiftKey) {
          event.preventDefault();
          close();
        }
        break;
      default: {
        if (event.key.length !== 1 || event.altKey || event.ctrlKey || event.metaKey) break;
        const match = options.findIndex(({ title }) => title.toLowerCase().startsWith(event.key.toLowerCase()));
        if (match >= 0) {
          event.preventDefault();
          setActiveIndex(match);
        }
      }
    }
  }

  return (
    <div
      className="service-picker"
      ref={picker}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenu(null);
      }}
    >
      <button
        id={id}
        className="service-picker-trigger"
        ref={trigger}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={Boolean(menu)}
        aria-controls={menu ? `${id}-options` : undefined}
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => menu ? close() : open()}
        onKeyDown={handleTriggerKey}
      >
        <span className="service-picker-icon"><SelectedIcon size={17} aria-hidden="true" /></span>
        <span id={`${id}-value`}>{selected.title}</span>
        <ChevronDown className="service-picker-chevron" size={17} aria-hidden="true" />
      </button>
      {menu && (
        <ul
          id={`${id}-options`}
          className="service-picker-options"
          ref={listbox}
          role="listbox"
          tabIndex={0}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={`${id}-option-${activeIndex}`}
          data-placement={menu.placement}
          style={{ '--picker-available-height': `${menu.maxHeight}px` }}
          onKeyDown={handleListKeys}
          onMouseDown={(event) => event.preventDefault()}
        >
          {options.map(({ value: optionValue, title, summary, icon: Icon }, index) => (
            <li
              id={`${id}-option-${index}`}
              key={optionValue}
              className="service-picker-option"
              role="option"
              aria-selected={index === selectedIndex}
              data-active={index === activeIndex}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => choose(index)}
            >
              <span className="service-picker-icon"><Icon size={17} aria-hidden="true" /></span>
              <span className="service-picker-option-copy">
                <strong>{title}</strong>
                <span>{summary}</span>
              </span>
              {index === selectedIndex && <Check size={17} className="service-picker-check" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
