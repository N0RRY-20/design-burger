import {
  HeadContent,
  Scripts,
  createRootRoute,
  useMatches,
} from '@tanstack/react-router'

export interface DocumentHtmlAttrs {
  lang: string
  'data-type'?: 'software' | 'product' | 'place' | 'service'
  'data-radius'?: 'sharp' | 'soft' | 'round'
  'data-buttons'?: 'solid' | 'pill' | 'tonal' | 'arrow' | 'block'
  'data-motion'?: string
  'data-page-mode'?: 'short'
}

declare module '@tanstack/react-router' {
  interface StaticDataRouteOption {
    shellMode?: 'taste-kit' | 'custom'
    htmlAttrs?: DocumentHtmlAttrs
  }
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, viewport-fit=cover',
      },
    ],
  }),
  shellComponent: RootDocument,
})

const DEFAULT_HTML_ATTRS: DocumentHtmlAttrs = {
  lang: 'id',
  'data-type': 'place',
  'data-radius': 'sharp',
  'data-buttons': 'arrow',
  'data-motion': '',
}

const DEFAULT_CUSTOM_HTML_ATTRS: DocumentHtmlAttrs = {
  lang: 'id',
}

const KIT_MODULE_SCRIPTS = [
  '/assets/system.js',
  '/assets/motion/motion.js',
  '/assets/layout/layout.js',
  '/assets/moments/moments.js',
]

export function loadTasteKitScripts() {
  if (typeof window === 'undefined') return
  const win = window as Window & { __tasteKitLoaded?: boolean }
  if (win.__tasteKitLoaded) return
  win.__tasteKitLoaded = true

  for (const src of KIT_MODULE_SCRIPTS) {
    if (document.querySelector(`script[src="${src}"]`)) continue
    const script = document.createElement('script')
    script.type = 'module'
    script.src = src
    document.body.appendChild(script)
  }
}

function RootDocument({ children }: { children: React.ReactNode }) {
  const matches = useMatches()
  const activeShellMode =
    [...matches]
      .reverse()
      .find((match) => match.staticData.shellMode)?.staticData.shellMode ??
    'taste-kit'
  const isTasteKit = activeShellMode !== 'custom'

  const activeHtmlAttrs =
    [...matches]
      .reverse()
      .find((match) => match.staticData.htmlAttrs)?.staticData.htmlAttrs ??
    (isTasteKit ? DEFAULT_HTML_ATTRS : DEFAULT_CUSTOM_HTML_ATTRS)

  return (
    <html {...activeHtmlAttrs} suppressHydrationWarning>
      <head>
        {isTasteKit && (
          <>
            <link rel="stylesheet" href="/assets/system.css" />
            <link rel="stylesheet" href="/assets/ui/cards.css" />
            <link rel="stylesheet" href="/assets/motion/motion.css" />
            <link rel="stylesheet" href="/assets/layout/layout.css" />
            <link rel="modulepreload" href="/assets/system.js" />
            <link rel="modulepreload" href="/assets/motion/motion.js" />
            <link rel="modulepreload" href="/assets/layout/layout.js" />
          </>
        )}
        <HeadContent />
        {isTasteKit && (
          <>
            <script
              dangerouslySetInnerHTML={{
                __html:
                  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)",
              }}
            />
            <script
              dangerouslySetInnerHTML={{
                __html:
                  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)",
              }}
            />
          </>
        )}
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
