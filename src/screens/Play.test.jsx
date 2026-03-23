// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import Play from '../screens/Play'

function makeFetchMock() {
  return vi.fn((url) => {
    let data
    if (url.includes('randomfox')) {
      data = { image: 'https://example.com/fox.jpg' }
    } else if (url.includes('dog.ceo')) {
      data = { message: 'https://example.com/dog.jpg', status: 'success' }
    } else if (url.includes('thecatapi')) {
      data = [{ url: 'https://example.com/cat.jpg' }]
    } else {
      data = { file: 'https://example.com/cat.jpg' }
    }
    return Promise.resolve({ json: () => Promise.resolve(data) })
  })
}

beforeEach(() => {
  global.fetch = makeFetchMock()
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('Play screen', () => {
  it('shows loading then renders grid of 9 images', async () => {
    render(<Play onGameOver={vi.fn()} />)
    expect(screen.getByText('Loading images...')).toBeTruthy()

    await waitFor(() => {
      expect(screen.queryByText('Loading images...')).toBeNull()
    })

    expect(screen.getAllByRole('img')).toHaveLength(9)
  })

  it('shows score and time left after loading', async () => {
    render(<Play onGameOver={vi.fn()} />)

    await waitFor(() => {
      expect(screen.queryByText('Loading images...')).toBeNull()
    })

    expect(screen.getByText(/Score:/)).toBeTruthy()
    expect(screen.getByText(/Time left:/)).toBeTruthy()
  })

  it('increments score when a fox is clicked', async () => {
    render(<Play onGameOver={vi.fn()} />)

    await waitFor(() => {
      expect(screen.queryByText('Loading images...')).toBeNull()
    })

    const foxImg = screen.getAllByRole('img').find(img => img.alt === 'fox')
    if (foxImg) {
      fireEvent.click(foxImg)
      expect(screen.getByText(/Score: 1/)).toBeTruthy()
    }
  })

  it('decrements score when a dog is clicked', async () => {
    render(<Play onGameOver={vi.fn()} />)

    await waitFor(() => {
      expect(screen.queryByText('Loading images...')).toBeNull()
    })

    const dogImg = screen.getAllByRole('img').find(img => img.alt === 'dog')
    if (dogImg) {
      fireEvent.click(dogImg)
      expect(screen.getByText(/Score: -1/)).toBeTruthy()
    }
  })

  it('calls onGameOver when time runs out', async () => {
    const onGameOver = vi.fn()
    render(<Play onGameOver={onGameOver} duration={1} />)

    await waitFor(() => {
      expect(screen.queryByText('Loading images...')).toBeNull()
    })

    await waitFor(() => {
      expect(onGameOver).toHaveBeenCalledTimes(1)
    }, { timeout: 3000 })
  })
})