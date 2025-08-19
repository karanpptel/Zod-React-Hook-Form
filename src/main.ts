import './style.css'
import { z } from 'zod'

// Basic string schema
const stringSchema = z.string()

// Number schema with constraints
const numberSchema = z.number().min(0).max(100)

// Object schema
const userSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email format"),
  age: z.number().min(18, "Must be at least 18 years old"),
  isActive: z.boolean().optional()
})

// Array schema
const tagsSchema = z.array(z.string()).min(1, "At least one tag is required")

// Union schema
const statusSchema = z.union([
  z.literal("pending"),
  z.literal("approved"),
  z.literal("rejected")
])

// Enum schema
const RoleEnum = z.enum(["admin", "user", "moderator"])

// Complex nested schema
const postSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(5, "Title must be at least 5 characters"),
  content: z.string().min(10, "Content must be at least 10 characters"),
  author: userSchema,
  tags: tagsSchema,
  status: statusSchema,
  createdAt: z.date(),
  metadata: z.record(z.string(), z.any()).optional()
})

// Type inference
type User = z.infer<typeof userSchema>
type Post = z.infer<typeof postSchema>

function createExample(title: string, description: string, code: string, result: string, isSuccess: boolean = true) {
  return `
    <div class="example">
      <h3>${title}</h3>
      <p>${description}</p>
      <pre><code>${code}</code></pre>
      <div class="${isSuccess ? 'success' : 'error'}">
        <strong>Result:</strong>
        <pre><code>${result}</code></pre>
      </div>
    </div>
  `
}

function runExamples() {
  const examples: string[] = []

  // Example 1: Basic string validation
  try {
    const validString = stringSchema.parse("Hello World")
    examples.push(createExample(
      "1. Basic String Validation",
      "Validating a simple string",
      `const stringSchema = z.string()
const result = stringSchema.parse("Hello World")`,
      `✅ Valid: "${validString}"`
    ))
  } catch (error) {
    examples.push(createExample(
      "1. Basic String Validation",
      "Validating a simple string",
      `const stringSchema = z.string()
const result = stringSchema.parse("Hello World")`,
      `❌ Error: ${error}`,
      false
    ))
  }

  // Example 2: Number with constraints
  try {
    const validNumber = numberSchema.parse(42)
    examples.push(createExample(
      "2. Number with Constraints",
      "Validating a number between 0 and 100",
      `const numberSchema = z.number().min(0).max(100)
const result = numberSchema.parse(42)`,
      `✅ Valid: ${validNumber}`
    ))
  } catch (error) {
    examples.push(createExample(
      "2. Number with Constraints",
      "Validating a number between 0 and 100",
      `const numberSchema = z.number().min(0).max(100)
const result = numberSchema.parse(42)`,
      `❌ Error: ${error}`,
      false
    ))
  }

  // Example 3: Object validation (success)
  try {
    const validUser: User = {
      name: "John Doe",
      email: "john@example.com",
      age: 25,
      isActive: true
    }
    const parsedUser = userSchema.parse(validUser)
    examples.push(createExample(
      "3. Object Validation (Success)",
      "Validating a user object with all required fields",
      `const userSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  age: z.number().min(18),
  isActive: z.boolean().optional()
})

const user = {
  name: "John Doe",
  email: "john@example.com",
  age: 25,
  isActive: true
}
const result = userSchema.parse(user)`,
      `✅ Valid User: ${JSON.stringify(parsedUser, null, 2)}`
    ))
  } catch (error) {
    examples.push(createExample(
      "3. Object Validation (Success)",
      "Validating a user object",
      "userSchema.parse(validUser)",
      `❌ Error: ${error}`,
      false
    ))
  }

  // Example 4: Object validation (failure)
  try {
    const invalidUser = {
      name: "J", // Too short
      email: "invalid-email", // Invalid format
      age: 16, // Too young
    }
    userSchema.parse(invalidUser)
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedErrors = error.errors.map(err => 
        `${err.path.join('.')}: ${err.message}`
      ).join('\n')
      
      examples.push(createExample(
        "4. Object Validation (Failure)",
        "Validating an invalid user object to see error handling",
        `const invalidUser = {
  name: "J", // Too short
  email: "invalid-email", // Invalid format
  age: 16, // Too young
}
userSchema.parse(invalidUser)`,
        `❌ Validation Errors:\n${formattedErrors}`,
        false
      ))
    }
  }

  // Example 5: Array validation
  try {
    const validTags = tagsSchema.parse(["javascript", "typescript", "zod"])
    examples.push(createExample(
      "5. Array Validation",
      "Validating an array of strings",
      `const tagsSchema = z.array(z.string()).min(1)
const result = tagsSchema.parse(["javascript", "typescript", "zod"])`,
      `✅ Valid Tags: ${JSON.stringify(validTags)}`
    ))
  } catch (error) {
    examples.push(createExample(
      "5. Array Validation",
      "Validating an array of strings",
      "tagsSchema.parse(tags)",
      `❌ Error: ${error}`,
      false
    ))
  }

  // Example 6: Union and Enum validation
  try {
    const validStatus = statusSchema.parse("approved")
    const validRole = RoleEnum.parse("admin")
    examples.push(createExample(
      "6. Union and Enum Validation",
      "Validating union types and enums",
      `const statusSchema = z.union([
  z.literal("pending"),
  z.literal("approved"), 
  z.literal("rejected")
])
const RoleEnum = z.enum(["admin", "user", "moderator"])

const status = statusSchema.parse("approved")
const role = RoleEnum.parse("admin")`,
      `✅ Valid Status: "${validStatus}"
✅ Valid Role: "${validRole}"`
    ))
  } catch (error) {
    examples.push(createExample(
      "6. Union and Enum Validation",
      "Validating union types and enums",
      "statusSchema.parse('approved')",
      `❌ Error: ${error}`,
      false
    ))
  }

  // Example 7: Safe parsing
  const safeParseResult = userSchema.safeParse({
    name: "Jane Doe",
    email: "jane@example.com",
    age: 30
  })

  examples.push(createExample(
    "7. Safe Parsing",
    "Using safeParse to handle validation without throwing errors",
    `const result = userSchema.safeParse({
  name: "Jane Doe",
  email: "jane@example.com", 
  age: 30
})

if (result.success) {
  console.log("Valid:", result.data)
} else {
  console.log("Errors:", result.error.errors)
}`,
    safeParseResult.success 
      ? `✅ Success: ${JSON.stringify(safeParseResult.data, null, 2)}`
      : `❌ Errors: ${JSON.stringify(safeParseResult.error.errors, null, 2)}`
  ))

  return examples.join('')
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
  const examplesContainer = document.querySelector('#examples')
  if (examplesContainer) {
    examplesContainer.innerHTML = runExamples()
  }
})

// Export types for use in other files
export type { User, Post }