import { useAdminStore } from '../store/admin'

export function useAdmin() {
  const store = useAdminStore()

  const handleAdminToggle = () => {
    if (!store.authenticated) {
      const password = window.prompt('Heslo pro admin:')
      if (password) store.authenticate(password)
    } else {
      store.toggleAdmin()
    }
  }

  const visibleSlideIds = Object.entries(store.sections)
    .filter(([, s]) => s.visible)
    .sort(([, a], [, b]) => a.order - b.order)
    .map(([id]) => id)

  return {
    ...store,
    handleAdminToggle,
    visibleSlideIds,
  }
}
