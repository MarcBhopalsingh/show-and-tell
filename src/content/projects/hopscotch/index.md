---
title: Hopscotch
summary: A daily word game
cover: ./hopscotch.svg
date: 2026-12-17
featured: true
link: https://hopscotch.bhopalsingh.com/
---

Hopscotch is my take on a daily word game and its inspired by the mid 2000s GSN game show, Chain Reaction.
Its a word association game where users build a linked chain compound words.

Its one of the first projects I felt comfortable

## Game design

A tight feedback loop was the key design decision. I wanted gameplay to be satifying, punchy and leaving players coming
back the following day.

Nailing the difficulty of the puzzles was a challenge for me and for a while I thought they were too easy to solve. 
Much thanks to my friends and family for helping me tune the difficulty in the early days.

Speaking of friends and family, adding a 'Share' feature was crucial for keeping the competition alive in our group chats.

## Tech stuff

Data driven design is the key architecture pattern used to make this happen. Each puzzle can be written and loaded
into the app separately from the codebase. This means I can add puzzles seamlessly without needing to rebuild.

I also leverage a weekly CI check to ensure that there are puzzles available for the upcoming week.

I'm also using GoatCounter, an open source analytics app to track page visits.

## UI/UX

Personality was the name of the game (lol) when it came to the UI/UX design. 
The colors, animations and iconography were all curated to make players feel like they were on a gameshow.

For what its worth, the UI/UX of video games has been an interest of mine for a while, and I also borrowed on various techniques 
on intuitive design from The Design of Everyday Things by Don Norman. I 

## Final notes

Hopscotch is the first app I actually put out into the world so I really appreciate when people play it and enjoy the experience.
I appreciate it even more when they share it with friends and family, or even share feedback with me on how it can improve.

Thanks for being on this journey!
