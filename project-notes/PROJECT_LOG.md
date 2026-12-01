# Project log

Keep this up to date as you go — a few lines per work session is enough. It's much harder to reconstruct at the end.

**Team Name:**Nolan Walker
**Startup name:**Cook Club
**Live site link:**https://x2025dvz.github.io/Cook-Club/

---

## Work sessions

Copy this block for each session.

### Session — [November 27, 2026] — driver: [Nolan]

- **Goal for this session:** My goal for this session was to create an initial base for my website and developp the key interactive features 
- **Key prompts we gave Copilot** (paste the important ones):
  1.Our startup is called Cook Club, a personalized recipe discovery and social cooking platform. Allow users to enter ingredients they already own which allows users to directly find recipes that work with their ingredients.
  2.Make a way to find my saved recipes aswell as make the recipes have step by step cooking and preparing details which is optional to add from people who ahre their own recipes.
- **What worked:** The AI succesfully created the website using my chats. It included recipes, filters, saved recipes and a nice website aesthetic I decided to stay with.
- **What broke, and how we fixed it:** I initially struggled opening codespace as safari would not open the workspace. I decided to switch from safri to chrome and that worked.
- **Committed?** yes / no — commit message: no

### Session — [November 27,2026] — driver: [Nolan]

- **Goal for this session:** Imrpove the design and responsiveness 

- **Key prompts we gave Copilot** 
1.When a user clicks 'I made this,' immediately change the button to a filled forest-green colour with a checkmark and the text 'Made it!'
2.Keep the existing Cook Club branding, colour scheme, typography and layout. Improve the visual presentation by replacing the emoji recipe card illustrations and abstract homepage plate illustration with appetizing food imagery.

- **What worked:** I added confirmation messages for when the user selects recipes. Aswell as I added real pictures instead of emojis representing the food.

- **What broke, and how we fixed it:** Whenever I clicked the "I made this" button, it would register in the points area but it did not visibly change. Giving the impression the button didn't work. I added a new promt which improved the issue but did not fix it. I fixed it in a future log.

- **Committed?** yes / no — commit message:no


### Session — [November 27, 2026] — driver: [Nolan]

- **Goal for this session:**Upgrade reward system, give users more of a reason to remain active on the website. And fix issue from previous log.

- **Key prompts we gave Copilot** 1.The previous changes to the 'I made this' button did not work as requested. When I click the button on a recipe card, it records the meal in my cooking history and awards points, but the button itself does not visibly change.
2.Transform the existing Club Points system into a fun, gamified cooking progression system that encourages users to improve their cooking skills and contribute to the Cook Club community.

- **What worked:** Recipes give more points based on difficulty.I added ranks that upgrade based on points. "I made this" button appearance changed.

- **What broke, and how we fixed it:** The "I made this" button gave me more trouble. As it was fixed visually but users could just click the button repeatably to rack up their points. Co pilot was asked to fix and they removed the feature.

- **Committed?** yes / no — commit message: no

### Session — [November 27, 2026] — driver: [Nolan]

- **Goal for this session:** Add friend menu, change picture on front page to a dynamic slow transition between different available recipes. Add filter for types of meals.

- **Key prompts we gave Copilot**
1. a]]Add a 'Friends' menu, where you can see friends profiles which lists their name and rank. then when you click on them you can share a recipe and see their recent dishes. The profile pictures can just be cartoon chefs of different variety
2. Can you add a filter for breakfast, lunch, dinner and snacks. Dishes can reside in 2 categories if you feel they don't belong in only one. Aswell as change the 'cook again' option as users can just press it over and over again to get points

- **What worked:** Friends menu was created. Meal filters we're created for breakfast, lunch, dinner, snacks.

- **What broke, and how we fixed it:** Front page image had a text that was cutoff. I asked co pilot to fix it and make sure it's fully visible.

- **Committed?** Yes — commit message: Developed Website and features.



---

## Things that broke (running list)

| Date | What went wrong | What we tried | What finally fixed it |
|---|---|---|---|
|November 27, 2026 |Codespace wasn't able to load in safary |Tried reloading page multiple times and waited awhile |Switched to chrome |

|November 27,2026 |Show preview option was missing |Searched for ways to find it |Used microsoft Live to find open preview on web |

|November 27, 2026 |"I made this" button could be clicked but did not visibly change |Asked co pilot to fix and change it, it would change but initial prompt did not fuly fix |Gave co pilot a more specific prompt and explained the issue more |

|November 27, 2026 |Users could repeatably click "I cooked this" button to gain more points |Asked co pilot to fix this |Co pilot removed the feature |

|November 27, 2026  |Text on home page partially cut off |I asked co pilot to fix the issue|Co pilot moved the text to the bootom right |


## What a real version would need



Everything we wanted but faked or left out — real logins, a real database, payments, security, moderation, an app, staff, etc. For each one, say **why** it's needed and roughly **how hard or expensive** you think it would be.

| Feature we faked or skipped | Why a real company would need it | How hard / expensive? |
|---|---|---|
|Real account users |A real company would need real users as they contribute to the websites recipe sharing, social and ranking aspects that create a network effect |Generally in-expensive to build a login system but could be difficult to initially attract new users.|

|Shared Recipe Database|A real company would need it to hold recipes, reviews and ratings submitted |Medium to high cost and difficulty, would require share database and additional software developpment|

|Food safety|Users and recipes could unsafely list directions or incorrect algery content or innapropriate content, a real company would need AI or someone to prevent this.|High cost and difficulty, you would need moderation software or to have someone moderating themselves at all times.|



## Reflection (fill in at the end)

1. What surprised you most about building software with AI?

What surprised me most about building software with AI was how easy it is to create what i'm asking for it to build. With no previous knowledge of building software AI does a great job of using my broad ideas and turning it into a functionable websiute. AI also surprised me with how it creates a theme and a layout that works for my ideas when I did not describe what I wanted the website to look like.For example the AI created the green atmosphere of the website to match the food and cooking vibe.

2. Which parts were easy, and which were hard? Why do you think that is?

The easiest part for me was the creation of the website. Typing into a chat box was not only relatively easy but quite fun. Then proceeding to view the website and thinking of ideas to improve it I enjoyed a lot. The most difficult part for me was trying to get the AI to understand my instructions. For example the "i made this" button had an issue where it would not indicate that it was pressed, suggesting it was broken. I decided to ask the AI to fix it and initially it did not fix. Then I ask the AI to fix it again and it fixed the issue, the button would indicate it was pressed now. Though I found another issue that users could repeatably press the button to gain points so the AI removed the feature all together when I asked it to fix thge issue.

3. If a competitor had the same AI tool, how long would it take them to copy your site?

If a competitor had the same AI tool, I would assume it would take them no more than a few hours of constant work to create a similar and even better site. The creation of the site is quite simple to create and AI has no problem creating it. Though the issue for the competitor would be to replicate a working software as it would take more time or gain users to support the website. 
