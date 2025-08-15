export interface PlaygroundChallenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  type: string;
  topics: string[];
  functionName: string;
  starterCode: string;
  solution: string;
  testCases: Array<{
    input: any[];
    expected: any;
    description: string;
  }>;
  instructions: string;
}

export const playgroundChallenges: PlaygroundChallenge[] = [
  {
    id: 'polyfills-call-apply-bind',
    title: 'Polyfills: call, apply, bind',
    description: 'Implement JavaScript\'s call, apply, and bind methods from scratch',
    difficulty: 'Medium',
    type: 'Polyfill',
    topics: ['Function methods', 'this binding', 'Arguments handling'],
    functionName: 'customCall',
    instructions: `
Implement custom versions of JavaScript's call, apply, and bind methods.

**Requirements:**
1. Implement \`customCall\` that mimics Function.prototype.call
2. Implement \`customApply\` that mimics Function.prototype.apply  
3. Implement \`customBind\` that mimics Function.prototype.bind

**Key Points:**
- Handle \`this\` binding correctly
- Support argument passing
- Return appropriate values
- Handle edge cases (null/undefined context)
    `,
    starterCode: `// Implement Function.prototype.call
Function.prototype.customCall = function(context, ...args) {
  // Your implementation here
};

// Implement Function.prototype.apply
Function.prototype.customApply = function(context, argsArray) {
  // Your implementation here
};

// Implement Function.prototype.bind
Function.prototype.customBind = function(context, ...args) {
  // Your implementation here
};

// Test function for the polyfills
function testFunction(a, b) {
  return \`\${this.name}: \${a + b}\`;
}

// This function will be called by tests
function customCall(fn, context, ...args) {
  return fn.customCall(context, ...args);
}`,
    solution: `// Implement Function.prototype.call
Function.prototype.customCall = function(context, ...args) {
  // If context is null or undefined, use globalThis (or window in browsers)
  context = context || globalThis;
  
  // Create a unique property name to avoid conflicts
  const fnSymbol = Symbol('fn');
  
  // Assign the function to the context object
  context[fnSymbol] = this;
  
  // Call the function with the provided arguments
  const result = context[fnSymbol](...args);
  
  // Clean up - delete the temporary property
  delete context[fnSymbol];
  
  return result;
};

// Implement Function.prototype.apply
Function.prototype.customApply = function(context, argsArray) {
  // If context is null or undefined, use globalThis
  context = context || globalThis;
  
  // Handle case where argsArray is not provided
  argsArray = argsArray || [];
  
  // Create a unique property name
  const fnSymbol = Symbol('fn');
  
  // Assign the function to the context object
  context[fnSymbol] = this;
  
  // Call the function with the provided arguments array
  const result = context[fnSymbol](...argsArray);
  
  // Clean up
  delete context[fnSymbol];
  
  return result;
};

// Implement Function.prototype.bind
Function.prototype.customBind = function(context, ...args) {
  const fn = this;
  
  return function(...newArgs) {
    // Use customCall to bind context and merge arguments
    return fn.customCall(context, ...args, ...newArgs);
  };
};

// Test function for the polyfills
function testFunction(a, b) {
  return \`\${this.name}: \${a + b}\`;
}

// This function will be called by tests
function customCall(fn, context, ...args) {
  return fn.customCall(context, ...args);
}`,
    testCases: [
      {
        input: [function() { return this.value; }, { value: 42 }],
        expected: 42,
        description: 'Basic call with context binding'
      }
    ]
  },
  {
    id: 'debounce-throttle',
    title: 'Debounce & Throttle',
    description: 'Implement debounce and throttle utility functions',
    difficulty: 'Medium',
    type: 'Utility',
    topics: ['Performance', 'Event handling', 'Timing'],
    functionName: 'debounce',
    instructions: `
Implement debounce and throttle functions for performance optimization.

**Debounce:** Delays function execution until after a specified delay has passed since the last time it was invoked.

**Throttle:** Ensures a function is called at most once in a specified time period.

**Requirements:**
1. Implement \`debounce(func, delay)\`
2. Implement \`throttle(func, delay)\`
3. Handle edge cases properly
4. Support immediate execution option for debounce
    `,
    starterCode: `// Implement debounce function
function debounce(func, delay, immediate = false) {
  // Your implementation here
}

// Implement throttle function  
function throttle(func, delay) {
  // Your implementation here
}

// Test helper function
let counter = 0;
function increment() {
  counter++;
  return counter;
}`,
    solution: `// Implement debounce function
function debounce(func, delay, immediate = false) {
  let timeoutId;
  
  return function(...args) {
    const callNow = immediate && !timeoutId;
    
    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
      timeoutId = null;
      if (!immediate) {
        func.apply(this, args);
      }
    }, delay);
    
    if (callNow) {
      func.apply(this, args);
    }
  };
}

// Implement throttle function  
function throttle(func, delay) {
  let lastCall = 0;
  
  return function(...args) {
    const now = Date.now();
    
    if (now - lastCall >= delay) {
      lastCall = now;
      return func.apply(this, args);
    }
  };
}

// Test helper function
let counter = 0;
function increment() {
  counter++;
  return counter;
}`,
    testCases: [
      {
        input: [function() { return 'debounced'; }, 100],
        expected: 'function',
        description: 'Debounce returns a function'
      }
    ]
  },
  {
    id: 'deep-clone',
    title: 'Deep Clone Object',
    description: 'Implement a deep clone function for objects and arrays',
    difficulty: 'Medium',
    type: 'Utility',
    topics: ['Objects', 'Recursion', 'Data structures'],
    functionName: 'deepClone',
    instructions: `
Implement a deep clone function that creates a complete copy of an object or array.

**Requirements:**
1. Handle nested objects and arrays
2. Handle primitive values
3. Handle circular references
4. Handle special objects (Date, RegExp, etc.)
5. Preserve property descriptors when possible

**Edge Cases:**
- Circular references should not cause infinite loops
- Functions should be handled appropriately
- null and undefined values
    `,
    starterCode: `function deepClone(obj, visited = new WeakMap()) {
  // Your implementation here
}`,
    solution: `function deepClone(obj, visited = new WeakMap()) {
  // Handle primitive types and null
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  // Handle circular references
  if (visited.has(obj)) {
    return visited.get(obj);
  }
  
  // Handle Date objects
  if (obj instanceof Date) {
    return new Date(obj.getTime());
  }
  
  // Handle RegExp objects
  if (obj instanceof RegExp) {
    return new RegExp(obj.source, obj.flags);
  }
  
  // Handle Arrays
  if (Array.isArray(obj)) {
    const clonedArray = [];
    visited.set(obj, clonedArray);
    
    for (let i = 0; i < obj.length; i++) {
      clonedArray[i] = deepClone(obj[i], visited);
    }
    
    return clonedArray;
  }
  
  // Handle Objects
  const clonedObj = {};
  visited.set(obj, clonedObj);
  
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key], visited);
    }
  }
  
  return clonedObj;
}`,
    testCases: [
      {
        input: [{ a: 1, b: { c: 2 } }],
        expected: { a: 1, b: { c: 2 } },
        description: 'Clone nested object'
      },
      {
        input: [[1, [2, 3], { a: 4 }]],
        expected: [1, [2, 3], { a: 4 }],
        description: 'Clone nested array with objects'
      },
      {
        input: [new Date('2023-01-01')],
        expected: new Date('2023-01-01'),
        description: 'Clone Date object'
      }
    ]
  },
  {
    id: 'flatten-array',
    title: 'Flatten Array',
    description: 'Implement a function to flatten nested arrays to any depth',
    difficulty: 'Easy',
    type: 'Array',
    topics: ['Arrays', 'Recursion', 'Data manipulation'],
    functionName: 'flattenArray',
    instructions: `
Implement a function that flattens a nested array to a specified depth or completely.

**Requirements:**
1. Handle arrays nested to any depth
2. Support optional depth parameter (default: Infinity)
3. Preserve non-array elements
4. Handle empty arrays

**Examples:**
- \`flattenArray([1, [2, 3], [4, [5]]])\` → \`[1, 2, 3, 4, 5]\`
- \`flattenArray([1, [2, [3]]], 1)\` → \`[1, 2, [3]]\`
    `,
    starterCode: `function flattenArray(arr, depth = Infinity) {
  // Your implementation here
}`,
    solution: `function flattenArray(arr, depth = Infinity) {
  if (depth === 0) {
    return arr.slice();
  }
  
  const result = [];
  
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      result.push(...flattenArray(arr[i], depth - 1));
    } else {
      result.push(arr[i]);
    }
  }
  
  return result;
}`,
    testCases: [
      {
        input: [[1, [2, 3], [4, [5]]]],
        expected: [1, 2, 3, 4, 5],
        description: 'Flatten nested array completely'
      },
      {
        input: [[1, [2, [3, [4]]]], 2],
        expected: [1, 2, 3, [4]],
        description: 'Flatten to specific depth'
      },
      {
        input: [[]],
        expected: [],
        description: 'Handle empty array'
      },
      {
        input: [[1, 2, 3]],
        expected: [1, 2, 3],
        description: 'Flatten single level array'
      }
    ]
  }
];