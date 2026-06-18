export function average(values) {
  if (!values.length) return 0
  return values.reduce((sum, value) => sum + Number(value), 0) / values.length
}

export function formatRating(value) {
  return Number(value || 0).toFixed(1)
}

export function positiveRate(ratings) {
  if (!ratings.length) return 0
  const positiveCount = ratings.filter((rating) => Number(rating.score) >= 4).length
  return positiveCount / ratings.length
}
