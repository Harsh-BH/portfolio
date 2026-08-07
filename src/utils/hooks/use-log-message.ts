import { useEffect } from 'react'

/**
 * Log the portfolio Github repo.
 */
export const useLogMessage = (): void => {
  useEffect(() => {
    console.info(
      `%c
        _   _   _    ____  ____  _   _
       | | | | / \\  |  _ \\/ ___|| | | |
       | |_| |/ _ \\ | |_) \\___ \\| |_| |
       |  _  / ___ \\|  _ < ___) |  _  |
       |_| |_/_/   \\_\\_| \\_\\____/|_| |_|

        Check out my portfolio's code on Github:
        https://github.com/Harsh-BH/portfolio
        `,
      'color:yellow;font-weight:bold'
    )
  }, [])
}
