import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Tahir Sarfraz` : 'Tahir Sarfraz | Web Developer in Lahore'
  }, [title])
}
