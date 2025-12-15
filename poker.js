"use strict";

const deck = [];

const SUITS = [0, 1, 2, 3];
const RANKS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

for (let s = 0; s < SUITS.length; s++) {
  for (let r = 0; r < RANKS.length; r++) {
    deck.push({
      suit: SUITS[s],
      rank: RANKS[r]
    });
  }
}
