// This is a server-side file
'use server';

/**
 * @fileOverview Provides AI-driven food recommendations based on customer preferences and trends.
 *
 * - getIntelligentFoodRecommendations - A function that returns a list of recommended food items.
 * - IntelligentFoodRecommendationsInput - The input type for the getIntelligentFoodRecommendations function.
 * - IntelligentFoodRecommendationsOutput - The return type for the getIntelligentFoodRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentFoodRecommendationsInputSchema = z.object({
  customerPreferences: z.string().describe('The customer food preferences.'),
  dietaryRestrictions: z.string().describe('The customer dietary restrictions, such as allergies or vegetarian.'),
  orderHistory: z.string().describe('The customer past order history.'),
  trendingItems: z.string().describe('The current trending items in the restaurant.'),
});
export type IntelligentFoodRecommendationsInput = z.infer<typeof IntelligentFoodRecommendationsInputSchema>;

const IntelligentFoodRecommendationsOutputSchema = z.object({
  recommendedItems: z.array(z.string()).describe('A list of recommended food items based on the input criteria.'),
});
export type IntelligentFoodRecommendationsOutput = z.infer<typeof IntelligentFoodRecommendationsOutputSchema>;

export async function getIntelligentFoodRecommendations(input: IntelligentFoodRecommendationsInput): Promise<IntelligentFoodRecommendationsOutput> {
  return intelligentFoodRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentFoodRecommendationsPrompt',
  input: {
    schema: IntelligentFoodRecommendationsInputSchema,
  },
  output: {
    schema: IntelligentFoodRecommendationsOutputSchema,
  },
  prompt: `You are a food recommendation expert. Based on the customer's preferences, dietary restrictions, order history, and trending items, recommend a list of food items.

Customer Preferences: {{{customerPreferences}}}
Dietary Restrictions: {{{dietaryRestrictions}}}
Order History: {{{orderHistory}}}
Trending Items: {{{trendingItems}}}

Recommend the best food items for the customer. Return a list of recommended food items. Consider current trends and order history, but make decisions about which to incorporate. Only return the names of the food items in a JSON array.`,
});

const intelligentFoodRecommendationsFlow = ai.defineFlow(
  {
    name: 'intelligentFoodRecommendationsFlow',
    inputSchema: IntelligentFoodRecommendationsInputSchema,
    outputSchema: IntelligentFoodRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
