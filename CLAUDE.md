# TactiQ Engineering Rules

TactiQ is professional football intelligence software, not a gaming dashboard.

Before implementing:
1. inspect existing architecture
2. identify affected files
3. make the smallest coherent change
4. test
5. verify visually
6. document architecture changes

Do not:
- redesign existing UI without instruction
- add libraries unnecessarily
- use fake backend responses once real integration exists
- hardcode analytics
- invent football statistics
- use excessive gradients, glows or glassmorphism
- put every UI section inside a card
- use emojis as production icons
- mix business logic into React components
- use giant components
- use TypeScript any

Every animation must communicate state or hierarchy.
