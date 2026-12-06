import { useEffect } from 'react'

// Svaka stranica postavlja vlastiti naslov (bitno za čitače zaslona i povijest preglednika).
export const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} · Autoškola` : 'Autoškola'
  }, [title])
}
