// Who the bouquet is for: each starter opens a ready-made bouquet (`pick`, a READY_MADE id in ready-made.js) and
// gives the card page three message ideas. The chosen id is kept under localStorage['petal:occasion'].
// A typed request (model.js readRequest) finds an occasion by its `words`, else by `who` the flowers are for.
export const OCCASIONS = [
  { id: 'birthday', name: 'Birthday', pick: 'garden-mix',
    words: '(?:happy )?birthdays?|b ?day',
    messages: [
      'Happy birthday. I hope today is full of people you love.',
      'Wishing you a lovely birthday and a good year ahead.',
      'Happy birthday. I’m so glad you’re in my life.'] },
  { id: 'love', name: 'Love', pick: 'red-dozen',
    words: "i love you|love|roman(?:ce|tic)|anniversary|valentine(?:'?s)?(?: day)?",
    who: 'wife|husband|girlfriend|boyfriend|partner|fiancee?|sweetheart|crush',
    messages: [
      'I love you, today and every day.',
      'You make ordinary days better. Thank you for being mine.',
      'I’m so glad I get to share my life with you.'] },
  { id: 'thanks', name: 'Thank you', pick: 'peach-cream',
    words: "thanks|thank you|appreciation|(?:mother|mum|mom|father|dad|teacher)(?:'?s'?)? day",
    who: 'teacher|nurse|doctor|host(?:ess)?|boss|colleague|neighbou?r',
    messages: [
      'Thank you. What you did meant a lot to me.',
      'You didn’t have to, and you did. Thank you.',
      'I noticed, and I’m grateful. Thank you for everything.'] },
  { id: 'get-well', name: 'Get well', pick: 'sunny-day',
    words: 'get well(?: soon)?|feel(?:ing)? better|recover(?:y|ing)|sick|ill|poorly|hospital|surgery',
    messages: [
      'Get well soon. Take all the time you need.',
      'Thinking of you and hoping each day feels a little easier.',
      'Rest up. I’m here if you need anything at all.'] },
  { id: 'sympathy', name: 'Sympathy', pick: 'quiet-white',
    words: 'sympathy|condolences?|(?:sorry for your )?loss|funeral|memorial|grie(?:f|ving)|passed away',
    messages: [
      'I’m so sorry for your loss. I’m thinking of you.',
      'There are no right words. I’m here, whenever you need me.',
      'Holding you and your family in my thoughts.'] },
  { id: 'just-because', name: 'Just because', pick: 'lilac-meadow',
    words: 'just because|thinking of you|miss(?:ing)? you|surprise',
    who: 'mum|mom|mother|dad|father|grand\\w+|gran(?:ny)?|nan|sister|brother|daughter|son|aunt(?:ie)?|uncle|friends?|someone|her|him|them',
    messages: [
      'No reason. I just thought of you.',
      'A little something to brighten your day.',
      'I saw these and wanted you to have them.'] },
];
