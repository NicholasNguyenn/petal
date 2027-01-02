// What the bouquet is for. Each occasion has the palettes (builder-guide.js) and bouquets (RECIPES in ready-made.js) that
// suit it, in three sizes to choose from, and gives the card page three message ideas. The chosen id is kept under localStorage['petal:occasion'].
export const OCCASIONS = [
  { id: 'birthday', name: 'Birthday', palettes: ['garden', 'pink', 'jewel', 'sunshine'],
    recipes: { small: ['small-garden', 'bud-vase', 'small-peonies'], medium: ['garden-mix', 'peonies', 'sunny-day'], large: ['large-peonies', 'large-garden', 'large-daisies'] },
    messages: [
      'Happy birthday. I hope today is full of people you love.',
      'Wishing you a lovely birthday and a good year ahead.',
      'Happy birthday. I’m so glad you’re in my life.'] },
  { id: 'love', name: 'Love', palettes: ['pink', 'berry', 'white'],
    recipes: { small: ['single-rose', 'small-roses', 'small-peonies'], medium: ['red-dozen', 'peonies', 'quiet-white'], large: ['large-garden', 'peach-cream', 'large-dahlias'] },
    messages: [
      'I love you, today and every day.',
      'You make ordinary days better. Thank you for being mine.',
      'I’m so glad I get to share my life with you.'] },
  { id: 'thanks', name: 'Thank you', palettes: ['sunshine', 'lilac', 'pink'],
    recipes: { small: ['small-tulips', 'bud-vase', 'small-roses'], medium: ['quiet-white', 'lilac-meadow', 'anemones'], large: ['peach-cream', 'large-tulips', 'large-daisies'] },
    messages: [
      'Thank you. What you did meant a lot to me.',
      'You didn’t have to, and you did. Thank you.',
      'I noticed, and I’m grateful. Thank you for everything.'] },
  { id: 'get-well', name: 'Get well', palettes: ['sunshine', 'garden', 'autumn'],
    recipes: { small: ['small-sunflowers', 'small-cosmos', 'small-tulips'], medium: ['sunny-day', 'lilac-meadow', 'garden-mix'], large: ['large-sunflowers', 'large-meadow', 'large-tulips'] },
    messages: [
      'Get well soon. Take all the time you need.',
      'Thinking of you and hoping each day feels a little easier.',
      'Rest up. I’m here if you need anything at all.'] },
  { id: 'sympathy', name: 'Sympathy', palettes: ['white', 'lilac'],
    recipes: { small: ['small-roses', 'small-peonies', 'single-rose'], medium: ['quiet-white', 'anemones', 'peonies'], large: ['large-peonies', 'large-garden', 'peach-cream'] },
    messages: [
      'I’m so sorry for your loss. I’m thinking of you.',
      'There are no right words. I’m here, whenever you need me.',
      'Holding you and your family in my thoughts.'] },
  { id: 'just-because', name: 'Just because', palettes: ['lilac', 'garden', 'jewel', 'autumn'],
    recipes: { small: ['bud-vase', 'small-cosmos', 'small-tulips'], medium: ['lilac-meadow', 'garden-mix', 'anemones'], large: ['large-meadow', 'large-sunflowers', 'large-dahlias'] },
    messages: [
      'No reason. I just thought of you.',
      'A little something to brighten your day.',
      'I saw these and wanted you to have them.'] },
];
