# Chrome Debugger Curriculum for Next.js and Nuxt.js

## Part 1: Sources Panel Overview

### 1.1 Accessing the Sources Panel
- Opening Sources panel (Ctrl+Shift+I / Cmd+Option+I → Sources tab)
- Keyboard shortcut to Sources (Ctrl+Shift+P → "Show Sources")
- Sources panel layout and regions

### 1.2 File Navigator Pane
- Page tab (files loaded by the page)
- Filesystem tab (local project files)
- Overrides tab (local file overrides)
- Content scripts tab (browser extensions)
- Snippets tab (reusable code snippets)

### 1.3 File Tree Navigation
- Expanding and collapsing directories
- Searching files (Ctrl+P / Cmd+P)
- Filtering by filename
- webpack:// paths in bundled applications
- webpack://_N_E/./ paths in Next.js
- webpack://{application-name}/./ paths

### 1.4 Code Editor Pane
- Syntax highlighting
- Line numbers and gutter
- Code folding
- Minimap navigation
- Go to line (Ctrl+G / Cmd+G)
- Find and replace (Ctrl+F / Cmd+F)
- Find in all files (Ctrl+Shift+F / Cmd+Shift+F)

### 1.5 Pretty Print
- Formatting minified code ({ } button)
- When to use pretty print
- Limitations of pretty print
- Debugging formatted vs original code

### 1.6 Debugging Pane Sections
- Watch section
- Breakpoints section
- Scope section
- Call Stack section
- XHR/fetch Breakpoints section
- DOM Breakpoints section
- Global Listeners section
- Event Listener Breakpoints section
- CSP Violation Breakpoints section

---

## Part 2: Breakpoints Fundamentals

### 2.1 Understanding Breakpoints
- What breakpoints are
- How breakpoints pause execution
- Breakpoint indicators in the gutter
- Blue icon (active line-of-code breakpoint)
- Orange icon (conditional breakpoint)
- Red icon (logpoint)

### 2.2 Line-of-Code Breakpoints
- Click gutter to add breakpoint
- Right-click gutter for breakpoint options
- Breakpoint on specific line
- Multiple breakpoints in a file
- Breakpoints across multiple files

### 2.3 Adding Breakpoints via Keyboard
- F9 to toggle breakpoint on current line
- Ctrl+B / Cmd+B alternatives

### 2.4 Conditional Breakpoints
- Right-click → Add conditional breakpoint
- Writing condition expressions
- Using variables in conditions
- Comparison operators in conditions
- Logical operators (&&, ||)
- Conditional breakpoints for loops (i === 5)
- Conditional breakpoints for specific values

### 2.5 Logpoints
- Right-click → Add logpoint
- Logging without pausing execution
- Using expressions in logpoints
- String interpolation in logpoints
- Logpoints vs console.log() statements
- When to use logpoints

### 2.6 "Never Pause Here" Breakpoints
- Right-click → Never pause here
- Skipping noisy breakpoints
- Ignoring specific lines
- Orange indicator for never-pause

### 2.7 Managing Breakpoints
- Enabling/disabling individual breakpoints
- Checkbox toggle in Breakpoints pane
- Disabling all breakpoints (Ctrl+F8)
- Removing breakpoints (right-click → Remove)
- Remove all breakpoints
- Breakpoints pane overview
- Jumping to breakpoint location

### 2.8 Breakpoints Persistence
- Breakpoints saved across sessions
- Breakpoints and page refresh
- Clearing breakpoints on file change

---

## Part 3: Advanced Breakpoint Types

### 3.1 DOM Breakpoints
- Right-click element → Break on
- Subtree modifications breakpoint
- Attribute modifications breakpoint
- Node removal breakpoint
- DOM Breakpoints pane management
- Finding code that modifies DOM

### 3.2 XHR/Fetch Breakpoints
- Adding XHR breakpoints
- URL contains filter
- Breaking on any XHR/fetch
- Breaking on specific endpoints
- Debugging API calls
- XHR/fetch Breakpoints pane

### 3.3 Event Listener Breakpoints
- Event Listener Breakpoints section
- Categories of events (Mouse, Keyboard, etc.)
- Expanding event categories
- Specific event selection (click, keydown, etc.)
- Animation events
- Clipboard events
- Control events
- DOM Mutation events
- Device events
- Drag/drop events
- Load events
- Media events
- Mouse events
- Keyboard events
- Pointer events
- Script events
- Timer events
- Touch events
- Window events
- Worker events

### 3.4 Exception Breakpoints
- Pause on exceptions toggle
- Pause on uncaught exceptions
- Pause on caught exceptions
- Exception breakpoint icon
- Debugging error handling
- Try-catch block debugging

### 3.5 CSP Violation Breakpoints
- Content Security Policy violations
- Sink violations
- Policy violations
- Trusted Types debugging

### 3.6 The debugger Statement
- Adding debugger; in code
- When debugger statement executes
- Conditional debugger statements
- debugger in development vs production
- Removing debugger statements

---

## Part 4: Stepping Through Code

### 4.1 Execution Control Buttons
- Resume/Pause button location
- Step controls toolbar
- Keyboard shortcuts overview

### 4.2 Resume Script Execution (F8)
- Continue to next breakpoint
- Resume when no more breakpoints
- Long resume (hold button)
- Resume and skip breakpoints

### 4.3 Step Over (F10)
- Execute current line
- Skip function internals
- Move to next line
- When to use step over

### 4.4 Step Into (F11)
- Enter function calls
- Dive into function implementation
- Following execution flow
- When to use step into

### 4.5 Step Out (Shift+F11)
- Exit current function
- Return to calling function
- Escape deeply nested calls
- When to use step out

### 4.6 Step (F9)
- Step to next statement
- Handling async code
- Difference from step over
- Async-aware stepping

### 4.7 Restart Frame
- Right-click call stack frame → Restart frame
- Re-execute from function start
- Limitations of restart frame
- When restart frame helps

### 4.8 Run to Cursor
- Right-click → Continue to here
- Skip multiple lines
- Quick navigation during debugging

### 4.9 Force Script Execution
- Holding step buttons
- Skipping breakpoints temporarily

---

## Part 5: Call Stack and Scope

### 5.1 Reading the Call Stack
- Call Stack pane location
- Understanding stack frames
- Current frame indication
- Anonymous functions in stack
- Async call chains

### 5.2 Navigating Stack Frames
- Clicking frames to navigate
- Viewing different execution contexts
- Variable values per frame
- Source code per frame

### 5.3 Async Stack Traces
- Enabling async stack traces
- setTimeout chains
- Promise chains
- async/await traces
- Event handler origins

### 5.4 Blackboxing Scripts
- Right-click → Add script to ignore list
- Blackboxing third-party libraries
- Blackboxing node_modules
- Settings → Ignore List
- Pattern-based ignoring
- Stepping through blackboxed code

### 5.5 Scope Pane
- Local scope variables
- Closure scope variables
- Script scope variables
- Global scope variables
- Block scope variables

### 5.6 Inspecting Variables
- Expanding objects
- Viewing arrays
- Primitive values display
- Function inspection
- Prototype chain viewing

### 5.7 Editing Variable Values
- Double-click to edit
- Changing primitive values
- Modifying object properties
- Testing different values
- Limitations of editing

### 5.8 This Keyword
- this in scope pane
- Context binding visualization
- Arrow function this behavior

---

## Part 6: Watch Expressions

### 6.1 Watch Pane Overview
- Watch pane location
- Purpose of watch expressions
- Watch vs Scope pane

### 6.2 Adding Watch Expressions
- Click "+" to add expression
- Type expression and Enter
- Watch any valid JavaScript
- Multiple watch expressions

### 6.3 Expression Types
- Simple variables
- Object properties (obj.property)
- Array access (arr[0])
- Function calls
- Complex expressions
- Ternary operations
- typeof expressions

### 6.4 Evaluating During Pause
- Watch values update on pause
- Real-time value changes
- Undefined vs not available
- Error handling in watch

### 6.5 Managing Watch Expressions
- Removing expressions
- Editing expressions
- Reordering expressions
- Collapsing object values

### 6.6 Console Integration
- Evaluating in console while paused
- Console access to scope variables
- Testing fixes in console
- Copy values from console

---

## Part 7: Async Debugging

### 7.1 Understanding Async in JavaScript
- Event loop basics
- Microtasks vs macrotasks
- Callback patterns
- Promise patterns
- async/await patterns

### 7.2 Async Stack Traces
- Enabling async debugging
- Tracing async origins
- Complete call history
- Async frames in call stack

### 7.3 Promise Debugging
- Breaking on Promise creation
- Breaking on Promise resolution
- Breaking on Promise rejection
- Pending promise inspection
- Promise chain following

### 7.4 setTimeout/setInterval Debugging
- Timer event breakpoints
- Breaking on timer callbacks
- Tracing timer origins
- Clearing timers during debug

### 7.5 async/await Debugging
- Stepping through async functions
- await pause points
- Return value inspection
- Error handling in async

### 7.6 Event Handler Debugging
- Event listener breakpoints
- Event object inspection
- Event propagation tracing
- Handler execution order

---

## Part 8: Snippets

### 8.1 Snippets Overview
- What snippets are
- Snippets vs Console
- Snippets persistence
- Use cases for snippets

### 8.2 Creating Snippets
- Sources → Snippets tab
- New snippet button
- Naming snippets
- Writing snippet code

### 8.3 Snippet Editor Features
- Multi-line editing
- Syntax highlighting
- Code completion
- Saving snippets (Ctrl+S)

### 8.4 Running Snippets
- Right-click → Run
- Ctrl+Enter to run
- Command menu → Run snippet
- Running on any page

### 8.5 Useful Debugging Snippets
- DOM element highlighter
- Performance timing logger
- Local storage inspector
- Cookie manager
- Event listener lister
- Memory usage monitor

### 8.6 Snippet Management
- Renaming snippets
- Deleting snippets
- Organizing snippets
- Exporting snippet code

---

## Part 9: Workspaces (Filesystem)

### 9.1 Understanding Workspaces
- Local file system access
- Persistent editing
- Live editing concept
- DevTools as IDE

### 9.2 Setting Up Workspaces
- Sources → Filesystem tab
- Add folder to workspace
- Granting file access permission
- Folder structure in DevTools

### 9.3 File Mapping
- Automatic mapping detection
- Manual source mapping
- Network to filesystem mapping
- Green dot indicator (mapped files)

### 9.4 Live Editing CSS
- Edit CSS in Styles pane
- Changes save to disk
- Immediate visual feedback
- CSS file synchronization

### 9.5 Live Editing JavaScript
- Edit JS in Sources panel
- Ctrl+S to save
- Page behavior updates
- Limitations of JS live edit
- When refresh is required

### 9.6 Live Editing HTML
- Editing HTML files
- DOM vs source file
- Saving HTML changes
- Partial update limitations

### 9.7 Workspace with Source Maps
- Mapping to original sources
- Editing TypeScript/JSX
- Build tool integration
- Webpack workspace setup

### 9.8 Changes Tracking
- Changes panel
- Viewing modifications
- Reverting changes
- Diff view

### 9.9 Persistence Configuration
- DevTools settings
- Enable local overrides
- Override folder setup
- Network override vs workspace

---

## Part 10: Source Maps Fundamentals

### 10.1 What Are Source Maps
- Mapping compiled to original code
- Why source maps exist
- Minification problem
- Transpilation problem
- Bundling problem

### 10.2 Source Map File Structure
- .map file format
- JSON structure
- version field
- sources array
- sourcesContent array
- mappings string (VLQ encoded)
- names array

### 10.3 sourceMappingURL Comment
- Inline comment format
- //# sourceMappingURL=file.js.map
- /*# sourceMappingURL=file.css.map */
- Data URL source maps
- External source map files

### 10.4 How Browsers Use Source Maps
- Automatic detection
- Loading source maps
- Mapping error locations
- Mapping breakpoint locations

### 10.5 Source Map Security
- Exposing original source
- Production considerations
- Hidden source maps
- Source map access control

---

## Part 11: Source Maps in DevTools

### 11.1 Enabling Source Maps
- DevTools Settings
- Preferences → Sources
- Enable JavaScript source maps
- Enable CSS source maps

### 11.2 Authored vs Deployed View
- File tree organization
- Authored folder
- Deployed folder
- Switching between views

### 11.3 Debugging with Source Maps
- Setting breakpoints in original code
- Viewing original source
- Variable names (original vs minified)
- Stack traces with original names

### 11.4 Source Map Indicators
- Mapped file indicators
- Source map loading status
- Missing source map warnings
- Invalid source map errors

### 11.5 Source Map Troubleshooting
- Source map not loading
- Incorrect mappings
- Missing source content
- CORS issues with source maps

---

## Part 12: Webpack Source Map Configuration

### 12.1 devtool Option Overview
- webpack.config.js devtool property
- Build speed vs quality tradeoffs
- Development vs production settings

### 12.2 Source Map Variants

#### eval
- Fastest build
- Generated code only
- No source map file
- Development only

#### eval-source-map
- Slower build
- Original source
- Inline source map
- Good for development

#### eval-cheap-source-map
- Faster than eval-source-map
- Line-only mapping (no columns)
- Transformed code

#### eval-cheap-module-source-map
- Line-only mapping
- Original source from loaders
- Good development balance

#### source-map
- Separate .map file
- Full quality mapping
- Slowest build
- Production ready

#### cheap-source-map
- Line-only mapping
- Separate file
- Faster than source-map

#### cheap-module-source-map
- Line-only with loader support
- Separate file
- Development recommended

#### inline-source-map
- Source map in bundle
- No separate file
- Larger bundle size

#### hidden-source-map
- Separate .map file
- No sourceMappingURL comment
- Production error tracking

#### nosources-source-map
- Maps without source content
- Hides original code
- Stack traces only

### 12.3 devtool Comparison Table
- Build speed comparison
- Rebuild speed comparison
- Quality comparison
- Production suitability

### 12.4 devtoolModuleFilenameTemplate
- Custom source paths
- Fixing workspace mapping
- webpack:// protocol
- file:// protocol for workspaces

### 12.5 SourceMapDevToolPlugin
- Fine-grained control
- Filename patterns
- Include/exclude patterns
- Public path configuration

---

## Part 13: Source Maps for Next.js

### 13.1 Next.js Default Behavior
- Development source maps (automatic)
- Production source maps (disabled by default)
- Turbopack source maps

### 13.2 Enabling Production Source Maps
- next.config.js configuration
- productionBrowserSourceMaps: true
- Server-side source maps

### 13.3 Custom Webpack Configuration
- webpack function in next.config.js
- Overriding devtool
- Custom source map plugins

### 13.4 Source Map Path Configuration
- webpack://_N_E/ prefix
- sourceMapPathOverrides in VS Code
- Workspace mapping for Next.js

### 13.5 Debugging Next.js Client Code
- Browser DevTools setup
- Finding client bundles
- Setting breakpoints
- React component debugging

### 13.6 Debugging Next.js Server Code
- --inspect flag
- NODE_OPTIONS='--inspect'
- chrome://inspect connection
- Server-side breakpoints

### 13.7 VS Code launch.json for Next.js
- Full-stack configuration
- Server attach configuration
- Chrome debug configuration
- Compound configurations

### 13.8 Source Maps in Monorepos
- Path resolution issues
- sourceMapPathOverrides setup
- Workspace folder mapping

---

## Part 14: Source Maps for Nuxt.js

### 14.1 Nuxt.js Default Behavior
- Development source maps
- Vite bundler defaults
- Production defaults

### 14.2 Vite Source Map Configuration
- vite.build.sourcemap option
- true / false / 'inline' / 'hidden'
- nuxt.config.ts vite configuration

### 14.3 Nuxt Config Options
- sourcemap configuration
- Server source maps
- Client source maps

### 14.4 Debugging Nuxt.js Client Code
- Vue DevTools integration
- Browser DevTools setup
- Component source mapping
- Template debugging

### 14.5 Debugging Nuxt.js Server Code
- NODE_OPTIONS='--inspect' nuxi dev
- Chrome DevTools connection
- Node.js icon in Chrome
- Server breakpoints

### 14.6 VS Code launch.json for Nuxt.js
- Client debug configuration
- Server debug configuration
- Fullstack compound configuration
- webRoot configuration

### 14.7 JetBrains IDE Configuration
- nuxt.run.xml setup
- WebStorm debugging
- IntelliJ IDEA debugging

### 14.8 Nitro Server Debugging
- API routes debugging
- Server middleware debugging
- Nitro source maps

---

## Part 15: Workspaces with Frameworks

### 15.1 Workspace Setup for Next.js
- Adding project folder
- Source map path resolution
- File mapping verification
- Green dot confirmation

### 15.2 Workspace Setup for Nuxt.js
- Adding project folder
- Vite source map compatibility
- Vue SFC mapping
- Component file editing

### 15.3 Editing React Components
- JSX file editing
- Component hot reload
- State preservation
- Edit limitations

### 15.4 Editing Vue Components
- SFC editing considerations
- Template section editing
- Script section editing
- Style section editing

### 15.5 Editing TypeScript Files
- TypeScript to JavaScript mapping
- Type information loss
- tsconfig.json source maps
- Declaration file handling

### 15.6 Webpack Dev Server Integration
- Hot Module Replacement
- Workspace + HMR workflow
- Edit → Save → Auto-refresh
- Preserving application state

### 15.7 Vite Integration
- Vite HMR behavior
- Workspace compatibility
- Fast refresh with edits

### 15.8 Troubleshooting Workspace Issues
- File not mapping
- Changes not persisting
- Source map mismatch
- Permission errors

---

## Part 16: Debugging Workflows

### 16.1 Bug Reproduction Workflow
- Reproduce consistently
- Identify entry point
- Set strategic breakpoints
- Narrow down location

### 16.2 Data Flow Debugging
- Track variable through functions
- Watch expressions setup
- Conditional breakpoints for values
- Console logging checkpoints

### 16.3 Event-Driven Debugging
- Event listener breakpoints
- Trace event origin
- Handler inspection
- Event object analysis

### 16.4 API Response Debugging
- XHR breakpoints setup
- Response inspection
- Error handling verification
- Network + Sources correlation

### 16.5 State Management Debugging
- Breaking on state changes
- Redux/Pinia integration
- State diff comparison
- Action tracing

### 16.6 Performance Debugging
- Identify slow functions
- Profiler + breakpoints
- Execution time measurement
- Bottleneck isolation

### 16.7 Memory Leak Debugging
- Heap snapshot workflow
- Detached DOM finding
- Reference chain tracing
- Cleanup verification

---

## Part 17: Advanced Techniques

### 17.1 Debugging Minified Code
- Pretty print first
- Source map availability
- Identifier mapping
- Scope reconstruction

### 17.2 Debugging Third-Party Code
- When to debug libraries
- Source map availability
- Blackboxing strategy
- Strategic breakpoints

### 17.3 Debugging Race Conditions
- Multiple breakpoints
- Execution order verification
- Async timing issues
- Promise race debugging

### 17.4 Debugging Memory Issues
- Heap snapshot comparison
- Allocation timeline
- Retained object tracing
- Closure inspection

### 17.5 Remote Debugging
- --inspect=0.0.0.0 flag
- SSH tunneling
- Docker container debugging
- Cloud environment debugging

### 17.6 Debugging Production Issues
- Hidden source maps
- Error stack trace mapping
- Reproducing with source maps
- Error monitoring integration

### 17.7 Debugging SSR/Hydration
- Server vs client code
- Hydration mismatch
- State serialization issues
- Two-pass debugging

### 17.8 Debugging Build Output
- Inspecting bundles
- Chunk analysis
- Dead code verification
- Tree shaking validation

---

## Part 18: Keyboard Shortcuts Reference

### 18.1 General Shortcuts
- Open DevTools: F12 / Ctrl+Shift+I / Cmd+Option+I
- Open Sources panel: Ctrl+Shift+P → "Sources"
- Command menu: Ctrl+Shift+P / Cmd+Shift+P

### 18.2 File Navigation
- Open file: Ctrl+P / Cmd+P
- Go to line: Ctrl+G / Cmd+G
- Go to function: Ctrl+Shift+O / Cmd+Shift+O
- Find in file: Ctrl+F / Cmd+F
- Find in all files: Ctrl+Shift+F / Cmd+Shift+F

### 18.3 Debugging Controls
- Resume/Pause: F8 / Ctrl+\
- Step over: F10 / Ctrl+'
- Step into: F11 / Ctrl+;
- Step out: Shift+F11 / Ctrl+Shift+;
- Step: F9
- Toggle breakpoint: F9 / Ctrl+B
- Disable all breakpoints: Ctrl+F8

### 18.4 Editing Shortcuts
- Save: Ctrl+S / Cmd+S
- Undo: Ctrl+Z / Cmd+Z
- Redo: Ctrl+Y / Cmd+Shift+Z
- Find and replace: Ctrl+H / Cmd+Option+F

### 18.5 Breakpoint Shortcuts
- Toggle breakpoint: Click line number
- Conditional breakpoint: Right-click line number
- Edit breakpoint: Right-click existing breakpoint
- Disable breakpoint: Ctrl+Click breakpoint

---

## Part 19: Common Issues and Solutions

### 19.1 Breakpoints Not Hitting
- Source map issues
- Code not executing
- Cached old version
- Wrong file/line mapping

### 19.2 Source Map Not Loading
- CORS restrictions
- Missing .map file
- Incorrect sourceMappingURL
- Server not serving .map files

### 19.3 Variables Showing as Undefined
- Minification name mangling
- Scope issues
- Timing issues
- Source map quality

### 19.4 Stepping Jumps Unexpectedly
- Minified code stepping
- Source map quality
- Async code boundaries
- Inlined functions

### 19.5 Workspace Not Saving
- Permission denied
- File mapping issues
- Read-only file system
- Path mismatch

### 19.6 Wrong Source Displayed
- Multiple source maps
- Cached source maps
- Version mismatch
- Build artifacts

### 19.7 Performance During Debugging
- Too many breakpoints
- Complex watch expressions
- Large scope objects
- Memory pressure

---

## Part 20: Best Practices

### 20.1 Breakpoint Strategy
- Start with strategic breakpoints
- Narrow down with additional breakpoints
- Use conditional breakpoints for loops
- Remove breakpoints after debugging
- Use logpoints for monitoring

### 20.2 Source Map Management
- Always enable in development
- Consider security in production
- Use appropriate devtool setting
- Test source map quality

### 20.3 Workspace Workflow
- Set up workspace early
- Verify file mapping
- Use with version control
- Commit changes properly

### 20.4 Performance Considerations
- Limit watch expressions
- Disable unneeded breakpoints
- Clear console periodically
- Close unused DevTools panels

### 20.5 Team Debugging
- Share launch.json configurations
- Document debugging setup
- Consistent source map settings
- Standard breakpoint locations

### 20.6 Debugging Mindset
- Reproduce before debugging
- Question assumptions
- Use binary search approach
- Take notes during debugging
- Verify fixes thoroughly
