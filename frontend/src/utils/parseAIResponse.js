import { studyMaterialSchema } from './validators';

/**
 * Parses and validates the AI response.
 * Handles parsing errors and validation errors.
 *
 * @param {string|object} responseData The response from the backend
 * @returns {object} Validated study material object
 * @throws {Error} If parsing fails or validation fails
 */
export const parseAIResponse = (responseData) => {
  let parsedData;
  
  if (typeof responseData === 'string') {
    try {
      parsedData = JSON.parse(responseData);
    } catch (e) {
      throw new Error("Failed to parse response as JSON. AI returned malformed data.");
    }
  } else {
    parsedData = responseData;
  }

  // Handle null or empty object
  if (!parsedData || typeof parsedData !== 'object' || Object.keys(parsedData).length === 0) {
    throw new Error("Received empty or null response from the server.");
  }

  // Validate the parsed data against our strict Zod schema
  const validationResult = studyMaterialSchema.safeParse(parsedData);

  if (!validationResult.success) {
    console.error("Validation failed:", validationResult.error.format());
    throw new Error("AI response did not match the expected structure.");
  }

  return validationResult.data;
};
