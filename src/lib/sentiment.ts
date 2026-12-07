interface ReferenceTest {
  text: string
  label: number
  positiveProbability: number
}

interface ExportedModel {
  version: number
  algorithm: string
  sklearnVersion: string
  features: string[]
  idf: number[]
  weights: number[]
  intercept: number
  metrics: {
    accuracy: number
    precision: number
    recall: number
    f1: number
  }
  referenceTests: ReferenceTest[]
}

export interface SentimentModel extends ExportedModel {
  vocabulary: Map<string, number>
}

export interface SentimentResult {
  label: 'Positive' | 'Negative'
  positiveProbability: number
  negativeProbability: number
  confidence: number
  matchedFeatures: number
  tokenCount: number
}

let cachedModel: SentimentModel | null = null

// Convert the review into word tokens.
function tokenize(text: string): string[] {
  return (
    text
      .toLowerCase()
      .match(/[\p{L}\p{N}_]{2,}/gu) ?? []
  )
}

// Generate unigrams and bigrams.
function generateFeatures(tokens: string[]): string[] {
  const features = [...tokens]

  for (let i = 0; i < tokens.length - 1; i++) {
    features.push(`${tokens[i]} ${tokens[i + 1]}`)
  }

  return features
}

// Convert a decision score into a probability.
function sigmoid(value: number): number {
  if (value >= 0) {
    return 1 / (1 + Math.exp(-value))
  }

  const exponential = Math.exp(value)

  return exponential / (1 + exponential)
}

// Perform TF-IDF and Logistic Regression inference.
export function predictSentiment(
  text: string,
  model: SentimentModel
): SentimentResult {
  const tokens = tokenize(text)
  const features = generateFeatures(tokens)

  const counts = new Map<number, number>()

  // Count vocabulary features appearing in the review.
  for (const feature of features) {
    const index = model.vocabulary.get(feature)

    if (index !== undefined) {
      counts.set(
        index,
        (counts.get(index) ?? 0) + 1
      )
    }
  }

  // Calculate unnormalized TF-IDF weights.
  const tfidf = new Map<number, number>()

  let squaredNorm = 0

  for (const [index, count] of counts) {
    const value = count * model.idf[index]

    tfidf.set(index, value)

    squaredNorm += value * value
  }

  // L2 normalization and linear decision score.
  const norm = Math.sqrt(squaredNorm)

  let score = model.intercept

  if (norm > 0) {
    for (const [index, value] of tfidf) {
      const normalizedValue = value / norm

      score += normalizedValue * model.weights[index]
    }
  }

  const positiveProbability = sigmoid(score)

  const negativeProbability =
    1 - positiveProbability

  const label = score > 0
    ? 'Positive'
    : 'Negative'

  return {
    label,
    positiveProbability,
    negativeProbability,
    confidence:
      label === 'Positive'
        ? positiveProbability
        : negativeProbability,
    matchedFeatures: counts.size,
    tokenCount: tokens.length,
  }
}

// Compare browser predictions with Python predictions.
export function verifyModel(model: SentimentModel) {
  let maximumError = 0
  let passed = 0

  for (const test of model.referenceTests) {
    const result = predictSentiment(test.text, model)

    const error = Math.abs(
      result.positiveProbability -
      test.positiveProbability
    )

    maximumError = Math.max(maximumError, error)

    const predictedLabel =
      result.label === 'Positive' ? 1 : 0

    if (
      error <= 0.000001 &&
      predictedLabel === test.label
    ) {
      passed++
    }
  }

  return {
    passed,
    total: model.referenceTests.length,
    maximumError,
  }
}

// Load and validate exported model parameters.
export async function loadSentimentModel():
  Promise<SentimentModel> {
  if (cachedModel !== null) {
    return cachedModel
  }

  const response = await fetch(
    `${import.meta.env.BASE_URL}models/sentiment-model.json`
  )

  if (!response.ok) {
    throw new Error('Unable to download the model.')
  }

  const data = await response.json() as ExportedModel

  if (
    data.version !== 1 ||
    !Array.isArray(data.features) ||
    data.features.length === 0 ||
    !data.features.every(
      (feature) => typeof feature === 'string'
    ) ||
    !Array.isArray(data.idf) ||
    !Array.isArray(data.weights) ||
    data.features.length !== data.idf.length ||
    data.features.length !== data.weights.length ||
    !data.idf.every(Number.isFinite) ||
    !data.weights.every(Number.isFinite) ||
    !Number.isFinite(data.intercept) ||
    !Array.isArray(data.referenceTests) ||
    data.referenceTests.length === 0
  ) {
    throw new Error('Invalid model parameters.')
  }

  const model: SentimentModel = {
    ...data,

    vocabulary: new Map(
      data.features.map(
        (feature, index) => [feature, index]
      )
    ),
  }

  const verification = verifyModel(model)

  if (verification.passed !== verification.total) {
    throw new Error(
      'Model verification failed: browser predictions ' +
      'do not match the Python reference predictions.'
    )
  }

  cachedModel = model

  return model
}