import { createContext, useContext } from 'react';
import { createPortal } from 'react-dom';

/** DOM node in the app header where the active page renders its own actions. */
export const HeaderSlotContext = createContext(null);

export function HeaderActions({ children }) {
  const slot = useContext(HeaderSlotContext);
  return slot ? createPortal(children, slot) : null;
}

export const headerButtonClass =
  'inline-flex items-center justify-center size-10 shrink-0 rounded-xl text-slate-600 hover:bg-slate-100 active:bg-slate-200 transition-colors';
