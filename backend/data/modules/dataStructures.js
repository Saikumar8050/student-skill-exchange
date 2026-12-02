module.exports = {
  title: 'Data Structures',
  skill: 'Data Structures',
  estimatedHours: 12,
  description: 'Learn how data is organised in memory and how to choose the right structure: arrays, linked lists, stacks, queues, hash tables, trees, graphs and Big-O analysis.',
  objectives: [
    'Analyse code using Big-O notation',
    'Explain how arrays, linked lists, stacks and queues work',
    'Use hash tables for fast lookup and counting',
    'Describe trees, binary search trees and graphs',
    'Choose the right data structure for a problem'
  ],
  practiceTask: 'Implement a stack and a queue from scratch, use a hash map to count the frequency of words in a text file, and write a function that checks whether the brackets in an expression are balanced using a stack.',
  referenceUrl: 'https://www.geeksforgeeks.org/data-structures/',
  content: [
    {
      heading: 'Why data structures matter and Big-O notation',
      body: `A data structure is a way of organising data so that it can be used efficiently. The right choice can make a program run in milliseconds instead of minutes. To compare approaches we use Big-O notation, which describes how the running time (or memory) grows as the input size n grows, ignoring constants and small terms and usually describing the worst case.

Common growth rates from fastest to slowest: O(1) constant, such as reading an array element by index; O(log n) logarithmic, such as binary search; O(n) linear, such as scanning a list; O(n log n), such as efficient sorting; and O(n^2) quadratic, such as two nested loops over the data. Doubling n doubles the work for O(n) but quadruples it for O(n^2). Space complexity measures the extra memory an algorithm needs.`,
      code: `def first(items):           # O(1)
    return items[0]

def contains(items, x):     # O(n)
    for i in items:
        if i == x:
            return True
    return False

def has_duplicate(items):   # O(n^2)
    for a in range(len(items)):
        for b in range(a + 1, len(items)):
            if items[a] == items[b]:
                return True
    return False`
    },
    {
      heading: 'Arrays and lists',
      body: `An array stores elements next to each other in memory, so any element can be reached by its index in O(1) time. Searching an unsorted array takes O(n). Inserting or deleting in the middle takes O(n) because later elements must be shifted. Dynamic arrays (Python list, Java ArrayList) grow automatically by allocating a bigger block and copying, so appending at the end is O(1) on average (amortised).

Arrays are the best choice when you need fast access by position and mostly add at the end. Common techniques include the two-pointer method (two indexes moving through the array) and the sliding window (a moving range of elements) which turn many O(n^2) solutions into O(n).`,
      code: `# Python list
nums = [4, 8, 15]
nums.append(16)        # O(1) amortised
nums.insert(0, 1)      # O(n), shifts everything
print(nums[2])         # O(1)

// Java
ArrayList<Integer> nums = new ArrayList<>();
nums.add(4);
int x = nums.get(0);`
    },
    {
      heading: 'Linked lists',
      body: `A linked list is a chain of nodes. Each node holds a value and a reference (pointer) to the next node; in a doubly linked list it also points to the previous one. The elements are not stored together in memory.

Inserting or deleting at a known position, or at the head, is O(1) because only pointers change, but reaching the n-th element means walking from the start, which is O(n). Linked lists therefore suit situations with many insertions and removals and little random access, and they are the basis of queues and some caches. The trade-offs against arrays are slower access, extra memory for the pointers and poorer use of the CPU cache.`,
      code: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

head = Node(1)
head.next = Node(2)
head.next.next = Node(3)

current = head
while current:
    print(current.value)
    current = current.next`
    },
    {
      heading: 'Stacks, queues and priority queues',
      body: `A stack is Last In, First Out (LIFO), like a pile of plates. The operations are push (add on top), pop (remove from the top) and peek (look at the top); all are O(1). Stacks power undo features, the function call stack, expression evaluation and checking balanced brackets, and they are used in depth-first search.

A queue is First In, First Out (FIFO), like a line at a ticket counter. The operations are enqueue (add at the back) and dequeue (remove from the front). Queues are used for task scheduling, print jobs, buffering and breadth-first search. A deque allows adding and removing at both ends. A priority queue always serves the item with the highest priority first and is usually built on a heap, with O(log n) insert and remove.`,
      code: `# Python
stack = []
stack.append("a"); stack.append("b")
print(stack.pop())            # "b"

from collections import deque
queue = deque()
queue.append("x"); queue.append("y")
print(queue.popleft())        # "x"

// Java
Deque<Integer> stack = new ArrayDeque<>();
stack.push(1); stack.pop();
Queue<Integer> q = new LinkedList<>();
q.offer(1); q.poll();`
    },
    {
      heading: 'Hash tables, maps and sets',
      body: `A hash table stores key-value pairs. A hash function turns the key into an index, so a value can be found directly without searching. Average time for insert, lookup and delete is O(1). When two keys land in the same slot (a collision), the table resolves it by chaining (a small list per slot) or by probing for another free slot. In the worst case, with many collisions, operations degrade to O(n).

Keys must be immutable (hashable): Python allows strings, numbers and tuples as keys but not lists. A set is a hash table with only keys and keeps unique elements with O(1) membership tests. Hash maps are the standard tool for counting frequencies, finding duplicates, caching results and quick lookups. In Python they are dict and set; in Java they are HashMap and HashSet.`,
      code: `# count word frequencies
text = "to be or not to be"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)        # {'to': 2, 'be': 2, 'or': 1, 'not': 1}

// Java
Map<String, Integer> counts = new HashMap<>();
for (String w : text.split(" ")) {
    counts.put(w, counts.getOrDefault(w, 0) + 1);
}`
    },
    {
      heading: 'Trees and binary search trees',
      body: `A tree is a hierarchical structure with a root node, parent and child relationships and leaf nodes that have no children. The height is the length of the longest path from the root to a leaf. File systems, HTML documents and organisation charts are trees.

In a binary tree each node has at most two children. A binary search tree (BST) keeps the rule: everything in the left subtree is smaller than the node and everything in the right subtree is larger. Searching, inserting and deleting take O(log n) when the tree is balanced, but O(n) if it degenerates into a line (for example, inserting already sorted values). Self-balancing trees such as AVL and Red-Black trees avoid this; Java's TreeMap is a Red-Black tree. Tree traversals: in-order (left, node, right) visits a BST in sorted order, pre-order and post-order visit the root first or last, and level-order visits level by level using a queue. A heap is a complete binary tree that always keeps the smallest (or largest) value at the root.`,
      code: `class TreeNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def insert(node, key):
    if node is None:
        return TreeNode(key)
    if key < node.key:
        node.left = insert(node.left, key)
    else:
        node.right = insert(node.right, key)
    return node

def inorder(node):
    if node:
        inorder(node.left); print(node.key); inorder(node.right)`
    },
    {
      heading: 'Graphs',
      body: `A graph is a set of vertices (nodes) connected by edges. Edges can be directed or undirected and may carry weights such as distances. Graphs model social networks, road maps, web links and task dependencies.

Two common representations: an adjacency list stores for each vertex a list of its neighbours (memory-efficient for sparse graphs), and an adjacency matrix is a table where cell [i][j] shows whether an edge exists (fast edge lookup but uses O(V^2) memory). Breadth-first search (BFS) explores level by level using a queue and finds the shortest path in an unweighted graph. Depth-first search (DFS) goes as deep as possible using a stack or recursion, and is used to detect cycles and find connected components. For shortest paths in weighted graphs, Dijkstra's algorithm with a priority queue is the classic solution.`,
      code: `graph = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["D"],
    "D": []
}

from collections import deque
def bfs(start):
    seen, queue = {start}, deque([start])
    while queue:
        node = queue.popleft()
        print(node)
        for nxt in graph[node]:
            if nxt not in seen:
                seen.add(nxt); queue.append(nxt)`
    },
    {
      heading: 'Sorting, searching and choosing the right structure',
      body: `Linear search checks every element, O(n), and works on any data. Binary search repeatedly halves a sorted array and takes O(log n). Simple sorts such as bubble, selection and insertion sort are O(n^2); merge sort and quicksort are O(n log n) on average, and the built-in sort in Python and Java uses a hybrid algorithm that is also O(n log n). A stable sort keeps equal elements in their original order.

Choosing the right structure is mostly asking what operation must be fast. Need quick lookup by key: hash map. Need unique items or fast membership: set. Need ordered keys or range queries: tree map. Last in, first out: stack. First in, first out: queue or deque. Always process the largest or smallest item next: heap or priority queue. Fast access by position: array list. Frequent insertion at both ends: deque. Python and Java equivalents: list is ArrayList, dict is HashMap, set is HashSet, collections.deque is ArrayDeque, heapq is PriorityQueue, and sorted dictionary behaviour is TreeMap.`,
      code: `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`
    }
  ],
  quiz: [
    { question: 'What does Big-O notation describe?', options: ['How running time or memory grows as the input size grows', 'The exact running time in seconds', 'The number of lines of code', 'The programming language used'], correctIndex: 0 },
    { question: 'What is the time complexity of reading an array element by its index?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n^2)'], correctIndex: 1 },
    { question: 'Two nested loops that each go over all n elements give a time complexity of', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'], correctIndex: 3 },
    { question: 'Why is inserting an element in the middle of an array O(n)?', options: ['The array has to be sorted first', 'Arrays cannot grow', 'The index must be hashed', 'The elements after the position must be shifted'], correctIndex: 3 },
    { question: 'What is a main advantage of a linked list over an array?', options: ['Faster access by index', 'Uses less memory per element', 'Constant-time insertion or deletion at a known node without shifting elements', 'Elements are stored contiguously'], correctIndex: 2 },
    { question: 'Which structure follows the Last In, First Out principle?', options: ['Queue', 'Hash table', 'Stack', 'Graph'], correctIndex: 2 },
    { question: 'Which data structure is the natural choice for breadth-first search?', options: ['Queue', 'Stack', 'Heap', 'Hash set only'], correctIndex: 0 },
    { question: 'What is the average time complexity of lookup in a hash table?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], correctIndex: 0 },
    { question: 'What happens when two different keys produce the same hash index?', options: ['A collision occurs and is handled, for example by chaining', 'The program crashes', 'The second key is discarded', 'The table is deleted'], correctIndex: 0 },
    { question: 'In a binary search tree, where are values smaller than a node stored?', options: ['In the right subtree', 'At the root only', 'In the left subtree', 'In a separate array'], correctIndex: 2 },
    { question: 'Which traversal of a binary search tree visits the keys in sorted order?', options: ['Pre-order', 'In-order', 'Post-order', 'Level-order'], correctIndex: 1 },
    { question: 'Which algorithm finds the shortest path in an unweighted graph?', options: ['Depth-first search', 'Bubble sort', 'Binary search', 'Breadth-first search'], correctIndex: 3 },
    { question: 'Binary search requires the data to be', options: ['Unique', 'Sorted', 'Stored in a linked list', 'Numeric only'], correctIndex: 1 }
  ],
  passMarkPercent: 60
};
