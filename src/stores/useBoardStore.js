import { computed, reactive, watch } from 'vue'
import { seedData } from '../data/seedData'
import { createId } from '../utils/ids'
import { average, positiveRate } from '../utils/ratings'
import { loadBoardState, saveBoardState } from '../services/storageService'

const defaultState = {
  requests: seedData.requests,
  providers: seedData.providers,
  bids: seedData.bids,
  reviews: seedData.reviews
}

const state = reactive(loadBoardState(defaultState))

watch(
  state,
  () => {
    saveBoardState(state)
  },
  { deep: true }
)

function now() {
  return new Date().toISOString()
}

export function useBoardStore() {
  function parseAmount(amountStr) {
    if (!amountStr) return 0
    const num = parseFloat(amountStr.replace(/[^\d.]/g, ''))
    return isNaN(num) ? 0 : num
  }

  const requestsWithBids = computed(() =>
    [...state.requests]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .map((request) => ({
        ...request,
        bids: state.bids
          .filter((bid) => bid.requestId === request.id)
          .map((bid) => ({
            ...bid,
            provider: state.providers.find((provider) => provider.id === bid.providerId)
          }))
          .sort((a, b) => parseAmount(a.amount) - parseAmount(b.amount))
      }))
  )

  const providerStats = computed(() =>
    state.providers.map((provider) => {
      const acceptedBids = state.bids.filter(
        (bid) =>
          bid.providerId === provider.id &&
          state.requests.some((request) => request.selectedBidId === bid.id)
      )
      const providerReviews = state.reviews.filter(
        (review) => review.targetType === 'provider' && review.targetId === provider.id
      )
      const ratingAverage = average(providerReviews.map((review) => review.score))
      const goodRate = positiveRate(providerReviews)
      const rankScore = acceptedBids.length * 12 + goodRate * 8 + ratingAverage

      return {
        ...provider,
        completedDeals: acceptedBids.length,
        reviewCount: providerReviews.length,
        ratingAverage,
        goodRate,
        rankScore
      }
    })
  )

  const leaderboard = computed(() =>
    [...providerStats.value].sort((a, b) => b.rankScore - a.rankScore || b.completedDeals - a.completedDeals)
  )

  function addRequest(payload) {
    state.requests.unshift({
      id: createId('req'),
      ...payload,
      status: 'recruiting',
      selectedBidId: null,
      createdAt: now()
    })
  }

  function addProvider(payload) {
    state.providers.unshift({
      id: createId('pro'),
      ...payload,
      createdAt: now()
    })
  }

  function addBid(payload) {
    const request = state.requests.find((item) => item.id === payload.requestId)
    if (!request || ['matched', 'completed'].includes(request.status)) return

    state.bids.unshift({
      id: createId('bid'),
      ...payload,
      createdAt: now()
    })
    request.status = 'bidding'
  }

  function acceptBid(requestId, bidId) {
    const request = state.requests.find((item) => item.id === requestId)
    if (!request) return

    request.selectedBidId = bidId
    request.status = 'matched'
  }

  function completeRequest(requestId) {
    const request = state.requests.find((item) => item.id === requestId)
    if (!request || !request.selectedBidId) return
    request.status = 'completed'
  }

  function addReview(payload) {
    const existingReview = state.reviews.find(
      (review) =>
        review.requestId === payload.requestId &&
        review.authorType === payload.authorType &&
        review.targetType === payload.targetType
    )

    if (existingReview) {
      Object.assign(existingReview, payload, { updatedAt: now() })
      return
    }

    state.reviews.unshift({
      id: createId('rev'),
      ...payload,
      createdAt: now()
    })
  }

  function resetDemoData() {
    Object.assign(state, structuredClone(defaultState))
  }

  return {
    state,
    requestsWithBids,
    providerStats,
    leaderboard,
    addRequest,
    addProvider,
    addBid,
    acceptBid,
    completeRequest,
    addReview,
    resetDemoData
  }
}
