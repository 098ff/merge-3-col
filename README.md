# TypeScript Merge Project

## Setup Instructions

1. **Clone the Repository**: Clone `git clone https://github.com/098ff/merge-3-col.git` and `cd merge-3-col` the repository to your local machine.
2. **Install Dependencies**: Run `npm install` to install the necessary dependencies.
3. **Compile TypeScript**: Run `npm run build` to compile the TypeScript files.
4. **Run the Code**: Execute `node dist/index.js` to complie JavaScript code using Node.js.
5. **Run Unit Tests**: Use `npm run test` to run the unit tests with Jest.

## Tech Stack
**TypeScript**: For type-safe code.
**Node.js**: The runtime environment.
**Jest**: For unit testing.

## Project Structure

```
typescript-merge-project
├── src
│   ├── helper.ts
│   ├── index.ts (main)
│   └── merge.ts
├── tests
│   └── merge.test.ts
├── .gitignore
├── jest.config.js
├── package.json
├── README.md
└── tsconfig.json
```

## Functionality

The project implements a function `merge` that takes three arrays of integers as parameters:

- `collection_1`: A sorted array in ascending order.
- `collection_2`: A sorted array in ascending order.
- `collection_3`: A sorted array in descending order.

The function merges these arrays into a single sorted array in ascending order without using any sort function.

## Example Usage

### Using the Interactive CLI

Run the program to input collections via terminal:
```bash
npm run build
node dist/index.js
```

**Example interaction:**
```
Enter non-negative integer for each collection with space between
Ex. 1 2 3
Input for collection_1 (min to max): 1 2 3
Input for collection_2 (min to max): 3 4 5
Input for collection_3 (max to min): 3 2 1
Merged Result:
[
  1, 1, 2, 2, 3,
  3, 3, 4, 5
]
```

## Testing

Unit tests are located in `src/tests/merge.test.ts`.

### Test Coverage

**Valid Input Cases (TC1-TC8):**
- Basic 3-array merging
- Empty arrays (all or individual collections)
- Single element arrays
- Different array lengths
- Duplicate values

**Validation Cases (TC9-TC14):**
- Negative numbers in any collection → Returns `[]`
- Collection_1 not sorted ascending → Returns `[]`
- Collection_2 not sorted ascending → Returns `[]`
- Collection_3 not sorted descending → Returns `[]`

## TypeScript Configuration

The `tsconfig.json` is configured for strict type safety and Node.js compatibility:

**Strict Type Checking:**
- `strict: true` - Maximum type safety enabled
- `noUncheckedIndexedAccess: true` - Safe array access

**Module Configuration:**
- `module: "commonjs"` - Node.js compatible module system
- `target: "ES2020"` - Modern JavaScript features
- `moduleResolution: "node"` - Standard Node.js resolution

**Development Features:**
- `esModuleInterop: true` - Seamless ES/CommonJS interop
- `skipLibCheck: true` - Faster compilation

**Testing Support:**
- Jest type definitions included
- Test files excluded from compilation

## Dependencies

### Development Dependencies

All dependencies are development-only (Since our program is just simple logic without external lib):
```json
{
  "typescript": "^5.9.3",      // TypeScript compiler
  "jest": "^30.2.0",           // Testing framework
  "ts-jest": "^29.4.5",        // TypeScript for Jest
  "@types/node": "^24.7.2",    // Node.js type definitions
  "@types/jest": "^30.0.0",    // Jest type definitions
  "ts-node": "^10.9.2"         // TypeScript execution engine
}
```