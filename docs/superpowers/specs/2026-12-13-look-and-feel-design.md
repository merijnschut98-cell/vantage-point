# Look and feel: mountain, wolf and a quieter interface (design)

Date: 13 December 2026. Decided with Merijn in a planning session. Concept canvas: https://claude.ai/artifact/VvwSoAZ9yfvs9PvkmBTN7T. A render of the three screens is in `look-and-feel/concept-screens.png`; its middle screen still shows the wolf on the peak, which Merijn rejected ("looks really weird"). The wolf never stands on the mountain: he is far too large for it.

This design overrides the Vantage brand skill where the two differ. Merijn, 13 Dec: the brand system "is quite a bit outdated, and has a lot of AI slop in it".

## Direction

- Product: an academy where a Lean consultant learns engineering and project subjects deeply, in micro lessons, on a phone.
- Character: calm, exact, earned.
- World: a mountain walked on foot, painted in gouache, on paper.
- Moments: the view at the end of a lesson, and Andon the wolf.
- Signature: the petrol dot marks where you stand, on the progress line, on the route and on home.

## Decisions

1. The mountain is the image of Vantage Point (Merijn: "It may be cliche, but it works"). One painted mountain, `look-and-feel/mountain-steep.jpg`, with a route drawn over its left ridge to the summit.
2. Andon becomes a wolf and keeps his name. He is a realistic painted grey wolf in three poses: sitting and reading along (`wolf-sit.png`), walking ahead (`wolf-walk.png`), sitting with his back to us, looking out (`wolf-back.png`). He has no facial expressions. His posture and his words carry the meaning, and praise stays sparing.
3. Andon speaks in a speech bubble "here and there" (Merijn). Never more than one bubble on a screen.
4. Reading text gets a calmer face (Figtree, 18 px on 28 px in lessons). Fraunces stays for headlines. Uppercase tracked labels go.
5. Progress is a thin 2 px line with a petrol dot, in place of the 6 px bar.
6. The end of a lesson is "the view": the mountain with the lesson's parts as the route and the petrol dot on the summit, the wolf large in the foreground corner looking at the mountain (`look-and-feel/concept-view.png`), the lesson's gist, one primary button for the next lesson and one quiet link back. Everything else (plan, guess, explain it back, practise a situation, say it aloud) sits behind "More".
7. Home shows the mountain with the four levels as height and where you stand, then one Continue card with Andon and a bubble.
8. Light theme only for the new look. The dark theme keeps working as it does today and is not redesigned now.
9. Progress shown is always real: every number and every dot comes from state.
10. Questions stay as they are. No two-option questions.

## Values

| Token | Light value |
|---|---|
| background | `#F4F1EA` |
| raised surface | `#FBF9F4` |
| hairline | `rgba(20,32,26,.10)` |
| text | `#17231C` |
| secondary text | `#4F5B53` |
| muted text | `#626C65` |
| petrol, ink | `#1C5563` |
| petrol, fill | `#276F81` |
| primary button | fill `#17231C`, text `#FFFFFF` |

Radii: buttons 10 px, cards and bubbles 14 px. Spacing on a 4 px grid. Touch targets at least 44 px.

## Later, each with its own plan

- Swiping up to the next part of a lesson, with a question gating the scroll. It changes the lesson's step machine, so it follows once this look is live.
- A light storytelling pass over lesson text (case first). Content work.
- A "take this with you" thought at the end of a lesson. It needs a content field per lesson.
- More Andon poses, if the three prove too few.

## Open

- The three wolf pictures come from an image generator and differ slightly in brushwork. Fine at the sizes used here; a commissioned set would fix it for larger uses.
- The mountain's sky is off-white, so on the dark theme the picture is a light panel.
