import { useState } from 'react'

import {
  BrainCircuit,
  CheckCircle,
  AlertCircle,
  RotateCcw,
} from 'lucide-react'

import {
  loadSentimentModel,
  predictSentiment,
  verifyModel,
} from '../lib/sentiment'

import type {
  SentimentModel,
  SentimentResult,
} from '../lib/sentiment'

const examples = [
  {
    label: 'Positive Example',
    text:
      'This movie was absolutely wonderful. ' +
      'The acting was excellent, the story was ' +
      'engaging, and I enjoyed every minute.',
  },
  {
    label: 'Negative Example',
    text:
      'This was a terrible movie. The acting ' +
      'was awful, the story was boring, and ' +
      'the ending was a complete disappointment.',
  },
  {
    label: 'Mixed Example',
    text:
      'The acting and cinematography were impressive, ' +
      'but the story was predictable and the ending ' +
      'left me disappointed.',
  },
]

const MAX_LENGTH = 5000

function percentage(value: number): string {
  return `${(value * 100).toFixed(2)}%`
}

function SentimentDemo() {
  const [review, setReview] = useState('')

  const [model, setModel] =
    useState<SentimentModel | null>(null)

  const [result, setResult] =
    useState<SentimentResult | null>(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function updateReview(text: string) {
    setReview(text)
    setResult(null)
    setError('')
  }

  async function handleAnalyze() {
    const text = review.trim()

    setError('')
    setResult(null)

    if (!text) {
      setError('Please enter a movie review.')
      return
    }

    setLoading(true)

    try {
      const loadedModel = await loadSentimentModel()

      setModel(loadedModel)

      const prediction = predictSentiment(
        text,
        loadedModel
      )

      if (prediction.matchedFeatures === 0) {
        setError(
          'No recognized vocabulary features were found. ' +
          'Please enter a more descriptive movie review.'
        )

        return
      }

      setResult(prediction)

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred.'
      )

    } finally {
      setLoading(false)
    }
  }

  const verification = model
    ? verifyModel(model)
    : null

  const isPositive = result?.label === 'Positive'

  return (
    <section className="mt-16 overflow-hidden border border-carbon-700 bg-carbon-900/40">

      <div className="race-stripe" />

      <div className="p-5 sm:p-8">

        {/* Demonstration header */}
        <div className="mb-8">

          <div className="mb-3 flex items-center gap-2 text-signal-400">

            <BrainCircuit size={22} />

            <span className="font-mono text-xs uppercase tracking-widest">
              Interactive Machine Learning
            </span>

          </div>

          <h2 className="race-heading mb-4 text-3xl uppercase text-white sm:text-4xl">
            Sentiment Classifier
          </h2>

          <p className="max-w-3xl leading-relaxed text-carbon-400">
            Experience a trained IMDb sentiment classification
            model directly in your browser. Enter a movie review
            to predict whether its sentiment is positive or negative.
          </p>

        </div>

        {/* Model statistics */}
        <div className="mb-8 grid gap-3 sm:grid-cols-3">

          {[
            {
              label: 'Test Accuracy',
              value: model
                ? percentage(model.metrics.accuracy)
                : '89.47%',
            },
            {
              label: 'Vocabulary Features',
              value: model
                ? model.features.length.toLocaleString()
                : '20,000',
            },
            {
              label: 'Independent Test Reviews',
              value: '25,000',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-carbon-800 bg-carbon-950 p-5"
            >

              <p className="font-mono text-xs uppercase text-carbon-400">
                {stat.label}
              </p>

              <p className="race-heading mt-3 text-3xl text-signal-400">
                {stat.value}
              </p>

            </div>
          ))}

        </div>

        {/* Review input */}
        <label
          htmlFor="sentiment-review"
          className="mb-3 block font-semibold text-white"
        >
          Enter a Movie Review
        </label>

        <textarea
          id="sentiment-review"
          rows={6}
          value={review}
          maxLength={MAX_LENGTH}
          disabled={loading}
          onChange={(event) =>
            updateReview(event.target.value)
          }
          placeholder="What did you think of the movie?"
          className="w-full resize-y border border-carbon-700 bg-carbon-950 p-4 leading-relaxed text-white placeholder:text-carbon-500 disabled:opacity-60"
        />

        <p className="mt-2 text-right font-mono text-xs text-carbon-400">
          {review.length} / {MAX_LENGTH}
        </p>

        {/* Sample reviews */}
        <div className="mb-6 mt-4 flex flex-wrap gap-2">

          {examples.map((example) => (
            <button
              key={example.label}
              type="button"
              disabled={loading}
              onClick={() => updateReview(example.text)}
              className="cursor-pointer border border-carbon-700 px-4 py-2 text-xs font-medium text-carbon-300 transition-colors hover:border-signal-400 hover:text-signal-400 disabled:opacity-40"
            >
              {example.label}
            </button>
          ))}

        </div>

        {/* Analysis controls */}
        <div className="flex flex-wrap gap-3">

          <button
            type="button"
            disabled={loading}
            onClick={handleAnalyze}
            className="inline-flex cursor-pointer items-center gap-3 bg-race-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-race-500 disabled:cursor-wait disabled:opacity-60"
          >

            <BrainCircuit size={21} />

            {loading
              ? 'Loading and Verifying Model...'
              : 'Analyze Sentiment'}

          </button>

          <button
            type="button"
            disabled={loading}
            onClick={() => updateReview('')}
            className="inline-flex cursor-pointer items-center gap-2 border border-carbon-700 px-5 py-3 text-sm font-medium text-carbon-300 hover:border-signal-400 hover:text-signal-400 disabled:opacity-40"
          >

            <RotateCcw size={18} />
            Reset

          </button>

        </div>

        {/* Error output */}
        {error && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 border border-race-500/30 bg-race-500/10 p-4 text-race-300"
          >

            <AlertCircle
              size={20}
              className="shrink-0"
            />

            <p className="text-sm">
              {error}
            </p>

          </div>
        )}

        {/* Prediction result */}
        {result && (
          <div
            role="status"
            className="mt-8 border border-carbon-700 bg-carbon-950 p-6 sm:p-8"
          >

            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-carbon-400">
              Model Prediction
            </p>

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

              <h3
                className={`race-heading text-4xl uppercase sm:text-5xl ${
                  isPositive
                    ? 'text-emerald-400'
                    : 'text-race-400'
                }`}
              >
                {result.label}
              </h3>

              {isPositive ? (
                <CheckCircle
                  size={40}
                  className="text-emerald-400"
                />
              ) : (
                <AlertCircle
                  size={40}
                  className="text-race-400"
                />
              )}

            </div>

            {/* Class probabilities */}
            <div className="space-y-6">

              {[
                {
                  label: 'Positive Probability',
                  value: result.positiveProbability,
                  color: 'bg-emerald-400',
                },
                {
                  label: 'Negative Probability',
                  value: result.negativeProbability,
                  color: 'bg-race-500',
                },
              ].map((item) => (
                <div key={item.label}>

                  <div className="mb-3 flex items-center justify-between gap-3">

                    <span className="text-sm text-carbon-300">
                      {item.label}
                    </span>

                    <span className="font-mono font-bold text-white">
                      {percentage(item.value)}
                    </span>

                  </div>

                  <div
                    role="meter"
                    aria-label={item.label}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={item.value * 100}
                    className="h-3 overflow-hidden bg-carbon-800"
                  >

                    <div
                      className={`h-full motion-safe:transition-all motion-safe:duration-500 ${item.color}`}
                      style={{
                        width: `${item.value * 100}%`,
                      }}
                    />

                  </div>

                </div>
              ))}

            </div>

            {/* Inference details */}
            <div className="mt-8 grid gap-3 border-t border-carbon-800 pt-6 sm:grid-cols-3">

              {[
                {
                  label: 'Predicted-Class Probability',
                  value: percentage(result.confidence),
                },
                {
                  label: 'Recognized Features',
                  value: result.matchedFeatures,
                },
                {
                  label: 'Input Tokens',
                  value: result.tokenCount,
                },
              ].map((stat) => (
                <div key={stat.label}>

                  <p className="mb-2 text-xs text-carbon-400">
                    {stat.label}
                  </p>

                  <p className="font-mono text-xl font-bold text-signal-400">
                    {stat.value}
                  </p>

                </div>
              ))}

            </div>

            <p className="mt-6 text-xs leading-relaxed text-carbon-400">
              This prediction is a statistical estimate,
              not a guarantee of correctness. The model was
              trained on English-language movie reviews
              and may struggle with sarcasm, mixed sentiment,
              unfamiliar language and other domains.
            </p>

          </div>
        )}

        {/* Model verification */}
        {verification && (
          <div className="mt-6 border border-carbon-800 bg-carbon-950 p-5">

            <div className="flex items-center gap-2 text-emerald-400">

              <CheckCircle size={18} />

              <p className="text-sm font-semibold">
                Python Reference Tests:
                {' '}
                {verification.passed}/{verification.total} Passed
              </p>

            </div>

            <p className="mt-2 font-mono text-xs text-carbon-400">
              Maximum probability difference:
              {' '}
              {verification.maximumError.toExponential(2)}
            </p>

            <p className="mt-2 text-xs text-carbon-400">
              Scikit-learn {model?.sklearnVersion}
              {' | '}
              Browser-based TypeScript inference
            </p>

          </div>
        )}

        {/* Technical implementation details */}
        <div className="mt-8 border-t border-carbon-800 pt-5">

          <p className="mb-3 font-mono text-xs uppercase tracking-wider text-signal-400">
            TF-IDF + Logistic Regression
          </p>

          <p className="text-xs leading-relaxed text-carbon-400">
            This demonstration uses learned parameters exported
            from my Python machine learning project. The inference
            pipeline recreates tokenization, unigram and bigram
            extraction, TF-IDF normalization and Logistic Regression
            calculations in TypeScript. Predictions are checked
            against Python reference examples. All review processing
            takes place locally in your browser.
          </p>

        </div>

      </div>

    </section>
  )
}

export default SentimentDemo