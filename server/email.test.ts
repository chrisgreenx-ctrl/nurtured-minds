import { describe, expect, it } from "vitest";
import { Resend } from 'resend';

describe("Resend API Key Validation", () => {
  it("should have a valid Resend API key configured", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    
    // Check that API key is set
    expect(apiKey).toBeDefined();
    expect(apiKey).not.toBe("");
    expect(apiKey?.startsWith("re_")).toBe(true);
    
    // Validate the API key by making a lightweight API call
    const resend = new Resend(apiKey);
    
    // Get API key info (lightweight validation call)
    try {
      // Try to get domains - this validates the API key without sending email
      const { data, error } = await resend.domains.list();
      
      // If we get here without throwing, the API key is valid
      // Even if domains list is empty, it means the key authenticated
      expect(error).toBeNull();
      console.log('[Test] Resend API key is valid');
    } catch (err) {
      // If there's a network error but not an auth error, key might still be valid
      console.error('[Test] Resend API validation error:', err);
      throw new Error('Resend API key validation failed');
    }
  });
});
