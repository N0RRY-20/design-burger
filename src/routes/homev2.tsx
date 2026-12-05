import { createFileRoute } from '@tanstack/react-router'
import BaraSmashV2, { baraSmashV2Config } from '#/components/pages/BaraSmashV2'

export const Route = createFileRoute('/homev2')({
  head: baraSmashV2Config.head,
  staticData: {
    shellMode: 'custom',
    htmlAttrs: baraSmashV2Config.htmlAttrs,
  },
  component: BaraSmashV2,
})
