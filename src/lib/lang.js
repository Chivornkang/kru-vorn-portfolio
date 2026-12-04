import { createContext, useContext, useEffect, useState } from 'react'
export const LangContext = createContext({ lang: 'km', t: (v) => v })
export const useLang = () => useContext(LangContext)
export function useStored(key, initial) {
  const [v, set] = useState(() => { try { return localStorage.getItem(key) || initial } catch { return initial } })
  useEffect(() => { try { localStorage.setItem(key, v) } catch { /* private mode */ } }, [key, v])
  return [v, set]
}
