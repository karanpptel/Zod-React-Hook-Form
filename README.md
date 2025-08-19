# Zod Learning App

A simple Vite + TypeScript application for learning Zod schema validation.

## What is Zod?

Zod is a TypeScript-first schema validation library with static type inference. It allows you to:
- Define schemas for data validation
- Get TypeScript types automatically from your schemas
- Validate data at runtime with detailed error messages
- Parse and transform data safely

## Project Structure

```
zod-demo/
├── public/
│   └── vite.svg          # Favicon
├── src/
│   ├── main.ts           # Main application with Zod examples
│   └── style.css         # Styling
├── index.html            # HTML entry point
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── README.md            # This file
```

## Getting Started

1. **Install dependencies** (already done):
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## What You'll Learn

The app demonstrates various Zod concepts:

### 1. Basic Schema Types
- String validation
- Number validation with constraints
- Boolean validation

### 2. Object Schemas
- Required and optional properties
- Nested validation
- Custom error messages

### 3. Array Schemas
- Array validation
- Minimum length requirements

### 4. Advanced Types
- Union types
- Enums
- Literal types

### 5. Error Handling
- Try/catch with parse()
- Safe parsing with safeParse()
- Detailed error messages

### 6. Type Inference
- Automatic TypeScript type generation
- Using inferred types in your code

## Key Zod Methods

- `z.string()` - String schema
- `z.number()` - Number schema
- `z.boolean()` - Boolean schema
- `z.object({})` - Object schema
- `z.array()` - Array schema
- `z.union()` - Union type schema
- `z.enum()` - Enum schema
- `z.literal()` - Literal value schema
- `.parse()` - Parse and validate (throws on error)
- `.safeParse()` - Parse safely (returns result object)
- `.min()`, `.max()` - Add constraints
- `.optional()` - Make field optional
- `.email()` - Email validation

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Next Steps

1. Explore the examples in the browser
2. Modify the schemas in `src/main.ts`
3. Add your own validation examples
4. Try creating forms with Zod validation
5. Experiment with more complex nested schemas

Happy learning with Zod! 🚀