export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const LIGHT_THEME_COLOR = '#f8f9fc'
const DARK_THEME_COLOR = '#0b1120'

function applyThemeToDocument(mode: ThemeMode) {
  if (!import.meta.client) return

  const root = document.documentElement
  const isDarkMode = mode === 'dark'

  root.classList.toggle('dark', isDarkMode)
  root.style.colorScheme = mode

  const metaThemeColor = document.querySelector('meta[name="theme-color"]')
  if (metaThemeColor) {
    metaThemeColor.setAttribute(
      'content',
      isDarkMode ? DARK_THEME_COLOR : LIGHT_THEME_COLOR,
    )
  }
}

export function useTheme() {
  const theme = useState<ThemeMode>('portfolio-theme', () => 'light')
  const isMounted = ref(false)
  const isDark = computed(() => theme.value === 'dark')

  let mediaQuery: MediaQueryList | null = null

  const onSystemThemeChange = (event: MediaQueryListEvent) => {
    try {
      if (localStorage.getItem(STORAGE_KEY)) return
    }
    catch {
      return
    }

    const next: ThemeMode = event.matches ? 'dark' : 'light'
    theme.value = next
    applyThemeToDocument(next)
  }

  const toggleTheme = () => {
    const next: ThemeMode = theme.value === 'dark' ? 'light' : 'dark'
    theme.value = next
    applyThemeToDocument(next)

    try {
      localStorage.setItem(STORAGE_KEY, next)
    }
    catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }

  onMounted(() => {
    isMounted.value = true
    const currentIsDark = document.documentElement.classList.contains('dark')
    theme.value = currentIsDark ? 'dark' : 'light'
    applyThemeToDocument(theme.value)

    mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', onSystemThemeChange)
  })

  onBeforeUnmount(() => {
    mediaQuery?.removeEventListener('change', onSystemThemeChange)
  })

  return {
    theme: readonly(theme),
    isDark,
    isMounted: readonly(isMounted),
    toggleTheme,
  }
}
