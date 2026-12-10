
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CryptoStatus from './CryptoStatus'

describe('CryptoStatus', () => {
  it('muestra el estado de carga', () => {
    render(
      <CryptoStatus
        isLoading={true}
        error={null}
        onRetry={vi.fn()}
      />,
    )

    expect(
      screen.getByRole('status'),
    ).toHaveTextContent('Consultando precios del mercado...')
  })

  it('muestra el mensaje de error', () => {
    render(
      <CryptoStatus
        isLoading={false}
        error="Error de conexión"
        onRetry={vi.fn()}
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Error de conexión',
    )

    expect(
      screen.getByRole('button', {
        name: 'Reintentar consulta',
      }),
    ).toBeInTheDocument()
  })

  it('ejecuta la acción al presionar reintentar', async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()

    render(
      <CryptoStatus
        isLoading={false}
        error="Error de conexión"
        onRetry={onRetry}
      />,
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Reintentar consulta',
      }),
    )

    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('no muestra contenido cuando no hay carga ni error', () => {
    const { container } = render(
      <CryptoStatus
        isLoading={false}
        error={null}
        onRetry={vi.fn()}
      />,
    )

    expect(container.firstChild).toBeNull()
  })
})
