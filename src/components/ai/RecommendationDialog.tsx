'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { getIntelligentFoodRecommendations } from '@/ai/flows/intelligent-food-recommendations';
import { Wand2, Loader2,ThumbsUp } from 'lucide-react';
import { getMenuItems } from '@/lib/data';
import { Card, CardContent } from '../ui/card';

export function RecommendationDialog() {
  const [preferences, setPreferences] = useState('');
  const [dietary, setDietary] = useState('');
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setRecommendations([]);
    
    // For demo purposes, we'll use a fixed order history and trending items
    const orderHistory = 'Spaghetti Carbonara, Caesar Salad';
    const allItems = getMenuItems().map(item => item.name);
    const trendingItems = [allItems[1], allItems[4]].join(', ');

    try {
      const result = await getIntelligentFoodRecommendations({
        customerPreferences: preferences,
        dietaryRestrictions: dietary,
        orderHistory,
        trendingItems,
      });
      setRecommendations(result.recommendedItems);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      // You could show a toast notification here
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Wand2 className="mr-2 h-4 w-4" />
          Get AI Recommendations
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Food Recommendations</DialogTitle>
          <DialogDescription>
            Tell us what you like, and our AI will suggest something you&apos;ll love.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="preferences">What flavors or types of food are you in the mood for?</Label>
            <Textarea
              id="preferences"
              value={preferences}
              onChange={(e) => setPreferences(e.target.value)}
              placeholder="e.g., spicy, creamy pasta, something light..."
            />
          </div>
          <div>
            <Label htmlFor="dietary">Any dietary restrictions or allergies?</Label>
            <Textarea
              id="dietary"
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              placeholder="e.g., vegetarian, gluten-free, no nuts..."
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Thinking...
                </>
              ) : (
                'Get Recommendations'
              )}
            </Button>
          </DialogFooter>
        </form>
        {recommendations.length > 0 && !isLoading && (
          <div className="mt-4 space-y-2">
            <h3 className="font-semibold flex items-center"><ThumbsUp className="mr-2 h-4 w-4 text-primary"/> Our Suggestions for You:</h3>
            <Card>
              <CardContent className="p-4">
                <ul className="list-disc list-inside text-primary-foreground bg-primary rounded-md p-4">
                  {recommendations.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
