import { useState } from 'react'

import {
  ArrowRight,
  Plus,
  Search,
  Trash2,
  RotateCcw,
  Code2,
} from 'lucide-react'

import {
  pushFront,
  pushBack,
  search,
  remove,
  toArray,
  createExample,
} from '../lib/linkedList'

import type { LinkedList } from '../lib/linkedList'

const MAX_NODES = 10

const primaryButton =
  'inline-flex cursor-pointer items-center justify-center gap-2 bg-race-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-race-500'

const secondaryButton =
  'inline-flex cursor-pointer items-center justify-center gap-2 border border-carbon-700 px-4 py-3 text-sm font-semibold text-carbon-300 transition-colors hover:border-signal-400 hover:text-signal-400'

function LinkedListDemo() {
  const [head, setHead] = useState<LinkedList>(createExample)

  const [input, setInput] = useState('40')

  const [output, setOutput] = useState(
    'Ready. Select an operation.'
  )

  const [complexity, setComplexity] = useState('—')
  const [visited, setVisited] = useState(0)
  const [matchedIndex, setMatchedIndex] = useState(-1)

  const values = toArray(head)

  function getValue(): number | null {
    const text = input.trim()
    const value = Number(text)

    if (
      !/^-?\d+$/.test(text) ||
      !Number.isInteger(value) ||
      value < -2147483648 ||
      value > 2147483647
    ) {
      setOutput('Please enter a valid 32-bit signed integer.')
      return null
    }

    return value
  }

  function resetHighlights() {
    setVisited(0)
    setMatchedIndex(-1)
    setComplexity('—')
  }

  function handleInsert(position: 'front' | 'back') {
    resetHighlights()

    const value = getValue()

    if (value === null) return

    if (values.length >= MAX_NODES) {
      setOutput(`Maximum of ${MAX_NODES} nodes reached.`)
      return
    }

    if (position === 'front') {
      setHead(pushFront(head, value))
      setComplexity('O(1)')
    } else {
      setHead(pushBack(head, value))
      setComplexity('O(n)')
    }

    setOutput(`Inserted ${value} at the ${position} of the list.`)
  }

  function handleSearch() {
    resetHighlights()

    const value = getValue()

    if (value === null) return

    const result = search(head, value)

    setVisited(result.inspected)
    setMatchedIndex(result.index)
    setComplexity('O(n) worst case')

    if (result.found) {
      setOutput(
        `Found ${value} at index ${result.index}. ` +
        `Inspected ${result.inspected} node(s).`
      )
    } else {
      setOutput(
        `${value} was not found. ` +
        `Inspected ${result.inspected} node(s).`
      )
    }
  }

  function handleRemove() {
    resetHighlights()

    const value = getValue()

    if (value === null) return

    const result = remove(head, value)

    setHead(result.head)
    setComplexity('O(n) worst case')

    if (result.removed) {
      setOutput(
        `Removed the first occurrence of ${value}. ` +
        `Inspected ${result.inspected} node(s).`
      )
    } else {
      setOutput(
        `${value} was not found. The list is unchanged.`
      )
    }
  }

  function handleClear() {
    setHead(null)
    resetHighlights()
    setOutput('List cleared. Head now points to NULL.')
  }

  function handleReset() {
    setHead(createExample())
    setInput('40')
    resetHighlights()
    setOutput('Example list restored.')
  }

  return (
    <section className="mt-16 overflow-hidden border border-carbon-700 bg-carbon-900/40">

      <div className="race-stripe" />

      <div className="p-5 sm:p-8">

        {/* Demonstration header */}
        <div className="mb-8">

          <div className="mb-3 flex items-center gap-2 text-signal-400">

            <Code2 size={20} />

            <span className="font-mono text-xs uppercase tracking-widest">
              Interactive Software Demonstration
            </span>

          </div>

          <h2 className="race-heading mb-4 text-3xl uppercase text-white sm:text-4xl">
            Linked-List Visualizer
          </h2>

          <p className="max-w-3xl leading-relaxed text-carbon-400">
            Explore the fundamental operations of a singly linked
            list through an interactive browser-based implementation
            inspired by my C data structures library.
          </p>

        </div>

        {/* List statistics */}
        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">

          {[
            { label: 'Nodes', value: values.length },
            { label: 'Head', value: values[0] ?? 'NULL' },
            {
              label: 'Last Node',
              value: values[values.length - 1] ?? 'NULL',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-carbon-800 bg-carbon-950 p-5"
            >

              <p className="font-mono text-xs uppercase text-carbon-400">
                {stat.label}
              </p>

              <p className="mt-2 break-all text-2xl font-bold text-signal-400">
                {stat.value}
              </p>

            </div>
          ))}

        </div>

        {/* Linked-list visualization */}
        <div className="mb-8 border border-carbon-800 bg-carbon-950 p-5">

          <p className="mb-6 font-mono text-xs uppercase tracking-widest text-signal-400">
            Memory Structure
          </p>

          <div className="overflow-x-auto pb-4">

            <div className="flex min-h-24 w-max items-center gap-3">

              <span className="font-mono text-sm font-bold text-signal-400">
                HEAD
              </span>

              <ArrowRight
                size={22}
                className="shrink-0 text-carbon-400"
              />

              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >

                  <div
                    className={`border transition-colors ${
                      index === matchedIndex
                        ? 'border-emerald-400 bg-emerald-500/10'
                        : index < visited
                          ? 'border-signal-400 bg-signal-400/10'
                          : 'border-carbon-700 bg-carbon-900'
                    }`}
                  >

                    <div className="flex">

                      <div className="flex min-w-16 items-center justify-center border-r border-carbon-700 p-4">

                        <span className="font-mono text-lg font-bold text-white">
                          {value}
                        </span>

                      </div>

                      <div className="flex items-center justify-center p-3">

                        <span className="h-2 w-2 rounded-full bg-signal-400" />

                      </div>

                    </div>

                    <div className="border-t border-carbon-700 px-2 py-2 text-center font-mono text-xs text-carbon-400">

                      Node {index}

                    </div>

                  </div>

                  <ArrowRight
                    size={22}
                    className="shrink-0 text-signal-400"
                  />

                </div>
              ))}

              <span className="font-mono text-sm text-carbon-400">
                NULL
              </span>

            </div>

          </div>

          <p className="mt-4 text-xs text-carbon-400">
            Each node stores a value and a reference to the next node.
            The last node points to NULL.
          </p>

          <div className="mt-4 flex flex-wrap gap-5 text-xs text-carbon-400">

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 bg-signal-400" />
              Inspected during search
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 bg-emerald-400" />
              Matching node
            </span>

          </div>

        </div>

        {/* Operation controls */}
        <div className="mb-8">

          <label
            htmlFor="node-value"
            className="mb-3 block text-sm font-semibold text-white"
          >
            Node Value
          </label>

          <input
            id="node-value"
            type="text"
            inputMode="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Enter an integer"
            className="mb-5 w-full max-w-xs border border-carbon-700 bg-carbon-950 px-4 py-3 font-mono text-white placeholder:text-carbon-500"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

            <button
              type="button"
              onClick={() => handleInsert('front')}
              className={primaryButton}
            >
              <Plus size={18} />
              Insert Front
            </button>

            <button
              type="button"
              onClick={() => handleInsert('back')}
              className={primaryButton}
            >
              <Plus size={18} />
              Insert Back
            </button>

            <button
              type="button"
              onClick={handleSearch}
              className={secondaryButton}
            >
              <Search size={18} />
              Search
            </button>

            <button
              type="button"
              onClick={handleRemove}
              className={secondaryButton}
            >
              <Trash2 size={18} />
              Remove
            </button>

          </div>

        </div>

        {/* Operation results */}
        <div className="mb-6 grid gap-4 sm:grid-cols-[2fr_1fr]">

          <div
            role="status"
            className="border-l-2 border-signal-400 bg-carbon-950 p-5"
          >

            <p className="mb-3 font-mono text-xs uppercase text-carbon-400">
              Operation Output
            </p>

            <p className="font-mono text-sm leading-relaxed text-carbon-200">
              {output}
            </p>

          </div>

          <div className="border border-carbon-800 bg-carbon-950 p-5">

            <p className="mb-3 font-mono text-xs uppercase text-carbon-400">
              Time Complexity
            </p>

            <p className="font-mono text-lg font-bold text-signal-400">
              {complexity}
            </p>

          </div>

        </div>

        {/* Reset controls */}
        <div className="flex flex-wrap gap-3">

          <button
            type="button"
            onClick={handleClear}
            className={secondaryButton}
          >
            <Trash2 size={16} />
            Clear List
          </button>

          <button
            type="button"
            onClick={handleReset}
            className={secondaryButton}
          >
            <RotateCcw size={16} />
            Reset Example
          </button>

        </div>

        <p className="mt-6 border-t border-carbon-800 pt-5 text-xs leading-relaxed text-carbon-400">
          Implemented using React, TypeScript and immutable linked
          nodes. This educational demonstration recreates linked-list
          operations in the browser rather than executing the original
          C library. The displayed time complexities refer to the
          underlying list operations, excluding interface rendering.
          Lists are limited to 10 nodes for visualization purposes.
        </p>

      </div>

    </section>
  )
}

export default LinkedListDemo