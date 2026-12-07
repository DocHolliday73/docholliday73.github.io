export interface ListNode {
  readonly value: number
  readonly next: ListNode | null
}

export type LinkedList = ListNode | null

// Insert a node at the beginning of the list.
export function pushFront(
  head: LinkedList,
  value: number
): ListNode {
  return {
    value,
    next: head,
  }
}

// Insert a node at the end of the list.
export function pushBack(
  head: LinkedList,
  value: number
): ListNode {
  if (head === null) {
    return {
      value,
      next: null,
    }
  }

  return {
    value: head.value,
    next: pushBack(head.next, value),
  }
}

// Search for the first occurrence of a value.
export function search(
  head: LinkedList,
  value: number
) {
  let current = head
  let inspected = 0

  while (current !== null) {
    inspected++

    if (current.value === value) {
      return {
        found: true,
        index: inspected - 1,
        inspected,
      }
    }

    current = current.next
  }

  return {
    found: false,
    index: -1,
    inspected,
  }
}

// Remove the first occurrence of a value.
export function remove(
  head: LinkedList,
  value: number
): {
  head: LinkedList
  removed: boolean
  inspected: number
} {
  if (head === null) {
    return {
      head: null,
      removed: false,
      inspected: 0,
    }
  }

  if (head.value === value) {
    return {
      head: head.next,
      removed: true,
      inspected: 1,
    }
  }

  const result = remove(head.next, value)

  return {
    head: result.removed
      ? {
          value: head.value,
          next: result.head,
        }
      : head,

    removed: result.removed,
    inspected: result.inspected + 1,
  }
}

// Convert the list into an array for rendering.
export function toArray(head: LinkedList): number[] {
  const values: number[] = []

  let current = head

  while (current !== null) {
    values.push(current.value)
    current = current.next
  }

  return values
}

// Restore the initial example list.
export function createExample(): LinkedList {
  return pushFront(
    pushFront(
      pushFront(null, 30),
      20
    ),
    10
  )
}