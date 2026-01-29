import { RefObject, useEffect } from 'react'

export function useFocusTrap(ref: RefObject<HTMLElement | null>, active: boolean, onClose?: () => void) {
  useEffect(() => {
    if (!active) return
    const node = ref.current
    if (!node) return

    const focusableSelectors = [
      'a[href]',
      'area[href]',
      'input:not([disabled]):not([type=hidden])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      'button:not([disabled])',
      'iframe',
      '[tabindex]:not([tabindex="-1"])',
      '[contenteditable]'
    ].join(',')

    const focusable = Array.from(node.querySelectorAll(focusableSelectors)) as HTMLElement[]
    const previousActive = document.activeElement as HTMLElement | null

    if (focusable.length) {
      focusable[0].focus()
    } else {
      node.focus()
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose?.()
        return
      }

      if (e.key !== 'Tab') return
      if (focusable.length === 0) {
        e.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const activeEl = document.activeElement as HTMLElement

      if (e.shiftKey) {
        if (activeEl === first || activeEl === node) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (activeEl === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      try { previousActive?.focus() } catch (err) {}
    }
  }, [ref, active, onClose])
}
