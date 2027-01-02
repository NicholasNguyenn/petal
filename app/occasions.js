// Who the bouquet is for: each starter opens a ready-made bouquet (`pick`, a READY_MADE id in ready-made.js) and
// gives the card page three message ideas. The chosen id is kept under localStorage['petal:occasion'].
export const OCCASIONS = [
  { id: 'birthday', name: 'Birthday', pick: 'garden-mix',
    messages: [
      'Happy birthday. I hope today is full of people you love.',
      'Wishing you a lovely birthday and a good year ahead.',
      'Happy birthday. I’m so glad you’re in my life.'] },
  { id: 'love', name: 'Love', pick: 'red-dozen',
    messages: [
      'I love you, today and every day.',
      'You make ordinary days better. Thank you for being mine.',
      'I’m so glad I get to share my life with you.'] },
  { id: 'thanks', name: 'Thank you', pick: 'peach-cream',
    messages: [
      'Thank you. What you did meant a lot to me.',
      'You didn’t have to, and you did. Thank you.',
      'I noticed, and I’m grateful. Thank you for everything.'] },
  { id: 'get-well', name: 'Get well', pick: 'sunny-day',
    messages: [
      'Get well soon. Take all the time you need.',
      'Thinking of you and hoping each day feels a little easier.',
      'Rest up. I’m here if you need anything at all.'] },
  { id: 'sympathy', name: 'Sympathy', pick: 'quiet-white',
    messages: [
      'I’m so sorry for your loss. I’m thinking of you.',
      'There are no right words. I’m here, whenever you need me.',
      'Holding you and your family in my thoughts.'] },
  { id: 'just-because', name: 'Just because', pick: 'lilac-meadow',
    messages: [
      'No reason. I just thought of you.',
      'A little something to brighten your day.',
      'I saw these and wanted you to have them.'] },
];
