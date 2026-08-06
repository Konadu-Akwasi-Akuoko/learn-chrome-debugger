import type { Curriculum } from '../types/exercise';

export const curriculum: Curriculum = {
  title: 'PokeDebug',
  description: 'Learn Chrome DevTools by debugging Pokemon-themed applications. Master console, network, elements, and performance debugging through hands-on exercises.',
  parts: [
    {
      id: 1,
      title: 'Console Panel',
      description: 'Master the Console panel for logging, debugging, and JavaScript execution.',
      icon: '🖥️',
      coverage: 'deep',
      lessons: [
        {
          id: '1-1',
          partId: '1',
          title: 'Console Basics',
          slug: 'console-basics',
          order: 1,
          description: 'Learn console.log, warn, error, and table methods.',
          objectives: [
            'Use console.log for basic output',
            'Differentiate between log, warn, and error',
            'Display tabular data with console.table'
          ],
          theoryContent: '<h2>Introduction to Console</h2><p>The Console panel is your primary tool for JavaScript debugging. It displays messages from your code and allows you to execute JavaScript in the context of the page.</p><h3>Key Methods</h3><ul><li><code>console.log()</code> - General output</li><li><code>console.warn()</code> - Warning messages</li><li><code>console.error()</code> - Error messages</li><li><code>console.table()</code> - Display arrays/objects as tables</li></ul>',
          demoDescription: 'Explore different console methods and see their output styling.',
          exercise: {
            id: 'ex-1-1',
            title: 'Fix the Missing Pokemon Log',
            description: 'A Pokemon list is not displaying properly. Use console methods to debug.',
            objective: 'Identify why Pokemon data is not being logged correctly.',
            objectives: [
              'Open the Console panel',
              'Identify the logging error',
              'Fix the console.log statement'
            ],
            difficulty: 'beginner',
            bugId: 'bug-1-1',
            hints: [
              { id: 'h1', text: 'Check if the variable name matches what is being logged.', order: 1 },
              { id: 'h2', text: 'The data is in a variable called "pokemonList" not "pokemon".', order: 2 }
            ],
            solution: {
              explanation: 'The console.log was referencing an undefined variable. Changing it to the correct variable name fixes the issue.',
              steps: [
                'Open Console panel (Cmd/Ctrl + Shift + J)',
                'Notice the undefined output',
                'Change console.log(pokemon) to console.log(pokemonList)'
              ],
              codeSnippet: 'console.log(pokemonList);'
            }
          }
        },
        {
          id: '1-2',
          partId: '1',
          title: 'Console Filtering',
          slug: 'console-filtering',
          order: 2,
          description: 'Filter console output to find specific messages quickly.',
          objectives: [
            'Filter by log level',
            'Use text filters',
            'Filter by source'
          ],
          theoryContent: '<h2>Filtering Console Output</h2><p>When working with complex applications, the console can become cluttered. DevTools provides powerful filtering options.</p><h3>Filter Types</h3><ul><li>Log level filters (Errors, Warnings, Info)</li><li>Text search filters</li><li>Regex patterns</li></ul>',
          demoDescription: 'Practice filtering through a busy console with multiple message types.',
          exercise: {
            id: 'ex-1-2',
            title: 'Find the Error in the Noise',
            description: 'Too many logs are hiding an important error. Use filters to find it.',
            objective: 'Use console filters to locate a hidden error message.',
            objectives: [
              'Filter to show only errors',
              'Identify the error message',
              'Understand the error context'
            ],
            difficulty: 'beginner',
            bugId: 'bug-1-2',
            hints: [
              { id: 'h1', text: 'Click the filter dropdown and select "Errors".', order: 1 },
              { id: 'h2', text: 'Look for a TypeError related to undefined.', order: 2 }
            ],
            solution: {
              explanation: 'Using the error filter reveals a TypeError that was hidden among info logs.',
              steps: [
                'Click the log level dropdown',
                'Select "Errors" only',
                'Read the TypeError message'
              ]
            }
          }
        },
        {
          id: '1-3',
          partId: '1',
          title: 'Console Utilities',
          slug: 'console-utilities',
          order: 3,
          description: 'Use built-in console utilities like $_, $0, and copy().',
          objectives: [
            'Use $_ to access last result',
            'Use $0-$4 for element references',
            'Copy values with copy()'
          ],
          theoryContent: '<h2>Console Utilities</h2><p>DevTools provides special variables and functions that only work in the console.</p><h3>Special Variables</h3><ul><li><code>$_</code> - Last evaluated expression</li><li><code>$0</code> - Currently selected element</li><li><code>$1-$4</code> - Previously selected elements</li></ul><h3>Utility Functions</h3><ul><li><code>copy()</code> - Copy to clipboard</li><li><code>clear()</code> - Clear console</li></ul>',
          demoDescription: 'Experiment with console utilities to speed up your debugging workflow.',
          exercise: {
            id: 'ex-1-3',
            title: 'Extract Pokemon Data',
            description: 'Use console utilities to extract and copy Pokemon stats.',
            objective: 'Copy Pokemon data using console utilities.',
            objectives: [
              'Select an element in the DOM',
              'Access it via $0',
              'Extract and copy its data'
            ],
            difficulty: 'intermediate',
            bugId: 'bug-1-3',
            hints: [
              { id: 'h1', text: 'First select the Pokemon card element in Elements panel.', order: 1 },
              { id: 'h2', text: 'Use $0.dataset to access data attributes.', order: 2 },
              { id: 'h3', text: 'Use copy($0.dataset) to copy to clipboard.', order: 3 }
            ],
            solution: {
              explanation: 'Selecting an element and using $0 lets you quickly access and manipulate it in the console.',
              steps: [
                'Select the Pokemon card in Elements panel',
                'In Console, type $0.dataset',
                'Use copy($0.dataset) to copy the data'
              ],
              codeSnippet: 'copy($0.dataset)'
            }
          }
        }
      ]
    },
    {
      id: 2,
      title: 'Network Panel',
      description: 'Inspect network requests, responses, and debug API issues.',
      icon: '🌐',
      coverage: 'deep',
      lessons: [
        {
          id: '2-1',
          partId: '2',
          title: 'Network Basics',
          slug: 'network-basics',
          order: 1,
          description: 'Understand the Network panel interface and request lifecycle.',
          objectives: [
            'Read the network waterfall',
            'Understand request/response headers',
            'Identify request timing'
          ],
          theoryContent: '<h2>Network Panel Overview</h2><p>The Network panel shows all HTTP requests made by the page, including XHR, Fetch, images, scripts, and more.</p><h3>Key Areas</h3><ul><li>Request list and waterfall</li><li>Filters and search</li><li>Request details (Headers, Preview, Response)</li><li>Timing breakdown</li></ul>',
          demoDescription: 'Explore the Network panel while fetching Pokemon data from the API.',
          exercise: {
            id: 'ex-2-1',
            title: 'Debug the Failed Request',
            description: 'A Pokemon fetch is failing. Use the Network panel to diagnose.',
            objective: 'Find why the API request is returning an error.',
            objectives: [
              'Open Network panel',
              'Find the failed request',
              'Read the error response'
            ],
            difficulty: 'beginner',
            bugId: 'bug-2-1',
            hints: [
              { id: 'h1', text: 'Look for red requests in the Network panel.', order: 1 },
              { id: 'h2', text: 'Check the Response tab for error details.', order: 2 }
            ],
            solution: {
              explanation: 'The request was made to an invalid endpoint. The 404 status and response body reveal the issue.',
              steps: [
                'Open Network panel (Cmd/Ctrl + Shift + E)',
                'Find the red 404 request',
                'Check the URL - it has a typo'
              ]
            }
          }
        },
        {
          id: '2-2',
          partId: '2',
          title: 'Request Filtering',
          slug: 'request-filtering',
          order: 2,
          description: 'Filter network requests by type, status, and custom criteria.',
          objectives: [
            'Filter by request type (XHR, Fetch, etc.)',
            'Filter by status code',
            'Use custom filter expressions'
          ],
          theoryContent: '<h2>Filtering Network Requests</h2><p>With many requests, filtering helps you focus on what matters.</p><h3>Filter Types</h3><ul><li>Type filters: XHR, JS, CSS, Img, etc.</li><li>Status filters: status-code:404</li><li>Domain filters: domain:pokeapi.co</li></ul>',
          demoDescription: 'Practice filtering through multiple API calls and asset requests.',
          exercise: {
            id: 'ex-2-2',
            title: 'Find the Slow Request',
            description: 'One API call is taking too long. Filter to find it.',
            objective: 'Identify the slow API request causing page delays.',
            objectives: [
              'Filter to XHR/Fetch requests',
              'Sort by time',
              'Identify the slow request'
            ],
            difficulty: 'intermediate',
            bugId: 'bug-2-2',
            hints: [
              { id: 'h1', text: 'Click the "Time" column header to sort by duration.', order: 1 },
              { id: 'h2', text: 'Look for requests taking over 2 seconds.', order: 2 }
            ],
            solution: {
              explanation: 'Sorting by time reveals a request that takes much longer than others due to a missing cache.',
              steps: [
                'Click "Fetch/XHR" filter',
                'Click "Time" column to sort descending',
                'The longest request is the culprit'
              ]
            }
          }
        }
      ]
    },
    {
      id: 3,
      title: 'Elements Panel',
      description: 'Inspect and modify the DOM and CSS in real-time.',
      icon: '🎨',
      coverage: 'deep',
      lessons: [
        {
          id: '3-1',
          partId: '3',
          title: 'DOM Inspection',
          slug: 'dom-inspection',
          order: 1,
          description: 'Navigate and inspect the DOM tree structure.',
          objectives: [
            'Select elements in the DOM',
            'Use the element picker',
            'Navigate parent/child relationships'
          ],
          theoryContent: '<h2>DOM Inspection</h2><p>The Elements panel shows the live DOM tree. Changes you make here are reflected immediately on the page.</p><h3>Selection Methods</h3><ul><li>Element picker tool</li><li>Right-click → Inspect</li><li>Search (Cmd/Ctrl + F)</li></ul>',
          demoDescription: 'Practice selecting and inspecting Pokemon card elements.',
          exercise: {
            id: 'ex-3-1',
            title: 'Find the Hidden Element',
            description: 'A Pokemon card is not visible. Find why in the DOM.',
            objective: 'Locate and fix the visibility issue.',
            objectives: [
              'Search for the element in DOM',
              'Identify the hiding CSS',
              'Toggle the style off'
            ],
            difficulty: 'beginner',
            bugId: 'bug-3-1',
            hints: [
              { id: 'h1', text: 'Use Cmd/Ctrl + F to search for the Pokemon name.', order: 1 },
              { id: 'h2', text: 'Check for display: none or visibility: hidden.', order: 2 }
            ],
            solution: {
              explanation: 'The element has display: none applied. Unchecking this style reveals it.',
              steps: [
                'Search for the element',
                'Look at Styles panel',
                'Uncheck display: none'
              ]
            }
          }
        }
      ]
    },
    {
      id: 4,
      title: 'Sources Panel',
      description: 'Debug JavaScript with breakpoints and step-through debugging.',
      icon: '🐛',
      coverage: 'deep',
      lessons: [
        {
          id: '4-1',
          partId: '4',
          title: 'Breakpoints',
          slug: 'breakpoints',
          order: 1,
          description: 'Set and manage breakpoints to pause code execution.',
          objectives: [
            'Set line breakpoints',
            'Use conditional breakpoints',
            'Manage breakpoint list'
          ],
          theoryContent: '<h2>Breakpoints</h2><p>Breakpoints pause code execution at specific lines, letting you inspect the current state.</p><h3>Breakpoint Types</h3><ul><li>Line breakpoints</li><li>Conditional breakpoints</li><li>Logpoints</li><li>DOM breakpoints</li></ul>',
          demoDescription: 'Practice setting breakpoints in Pokemon data processing code.',
          exercise: {
            id: 'ex-4-1',
            title: 'Debug the Loop',
            description: 'A loop is processing Pokemon incorrectly. Use breakpoints to find the bug.',
            objective: 'Use breakpoints to identify the loop logic error.',
            objectives: [
              'Set a breakpoint inside the loop',
              'Step through iterations',
              'Identify the off-by-one error'
            ],
            difficulty: 'intermediate',
            bugId: 'bug-4-1',
            hints: [
              { id: 'h1', text: 'Set a breakpoint on the line inside the for loop.', order: 1 },
              { id: 'h2', text: 'Watch the loop counter variable.', order: 2 },
              { id: 'h3', text: 'Notice it starts at 1 instead of 0.', order: 3 }
            ],
            solution: {
              explanation: 'The loop starts at index 1, skipping the first Pokemon.',
              steps: [
                'Set breakpoint in the loop',
                'Watch the i variable',
                'Change for(let i = 1...) to for(let i = 0...)'
              ],
              codeSnippet: 'for (let i = 0; i < pokemon.length; i++)'
            }
          }
        }
      ]
    },
    {
      id: 5,
      title: 'Performance Panel',
      description: 'Analyze runtime performance and identify bottlenecks.',
      icon: '⚡',
      coverage: 'deep',
      lessons: [
        {
          id: '5-1',
          partId: '5',
          title: 'Performance Recording',
          slug: 'performance-recording',
          order: 1,
          description: 'Record and analyze performance profiles.',
          objectives: [
            'Start and stop recording',
            'Read the flame chart',
            'Identify long tasks'
          ],
          theoryContent: '<h2>Performance Recording</h2><p>The Performance panel captures everything happening during a time period - JS execution, rendering, painting, and more.</p>',
          demoDescription: 'Record performance while loading a Pokemon list.',
          exercise: {
            id: 'ex-5-1',
            title: 'Find the Performance Bottleneck',
            description: 'The Pokemon list loads slowly. Profile to find why.',
            objective: 'Identify the function causing slow performance.',
            objectives: [
              'Record page load',
              'Find long tasks in flame chart',
              'Identify the slow function'
            ],
            difficulty: 'advanced',
            bugId: 'bug-5-1',
            hints: [
              { id: 'h1', text: 'Look for long yellow bars in the Main thread.', order: 1 },
              { id: 'h2', text: 'Click on the long task to see function details.', order: 2 }
            ],
            solution: {
              explanation: 'A synchronous operation is blocking the main thread during data processing.',
              steps: [
                'Record during page load',
                'Find the long task',
                'The slow function is doing sync work that should be async'
              ]
            }
          }
        }
      ]
    },
    {
      id: 6,
      title: 'Application Panel',
      description: 'Manage storage, cookies, and service workers.',
      icon: '💾',
      coverage: 'light',
      lessons: [
        {
          id: '6-1',
          partId: '6',
          title: 'Storage Overview',
          slug: 'storage-overview',
          order: 1,
          description: 'Explore localStorage, sessionStorage, and IndexedDB.',
          objectives: [
            'View and edit localStorage',
            'Clear storage',
            'Understand storage limits'
          ],
          theoryContent: '<h2>Web Storage</h2><p>The Application panel lets you inspect and modify client-side storage.</p>',
          demoDescription: 'Explore how Pokemon favorites are stored locally.',
          exercise: {
            id: 'ex-6-1',
            title: 'Fix Corrupted Storage',
            description: 'Favorites are not loading. Debug the localStorage data.',
            objective: 'Identify and fix corrupted localStorage data.',
            objectives: [
              'Open Application panel',
              'Find localStorage data',
              'Identify the JSON error'
            ],
            difficulty: 'beginner',
            bugId: 'bug-6-1',
            hints: [
              { id: 'h1', text: 'Look at the value stored under "favorites" key.', order: 1 },
              { id: 'h2', text: 'The JSON is malformed - check for missing brackets.', order: 2 }
            ],
            solution: {
              explanation: 'The stored JSON was corrupted. Fixing or clearing it resolves the issue.',
              steps: [
                'Go to Application > Local Storage',
                'Find the "favorites" key',
                'Fix the JSON or delete the entry'
              ]
            }
          }
        }
      ]
    },
    {
      id: 7,
      title: 'Memory Panel',
      description: 'Detect memory leaks and optimize memory usage.',
      icon: '🧠',
      coverage: 'light',
      lessons: [
        {
          id: '7-1',
          partId: '7',
          title: 'Heap Snapshots',
          slug: 'heap-snapshots',
          order: 1,
          description: 'Take and compare heap snapshots to find memory leaks.',
          objectives: [
            'Take a heap snapshot',
            'Compare snapshots',
            'Find retained objects'
          ],
          theoryContent: '<h2>Heap Snapshots</h2><p>Heap snapshots show all objects in memory at a point in time.</p>',
          demoDescription: 'Take snapshots while adding Pokemon to a team.',
          exercise: {
            id: 'ex-7-1',
            title: 'Find the Memory Leak',
            description: 'Memory grows unbounded when navigating. Find the leak.',
            objective: 'Identify objects not being garbage collected.',
            objectives: [
              'Take initial snapshot',
              'Perform leaking action',
              'Take second snapshot and compare'
            ],
            difficulty: 'advanced',
            bugId: 'bug-7-1',
            hints: [
              { id: 'h1', text: 'Take a snapshot, navigate, take another snapshot.', order: 1 },
              { id: 'h2', text: 'Look at "Objects allocated between Snapshot 1 and 2".', order: 2 }
            ],
            solution: {
              explanation: 'Event listeners were not being removed on component unmount.',
              steps: [
                'Compare snapshots',
                'Find growing arrays/listeners',
                'Add cleanup in unmount lifecycle'
              ]
            }
          }
        }
      ]
    }
  ]
};
