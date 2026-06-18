const STORAGE_KEY = 'neighbor-service-bid-board:v1'

export function loadBoardState(defaultState) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    return {
      ...defaultState,
      ...JSON.parse(raw)
    }
  } catch (error) {
    console.warn('Failed to read local board state.', error)
    return defaultState
  }
}

export function saveBoardState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
