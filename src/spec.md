# Specification

## Summary
**Goal:** Build a solo behavioral RPG system that gamifies personal productivity through XP, streaks, and skill unlocks across 5 life domains (Wealth, Body, Mind, Identity, Visibility).

**Planned changes:**
- Implement user progression system with XP, dynamically calculated Level (sqrt formula), Streak Count, Multiplier (1.0x to 2.0x), and Rank (Drifter to Commander)
- Create 5 World Categories with weighted XP multipliers (Wealth 1.5x, Body 1.0x, Mind 1.2x, Identity 1.3x, Visibility 1.1x)
- Add 5 Fast-Action Quest buttons: Main Quest Done (150 XP, once/day, maintains streak), Deep Work Hour (40 XP, repeatable), Workout Logged (50 XP, once/day), Impulse Resisted (30 XP, repeatable), Content Shipped (60 XP, repeatable)
- Implement Relapse/Penalty system with Impulse Scroll button (-50 XP) and automatic streak reset at midnight if Main Quest not completed
- Build Streak Multiplier progression: 1.0x (days 1-6), 1.2x (days 7-20), 1.5x (days 21-59), 2.0x God Mode (days 60+)
- Add Skill Tree Unlocks: Deep Work Tier 1 (after 50 hours, reduces penalty by 10%), Wealth Tier 1 (after 5,000 Wealth XP, adds 1.1x multiplier)
- Implement Weekly Boss Battle system (Sunday reset): user names high-friction task, completion awards 500 XP, failure applies -200 XP penalty
- Create cyber-military themed dashboard with dark mode: Level/Rank display, circular progress bar with flame streak icon, 5 large tactile quest buttons
- Add pentagon-shaped Radar Chart showing balance across 5 Worlds
- Implement daily reset mechanism at 00:00 local time for quest availability and streak logic
- Create History Log view showing chronological action list with XP earned and timestamps
- Persist all data to localStorage (no social features, no notifications)
- Add visual feedback: XP flash animations, multiplier display, flame icon color change (grey to orange), smooth progress bar updates

**User-visible outcome:** Users can log daily productivity actions through tactile buttons, watch their Level and Streak grow with visual feedback, unlock skill buffs over time, complete weekly Boss Battles, and visualize their life balance through a pentagon radar chart—all in a solo, cyber-military themed interface with zero social features.
