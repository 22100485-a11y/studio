'use server';
/**
 * @fileOverview An AI agent that recommends the most suitable parking spot based on user preferences and available spots.
 *
 * - spotRecommendation - A function that handles the parking spot recommendation process.
 * - SpotRecommendationInput - The input type for the spotRecommendation function.
 * - SpotRecommendationOutput - The return type for the spotRecommendation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SpotRecommendationInputSchema = z.object({
  userPreferences: z.object({
    carType: z
      .string()
      .optional()
      .describe('Type of car (e.g., "compact", "SUV", "EV", "motorcycle").'),
    desiredProximity: z
      .string()
      .optional()
      .describe(
        'Description of desired proximity (e.g., "closest to main entrance", "near elevator", "near store X").'
      ),
    durationHours: z
      .number()
      .optional()
      .describe('Expected duration of stay in hours.'),
    requiresEvCharging: z
      .boolean()
      .optional()
      .describe('Whether an EV charging spot is required.'),
    requiresAccessible: z
      .boolean()
      .optional()
      .describe('Whether an accessible parking spot is required.'),
  }).describe('The user\u0027s parking preferences.'),
  availableSpots: z
    .array(
      z.object({
        id: z
          .string()
          .describe('Unique identifier for the parking spot (e.g., "A12", "ZoneC-5").'),
        zone: z.string().describe('Parking zone name (e.g., "East Garage", "P3").'),
        type: z
          .enum(['standard', 'EV charging', 'accessible', 'compact'])
          .describe('Type of parking spot.'),
        locationDescription: z
          .string()
          .describe(
            'A brief description of the spot\u0027s location within its zone (e.g., "near main exit", "closest to elevator bank A", "upper level").'
          ),
      })
    )
    .describe('A list of currently available parking spots with their details.'),
});
export type SpotRecommendationInput = z.infer<typeof SpotRecommendationInputSchema>;

const SpotRecommendationOutputSchema = z.object({
  recommendedSpotId: z
    .string()
    .describe('The ID of the most suitable parking spot recommended.'),
  reasoning: z
    .string()
    .describe(
      'A detailed explanation of why this spot was recommended, considering all user preferences and available spot attributes.'
    ),
});
export type SpotRecommendationOutput = z.infer<typeof SpotRecommendationOutputSchema>;

export async function spotRecommendation(
  input: SpotRecommendationInput
): Promise<SpotRecommendationOutput> {
  return spotRecommendationFlow(input);
}

const spotRecommendationPrompt = ai.definePrompt({
  name: 'spotRecommendationPrompt',
  input: { schema: SpotRecommendationInputSchema },
  output: { schema: SpotRecommendationOutputSchema },
  prompt: `You are an intelligent parking assistant that helps drivers find the most suitable parking spot based on their preferences.\n\nHere are the user's preferences:\nCar Type: {{{userPreferences.carType}}}\nDesired Proximity: {{{userPreferences.desiredProximity}}}\nExpected Duration (hours): {{{userPreferences.durationHours}}}\nRequires EV Charging: {{{userPreferences.requiresEvCharging}}}\nRequires Accessible Spot: {{{userPreferences.requiresAccessible}}}\n\nHere are the currently available parking spots:\n{{#each availableSpots}}\n- Spot ID: {{{this.id}}}\n  Zone: {{{this.zone}}}\n  Type: {{{this.type}}}\n  Location Description: {{{this.locationDescription}}}\n{{/each}}\n\nBased on the user's preferences, analyze the available parking spots and recommend the single most suitable spot. Provide the recommended spot's ID and a clear, detailed reasoning for your choice, explaining how it best matches the user's criteria. If no suitable spot can be found, recommend the "best effort" option and explain why.`,
});

const spotRecommendationFlow = ai.defineFlow(
  {
    name: 'spotRecommendationFlow',
    inputSchema: SpotRecommendationInputSchema,
    outputSchema: SpotRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await spotRecommendationPrompt(input);
    return output!;
  }
);
