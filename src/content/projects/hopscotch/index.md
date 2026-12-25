---
title: Hopscotch
summary: A daily word game
cover: ./hopscotch.svg
date: 2026-12-17
featured: true
link: https://hopscotch.bhopalsingh.com/
---

[Hopscotch](https://hopscotch.bhopalsingh.com/) is my take on a daily word game, and it's inspired by the mid-2000s GSN game show [Chain Reaction](https://en.wikipedia.org/wiki/Chain_Reaction_(game_show)).
It's a word association game where players build a linked chain of compound words, e.g. candy → cane → sugar → coat.

It's one of the first projects I felt comfortable sharing with the world.

## Game design

A tight feedback loop was the key design decision. I wanted gameplay to be satisfying, punchy and something that keeps
players coming back the following day.

Nailing the difficulty of the puzzles was a challenge for me, and for a while I thought they were too easy to solve.
Many thanks to my friends and family for helping me tune the difficulty in the early days.

Speaking of friends and family, adding a 'Share' feature was crucial for keeping the competition alive in our group chats.

## Tech stuff

Data-driven design is the key architecture pattern used to make this happen. Each puzzle is its own JSON file, written
separately from the game's code and loaded by the app on the day. This means I can add new puzzles without touching the game itself.

I also leverage a daily CI check to ensure that there are always puzzles available for the next two weeks.

I'm also using [GoatCounter](https://www.goatcounter.com/), an open source analytics app, to track page visits.

## UI/UX

Personality was the name of the game (lol) when it came to the UI/UX design.
The colors, animations and iconography were all curated to make players feel like they were on a game show.

For what it's worth, the UI/UX of video games has been an interest of mine for a while. I also borrowed various techniques
on intuitive design from [The Design of Everyday Things](https://en.wikipedia.org/wiki/The_Design_of_Everyday_Things) by Don Norman.

## Final notes

Hopscotch is the first app I've actually put out into the world, so I really appreciate when people play it and enjoy the experience.
I appreciate it even more when they share it with friends and family, or share feedback with me on how it can improve.

Thanks for being on this journey!
