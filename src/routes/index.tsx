import { createFileRoute } from '@tanstack/react-router'
import BaraSmashV1, { baraSmashV1Config } from '#/components/pages/BaraSmashV1'

export const Route = createFileRoute('/')({
  head: baraSmashV1Config.head,
  staticData: {
    htmlAttrs: baraSmashV1Config.htmlAttrs,
  },
  component: BaraSmashV1,
})
