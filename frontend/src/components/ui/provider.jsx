'use client'

import { ChakraProvider, defaultSystem } from '@chakra-ui/react'
import { ColorModeProvider } from './color-mode'

export function Provider(props) {
  return (
    <ChakraProvider value={defaultSystem}>
      <ColorModeProvider attribute="class"
      disableTransitionOnChange
      defaultTheme="light"
 {...props} />
    </ChakraProvider>
  )
}
