import { createContext, type Dispatch, type SetStateAction } from 'react';

export type TSearchContext = {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
};

export const SearchContext = createContext<TSearchContext | null>(null);
