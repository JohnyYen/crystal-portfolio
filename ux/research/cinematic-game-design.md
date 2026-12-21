# Cinematic Impact in Video Games

Design research for a Final Fantasy-inspired portfolio UI.

- **Project:** crystal-portfolio (Astro, single-page portfolio with a project archive)
- **Prepared:** 2026-12-17
- **Scope:** Final Fantasy XVI, Final Fantasy VII Remake, the principles the FF teams use to create cinematic impact, and Hideo Kojima's design philosophy.
- **Method:** Desk research using developer interviews, GDC talks, official blogs, and credible press or community analysis. Every source was accessed on 2026-12-17; links and evidence tiers are listed in [Sources](#sources).

## Evidence labels

| Label | Meaning |
| --- | --- |
| **[D]** Documented | Stated by a developer, an official publication, or a GDC speaker. |
| **[A]** Analysis | Press, academic, or community interpretation, not an official statement. |
| **[I]** Inference | This document's own synthesis or recommendation. |

Japanese-language interviews are paraphrased in English from the published text. Paraphrases and translations are marked [A] unless the quoted claim is unambiguous in the original.

---

## 0. Executive summary

Cinematic impact in games is not "more cutscenes". Across the FFXVI, FFVII Remake and Kojima material, the same levers keep appearing:

1. **Authored contrast over constant spectacle.** Impact comes from alternating free play with controlled, authored sequences, and from changing the *kind* of experience, not just its size [GDC-PACING][GEMATSU].
2. **Scale is a mechanic, not a number.** FFXVI communicates Eikon power by changing the verbs, the camera, the UI and even the damage-number magnitude, not only the model size [SHACK][GEMATSU][GI-PREVIEW].
3. **Continuity is the cinematic illusion.** In-engine cutscenes, seamless music transitions and cross-faded motion blur do more for immersion than a hard cut to a pre-rendered movie [ANN][UE-FF7R][PRESS-START].
4. **Music is designed after the game is playable.** Soken's team builds reactive arrangements and a "Mini Soken" system that follows the player's pace [REALSOUND][AUTOMATON][DT-SOKEN].
5. **The HUD is a legibility tool first, a fiction second.** FFXVI reverted a more "diegetic-looking" UI because players could not read it during fast combat [VGC][GAMEWATCH-UI].
6. **Kojima treats cutscenes as part of the game**, and the difference between film and games as the player's control of the timeline [INDIEWIRE-KOJIMA]. His "strand" design turns indirect traces of other players into the emotional core [GI-DS][GAMEDEVELOPER-DS].
7. **For a portfolio UI**, the reusable takeaways are a per-section color script, a legible diegetic chrome, purposeful motion, a two-role type system, and optional audio that cross-fades rather than restarts. See [Section 4](#4-actionable-principles-for-a-portfolio-ui).

---

## 1. Final Fantasy series design language

### 1.1 Final Fantasy XVI (Square Enix, Creative Business Unit III, 2023)

**Key staff cited:** producer Naoki Yoshida, director Hiroshi Takai, creative director Kazutoyo Maehiro, art director Hiroshi Minagawa, combat director Ryota Suzuki, composer Masayoshi Soken.

#### Art direction

FFXVI aims for a look that is realistic without being photographic. Minagawa describes the goal as finding "that perfect place in between" Takahashi's original character art and a real, playable world: *"We wanted more emphasis on that original art that we had from Takahashi and figured out a way to base it off this great art and make it real, but not make it photo-real."* **[D]** [GI-ART]

The tone brief came from Takai and Yoshida. Takai wanted a *Game of Thrones* feel, and Yoshida had the team watch the show early in production **[D]** [GI-ART][ANN]. Japanese pop culture is the other half of the reference set: Ultraman, Kamen Rider, Evangelion, Attack on Titan, Gundam and Godzilla all feed the Eikon battles **[D]** [ANN].

Eikon design was driven by a physical metaphor. Takai described the concept as "summon pro wrestling": the Eikons should grapple and use their bodies at close quarters rather than trade ranged magic, which in turn pushed designs toward close-up encounters **[D]** [GI-ART].

#### UI and HUD

Yoshida states two UI principles: make it as simple as possible, showing only necessary information without cluttering the screen; and choose an appearance that does not blend too much into the scenery **[D]** [JEUDVIDEO] (translated).

The first public UI drew complaints that it looked like a fighting game or was too sci-fi. The team redesigned it to fit the fantasy style, then found the new version blended into the world and became hard to read. They reverted to the original because *"the action is very fast... you need those numbers and those graphics to pop out or you're going to miss them."* **[D]** [VGC]

The Eikon battle HUD is deliberately variable. Because each Eikon fight changes genre, the UI changes with it; Yoshida also explains the large top-of-screen HP bars as a consequence of one-on-one fights where raw numbers would not communicate feel or how much battle remains **[D]** [GI-PREVIEW][GAMEWATCH-UI].

Press and community analyses add that the HUD is dense during combat, hidden during story moments, and laid out to mirror the controller; they also criticise clutter from damage numbers and tiny status icons **[A]** [GAMEUX][MEDIUM-UI][NOTE-UI]. These are observations, not team statements.

> **[I]** The FFXVI lesson is not "make the UI diegetic". It is "choose legibility under motion over fictional purity, then strip the HUD when the fiction takes the wheel."

#### Eikon spectacle and set pieces

Each Eikon battle is built around a theme rather than a single reusable boss template. Ifrit versus Garuda is a pro-wrestling match; another battle is a shoot 'em up; another uses a giant enemy's body as the stage **[D]** [GEMATSU][RPGAN]. Yoshida says the team "don't actually use the same exact system twice" **[D]** [GI-PREVIEW].

The genre shifts are story-motivated, not gimmicks. Takai explains that Ifrit versus Garuda feels like an all-out brawl because both characters have lost control at that point in the story **[D]** [GEMATSU]. Combat director Ryota Suzuki adds that Eikon fights are where the focus moves from Clive to the Eikons, so the player's learned Clive verbs are transferred into Ifrit's controls **[D]** [SHACK][GEMATSU].

Production cost is part of the scale story: one Eikon battle can take 10 months to a year, and phases were cut to protect playtime **[D]** [INVERSE-EIKON]. Numbers get extra zeros in Eikon fights to make the hit feel epic **[D]** [SHACK].

#### Combat-to-cutscene flow

Yoshida says everything is in-engine: *"We wanted to keep the players in the world at all times, and not have to break from the action or immersion."* The game has over ten hours of cutscenes **[D]** [ANN].

The Eikon sequences are designed as a roller coaster of ups and downs rather than a hard difficulty wall, and QTEs are used partly to slow the battle and give players a breather **[D]** [SHACK][GEEK]. Battle length was also shortened after playtests showed players tiring **[D]** [DENFAMI].

> **[I]** The flow works because three kinds of continuity are preserved at once: mechanical continuity (same learned verbs), visual continuity (in-engine), and rhythmic continuity (free action alternating with authored beats). A cut would break all three.

---

### 1.2 Final Fantasy VII Remake (Square Enix, 2020)

**Key staff cited:** director Tetsuya Nomura, co-directors Naoki Hamaguchi and Motomu Toriyama, producer Yoshinori Kitase, battle director Teruki Endo.

#### Hybrid ATB/action combat

Hamaguchi is explicit that the action layer serves the ATB core: *"The base of the combat in the remake is the ATB battle system. We retained the original's simple concept of using ATB charges to perform abilities. And the battle action would help players charge their ATB more efficiently or provide a chance opportunity to leverage the usage of ATB."* He describes the action portion as assisting while the ATB portion "scores a goal" **[D]** [UE-FF7R][NERDIST-FF7R].

The reason for real-time control was immersion after the graphical upgrade: removing the boundary between combat and field traversal **[D]** [UE-FF7R]. The team resisted a simple mash-up and instead defined separate roles for the two layers, which is also what makes Classic Mode possible: the AI handles the action while the player handles ATB commands **[D]** [UE-FF7R][VG247-FF7R].

Nomura frames the same constraint from the design side: he did not want a reflex-only game, and wanted elemental weaknesses and strategic party choice intact **[D]** [GI-MAKING-FF7R].

#### Materia UI

Materia carries the original's build-craft identity. Hamaguchi notes that in the original every character could be customized similarly, which blurred character identity; Remake gives each character unique abilities while keeping materia's customization through commands **[D]** [GI-FF7R-QA].

The materia screen is a configuration surface rather than a cinematic one: colored orbs, linked slots, and a detail panel that previews the effect at each level. Community breakdowns document the color coding (magic, support, summon, etc.), the dedicated summon slot, and the link-pair logic **[A]** [LIFESTREAM-MATERIA].

Tactical Mode is the bridge between the menu and the spectacle. Time slows nearly to a stop, the command menu appears, and the character animations keep playing. Kitase says the slowdown is there for players who like to consider tactics, and that *"it does look extremely cool"* is a bonus **[D]** [SE-GAMEPLAY].

> **[I]** The materia UI earns emotional weight through anticipation: the player imagines the build's outcome. It does not need VFX; it needs clear cause and effect.

#### Camera work and visual craft

Kitase confirms that behind-the-scenes AI assists cutscene camera work, working out angles that suit each scene's content **[D]** [PRESS-START].

Hamaguchi describes a deliberate split in the rendering budget. Depth of field is restricted to cutscenes where the camera and assets can be kept stationary, because the game's many translucent particles would disrupt the screen otherwise. Motion blur is subtracted from camera movement during gameplay so blur appears mainly when the character moves, like comic action lines; the amount cross-fades in and out of cutscenes so gameplay blur connects seamlessly to cinematic blur. Lighting follows the same logic: static lights for ambient fill, dynamic lights limited to hero areas, and cutscene-specific lighting applied after field lights are dialed down **[D]** [UE-FF7R].

> **[I]** The cinematic register is not a different renderer. It is a budget switch at the cutscene boundary: more lighting control, more depth of field, different motion blur.

#### Character direction

Hamaguchi says the original's exaggerated expression was a hardware limitation. The remake has voice-over and realistic emotion, so characters can communicate without dialogue **[D]** [GUARDIAN-FF7R].

Nomura says the team did not pursue full photorealism because the original relied on symbolic caricature; realism was kept at a level where the original can still be felt **[D]** [FRONTLINE]. Toriyama adds that when realism made an intimate action natural, such as Cloud holding Tifa, the team took it further **[D]** [INVERSE-WALL].

Detail work was iterative: Cloud's expression when he jumps off the train was redone several times before Nomura approved it, and that scene established the lighting direction for later production **[D]** [UE-FF7R].

#### Modernizing the 1997 iconic moments

The stated philosophy is "respecting the original" **[D]** [GI-FF7R-QA], aiming for a "familiar yet new" experience **[D]** [UE-FF7R]. Midgar's scale was rebuilt to be physically plausible, and the opening was expanded to show everyday city life before the bombing so the player understands what the bombing interrupts **[D]** [PSBLOG-MIDGAR].

Iconic set pieces were re-staged as spectacle. Wall Market and the Honeybee Inn became a dance-battle show, drawing on Las Vegas, the Moulin Rouge and Japanese burlesque **[D]** [UE-FF7R][GI-FF7R-QA]. Toriyama, who directed the Wall Market in the original, pushed for Cloud's dance despite internal objections **[D]** [INVERSE-WALL].

Kitase names the real obstacle: fans' "mental remakes". Favourite scenes had already been beautified in players' imaginations, so the team's respect for the original was the way through **[D]** [FRONTLINE]. Chapter select was added so players could revisit memorable scenes without replaying everything **[D]** [GI-FF7R-QA].

Analyses of the opening note that Aerith's introduction is re-staged: the camera creeps up on her and she seems disoriented, where the original looked straight at the player. That reading is interpretive **[A]** [WITHFATE].

---

## 2. Principles the FF teams use to generate cinematic impact

This section separates the principle, the FF evidence, and the general design literature that supports it.

### 2.1 Framing and composition

- **Principle:** Frame tightness controls information and intensity. Wider frames feel objective; tighter frames feel personal. Compose for the point of view the player is guaranteed to have.
- **Evidence:** A GDC talk on interactive cinematography argues that tighter framing equals intensity, that players read compositions through leading lines and contrast, and that camera cuts must respect screen direction (the 180-degree shorthand) or players lose orientation **[D]** [GDC-THIERY]. A Tomb Raider camera talk describes a documentary-style, handheld, "physical" camera that reacts to explosions and weather **[D]** [GDC-TOMBRAIDER].
- **FF link:** FFXVI puts HP bars at the top of the screen because in 1v1 fights that is the one stable place for the eye **[D]** [GAMEWATCH-UI]. FFVII Remake's cutscene camera is assisted per scene **[D]** [PRESS-START]. The FFVII Remake opening's Aerith framing is analysed as a deliberate re-reading of the original shot **[A]** [WITHFATE].
- **[I] For the portfolio:** treat each viewport as a shot. One focal point, a clear leading line, and a deliberate depth order (title, supporting metadata, ambient decoration).

### 2.2 Lighting and contrast

- **Principle:** Light is the cheapest way to create hierarchy. Contrast isolates the subject and can carry emotion before the writing does.
- **Evidence:** FFVII Remake splits static and dynamic lighting, dials field lights down for cutscenes, and applies scene-specific cinematic lighting **[D]** [UE-FF7R]. Naughty Dog's Uncharted 4 artists describe using darker, blue light for depression and angular silhouettes for tension, with shadows giving "areas of rest" **[D]** [GI-UNCHARTED].
- **FF link:** FFXVI's Eikon fights use massive silhouettes and elemental glow against dark fantasy environments; that is an art-direction reading, not a team statement **[I]**.
- **[I] For the portfolio:** decide the contrast hierarchy before the palette: what is the brightest object, what is mid-value chrome, what recedes. Never let decorative particles out-contrast the primary link or title.

### 2.3 Color scripting

- **Principle:** Plan color at the story level before producing assets. A color script maps each beat to a dominant palette so the art and narrative teams share one vocabulary.
- **Evidence:** The Beast Breaker art interview defines a color script as drawing out the major plot and emotional beats in sequence to work out dominant shapes and colors, aligning art and story early **[D]** [GD-BEASTBREAKER]. In that project, yellow became "safe/home", magenta "corruption", and purple "life" in the desert biome. The Firewatch color script is a documented example of the practice **[A]** [THESIS-COLOR], and Journey's palette progression is a classic case of color carrying the emotional arc **[A]** [THESIS-COLOR].
- **FF link:** FFXVI uses a dark-fantasy base with elemental Eikon accents; FFVII Remake contrasts Mako green with slum browns and neon. These are visible in the art direction interviews but not stated as a formal "color script" **[I]**.
- **[I] For the portfolio:** write a one-line color script per section before choosing any hex value. Example: hero = cold crystal cyan on near-black; project archive = warm amber on graphite; contact = soft rose-gold. Keep one hue family dominant per viewport.

### 2.4 Pacing between gameplay and cutscenes

- **Principle:** Pacing is the relationship between activity, intensity and duration. Alternate high-intensity and low-intensity beats, and use authored scenes as bridges rather than as rewards stacked on rewards.
- **Evidence:** A GDC level-design workshop defines pacing exactly that way and treats cutscenes as a bridge between combat, exploration and puzzle beats **[D]** [GDC-PACING]. Another talk plots narrative tools on two axes - player agency and certainty of delivery - placing cutscenes at high certainty/low agency and environmental storytelling at low certainty/high agency **[D]** [GDC-MENZEL].
- **FF link:** FFXVI cut battle length after playtests showed fatigue **[D]** [DENFAMI]; Eikon fights are designed as roller coasters with QTEs as breathers **[D]** [SHACK][GEEK]. FFVII Remake transitions music and visuals seamlessly between battle, cutscene and exploration **[D]** [PRESS-START]. Kojima also says he adjusts cutscene length by play-through rhythm **[D]** [INDIEWIRE-KOJIMA].
- **[I] For the portfolio:** do not stack two "loud" sections. Sequence like a level: attention-grabbing hero, quiet reading, dense project proof, human note, calm close.

### 2.5 Score timing

- **Principle:** Music should follow the play experience, not the other way around. Build it after the game is playable, then synchronize it to player pace rather than forcing the player to a fixed loop.
- **Evidence:** Soken calls his policy "game experience first": wait until the game is nearly complete and playable before finishing the music **[D]** [REALSOUND][DENFAMI]. The team wrote 300+ tracks, tied recurring melodies to characters and regions, and made battle tracks share one melody that escalates in arrangement from normal fight to Dominant fight **[D]** [REALSOUND][PSBLOG-SOKEN]. The "Mini Soken" system edits and adjusts the OST in real time to match the player's pace, synchronizing music and scene sequence **[D]** [AUTOMATON]. Soken also describes the goal as giving every playstyle the same musical experience regardless of skill **[D]** [DT-SOKEN].
- **FF link:** FFVII Remake cross-fades music between battle, cutscene and exploration and changes the arrangement to match the action **[D]** [PRESS-START].
- **[I] For the portfolio:** if audio is used, cross-fade between sections, drive intensity from interaction (hover/scroll), and default to muted. Music that restarts on navigation feels like a ringtone; music that continues feels like a world.

### 2.6 HUD behavior

- **Principle:** The HUD is a service to the player's decisions. Match the display form to the task, hide what is not needed, and do not confuse fictional plausibility with readability.
- **Evidence:** FFXVI's UI history is the strongest example: a more diegetic redesign was reverted because it became unreadable in fast action **[D]** [VGC]. Yoshida's stated principles are simplicity and not blending into the scenery **[D]** [JEUDVIDEO]. FFVII Remake's Tactical Mode deliberately slows time to foreground the command menu **[D]** [SE-GAMEPLAY].
- **General support:** Dead Space's diegetic RIG interface is the canonical immersion-first case, and its designer describes keeping the inventory in real time to preserve tension **[D]** [GDC-DEADSPACE][INVENTING-DEADSPACE]. An empirical study comparing HUDs, diegetic displays and spatial representations found no single best display type; the right choice depends on the information and the task **[D]** [YORK-UI].
- **[I] For the portfolio:** keep persistent chrome minimal, reveal deeper controls on focus/hover, and reserve diegetic treatment for decoration, not for labels the user must read.

### 2.7 Transitions

- **Principle:** Transitions are where the cinematic illusion is won or lost. Preserve continuity of camera, music and control across the boundary.
- **Evidence:** FFXVI keeps everything in-engine to avoid leaving the world **[D]** [ANN]. FFVII Remake cross-fades motion blur between gameplay and cutscene and cross-fades music **[D]** [UE-FF7R][PRESS-START]. Kojima describes the MGSV ideal as one-shot cutscenes that transition smoothly into gameplay with a documentary touch **[D]** [EUROGAMER-KOJIMA]. God of War's no-cut camera is a well-known GDC case study **[D]** [GDC-GOW].
- **[I] For the portfolio:** prefer shared-element transitions and scroll-linked reveals over hard cuts or white flashes. If a section changes mode (menu open, project expanded), animate the same element into its new role.

### 2.8 Particle and VFX language

- **Principle:** VFX needs a grammar and a budget. Different contexts get different effects, and effects must never destroy readability.
- **Evidence:** The FFVII Remake VFX team categorizes effects into battle, environment, cinematic and UI/minigame, and notes that battle effects are built as reusable assets while cinematic effects are built for specific camera views **[D]** [CGWORLD-FF7R]. FFXVI's combat HUD is criticized by community reviewers for competing with heavy particle effects **[A]** [GAMEUX][MEDIUM-UI].
- **[I] For the portfolio:** define three tiers - ambient (dust motes), directional (speed lines on scroll), accent (crystal glint on hover) - and cap the number of simultaneous effects. Disable decorative layers under `prefers-reduced-motion`.

### 2.9 Emotional beats

- **Principle:** Spectacle should be an emotional argument. The mechanics, music and framing should all point at the same feeling.
- **Evidence:** FFXVI designs Eikon fights around what the characters feel at that story moment: loss of control becomes a brawl, scale becomes a shoot 'em up stage **[D]** [GEMATSU]. Soken ties Eikon battle music to the Dominant's character melody **[D]** [SHACK]. FFVII Remake preserves access to memorable scenes through chapter select because those moments carry the emotional payload **[D]** [GI-FF7R-QA]. Kojima says he wants the ending credits to leave the player with something to think about **[D]** [SHMUP-MGS97].
- **[I] For the portfolio:** structure the page as three emotional beats - awe (hero), trust (projects and proof), invitation (contact) - and let color, motion and copy all serve the same beat.

---

## 3. Hideo Kojima's game design principles

### 3.1 Structuring narrative in games

Kojima's early stated goal for Metal Gear Solid was a "cinematic or literary experience" in which the player finishes and thinks *"ah... I understand now."* He also wanted to avoid tedious scenes of characters "blabbering at each other for 4 or 5 minutes" **[D]** [SHMUP-MGS97].

His later work moved storytelling out of cutscenes and into systems and player progress. In MGSV he describes a less linear approach: cutscenes come together piece by piece based on each player's individual progress **[D]** [XBOXWIRE-MGSV], and background arrives through item pickups and cassette tapes rather than five-minute exposition scenes **[D]** [EUROGAMER-KOJIMA].

He is explicit about the open-world tension: the player can go anywhere, but the story needs certain routes, and he wants the player to feel they are making the decision **[D]** [VARIETY-DS]. Death Stranding goes further by making death itself non-standard: there is no conventional game over, the world gains craters that persist, and time does not rewind **[D]** [FAMITSU-DS].

### 3.2 Player agency within authored sequences

Kojima's authored sequences work by leaving space. In Ground Zeroes he deliberately kept long cutscenes to the intro and outro and stayed away from them in the middle **[D]** [EUROGAMER-KOJIMA]. In Death Stranding, the social layer is optional and indirect: players can contribute structures and traces, or ignore the system entirely, and the world changes accordingly **[D]** [GAMEREACTOR-DS].

The "likes" system is the clearest example of his intent. Kojima resisted making likes a currency or reputation score: *"Giving 'likes' is giving unconditional love."* The point is not a reward loop but a positive gesture in a deliberately bleak world **[D]** [GI-DS].

### 3.3 Cutscene language

Kojima does not see cutscenes as interruptions: *"For me, cutscenes are part of the game"* **[D]** [INDIEWIRE-KOJIMA]. He distinguishes film and games by timeline control: in film the creator chooses exactly what is shown and heard; in games the player decides, can skip, and cannot be fully planned for **[D]** [INDIEWIRE-KOJIMA].

Craft-wise, MGSV pushed toward long single takes and a "documentary touch" **[D]** [EUROGAMER-KOJIMA]. Analysis of the result argues that the single take uses film language in a way film cannot: the virtual camera is unbound by gravity and can stay intimate with one character through impossible spaces **[A]** [POPMATTERS-MGSV].

Sound is part of the language. In the 1997 MGS interview, Kojima names audio as the second source of tension after vision, citing the dread of hearing dead leaves crunch without knowing where the sound comes from **[D]** [SHMUP-MGS97].

### 3.4 "Strand" design

Kojima introduced the term as a third tool after sticks and ropes: *"In Death Stranding, there will be the equivalent of sticks. But also, I want to tie people together with the equivalent of ropes."* He explicitly says it is not a simple multiplayer swap of guns for ropes **[D]** [WIRED-2016].

Mechanically, players leave structures, paths and objects in a shared asynchronous world; other players see traces rather than faces. Kojima describes the resulting feeling as recognizing that *"there is someone really similar to me who felt this loneliness"* **[D]** [GAMEDEVELOPER-DS]. A Game Developer analysis reads this as "entwined meaningful play", where one player's action becomes part of another's world without direct interaction **[A]** [GAMEDEVELOPER-STRAND].

### 3.5 Attention to detail

Kojima's detail work is a believability strategy. In Death Stranding, Sam sleeps, eats, bathes and excretes; Kojima argues that omitting those needs would be unnatural for a character carrying heavy loads across a country **[D]** [FAMITSU-DS]. The private room exists as a tonal counterweight to the harsh journey: a place where the player can care for Sam rather than control him **[D]** [FAMITSU-DS].

His production involvement is similarly hands-on: he edits every trailer and attends motion-capture shoots to protect the final cut **[D]** [EUROGAMER-KOJIMA]. Casting is treated like film casting, not like hiring voice actors **[D]** [INDIEWIRE-KOJIMA].

### 3.6 Games as entertainment and experience

Kojima's position is consistent across decades: a game must first work as entertainment, then leave something behind. In 1997: *"You've got to have an entertaining side, like a Hollywood action movie. It's got to be fun as a game, and the intrigue of the world should gradually pull you in more and more, and by the ending credits you should be left with something to think about."* **[D]** [SHMUP-MGS97]

In 1999 he used a harder metaphor: *"a game isn't a painting. No one wants a knife that won't cut."* The point is that usability comes before artistic intention **[D]** [SHMUP-KOJIMA99].

The Creative Gene adds the forward-looking version: he wants players to experience things only possible in video games and never done before, and he notes that you cannot know whether a game is fun until you play it **[D]** [GI-KOJIMA-BOOK]. His reluctance to over-explain his endings is the same instinct: if the creator says "I drew an apple", it stops being art **[D]** [INDIEWIRE-KOJIMA].

> **[I]** Kojima's philosophy is a two-layer contract: entertainment is the entry fee, and emotional or aesthetic residue is the point. The game must be playable first, or the message never arrives.

---

## 4. Actionable principles for a portfolio UI

This section translates the research into concrete, reusable rules for the crystal-portfolio (Astro, single page, FF-inspired UI, project archive). Durations and ratios are recommendations **[I]**, not documented facts.

### 4.1 Color scripting

- Write a **one-line color script per section** before picking values: e.g. hero "crystal cyan on deep night", projects "amber on graphite", about "soft ivory on blue-black", contact "rose-gold warmth".
- Keep **one dominant hue family per viewport**. Use temperature, not rainbow variety, to distinguish sections.
- Reserve the **most saturated color for interaction** (links, active nav, focus rings). Never spend it on decoration.
- Use value contrast to build hierarchy first; hue is the second tool.
- Check every text/background pair against **WCAG AA** (4.5:1 body, 3:1 large text). Color alone must never signal state.

### 4.2 Diegetic UI

- Make the **chrome** feel like the world (crystal glass, angular brackets, thin luminous rules), but keep **labels** plain and non-diegetic.
- Persistent frame: minimal. Deep controls (filters, project details, nav overflow) appear on focus or hover.
- If a menu is styled as an in-world object, it still needs a **predictable reading order**, a visible focus state, and keyboard/screen-reader order that matches the visual order.
- Borrow FFXVI's rule: **legibility under motion beats fictional purity**, then hide the HUD when the user is reading.

### 4.3 Motion

- Motion only for state change: section entrance, card expansion, navigation. No idle animation on text.
- Reuse **one motion vocabulary**: one easing family, one direction logic ("crystal shards converge", not random fades).
- Suggested budgets: 120-200 ms for button/hover feedback, 240-360 ms for panel expansion, 500-700 ms for section reveals. Stagger lists by 40-80 ms, never more than 6 items.
- Cross-fade visual states like FFVII Remake cross-fades motion blur; avoid hard cuts and white flashes.
- Honor `prefers-reduced-motion`: replace translation and parallax with opacity, and stop all ambient particles.

### 4.4 Typography

- Use **two roles**: a display face for title-card moments (hero name, section titles, project titles) and a highly legible UI face for body, metadata and controls.
- Build a **cinematic hierarchy**: oversized display title, small tracked-out eyebrow label, comfortable body measure (60-75 characters).
- Use all-caps only for short labels; add generous letter-spacing at small sizes. Never set long text in caps.
- Keep a **type scale with no more than 5 steps**, and let the display face shrink in the project archive rather than switching to a third family.
- Ensure loading of display fonts does not block first paint; use `font-display: swap`.

### 4.5 Audio-visual pacing

- Default to **silent**. If ambient audio exists, provide a visible mute control that persists, and start muted on first visit.
- If audio is enabled, **cross-fade between sections** and drive intensity from interaction, not from a fixed loop. Never autoplay voice.
- Sound effects, if any, should be short, low-volume and tied to meaningful actions (opening a project, switching sections).
- Pace the page as acts: hero (awe), archive (proof), about (human), contact (invitation). Alternate dense and quiet sections; do not stack two spectacle blocks.
- Enforce **one spectacle per viewport**: one large visual moment, then breathing room.

### 4.6 Composition and framing

- Treat every section as a shot: one focal point, one leading line, one depth order.
- Use cinematic aspect ratios for project media; use vignettes and gradients to isolate subjects rather than to decorate.
- Keep a shared alignment grid so the "camera" feels stable between sections.
- For the archive, prefer a calm list rhythm over a grid of equally loud cards; metadata should recede behind project names.

### 4.7 VFX language

- Three tiers only: **ambient** (slow motes, low opacity), **directional** (scroll-linked speed lines or shard drift), **accent** (one glint on hover or focus).
- Cap simultaneous effects; disable the ambient tier on mobile, low-power devices, and reduced motion.
- Effects must never reduce text contrast or overlap interactive hit areas.

### 4.8 HUD behavior

- Hide chrome while reading; reveal it on scroll direction, focus, or hover.
- Sticky navigation with an active-section indicator, styled as a thin crystal line rather than a heavy bar.
- Group project metadata (language, stars, pushed date) in a small secondary line; do not let it compete with the title.
- Mirror the controller idea: place navigation where the user's attention already is (top or side), and keep it spatially stable.

### 4.9 Accessibility and engineering constraints

- Semantic headings, a skip link, visible focus rings, alt text for project media, and `aria-expanded` on disclosures.
- Test in both light and dark appearance if both are offered; the FF aesthetic is dark-first, so the light variant needs its own contrast pass.
- Respect `prefers-reduced-motion` and `prefers-color-scheme` at the CSS level.
- Keep decorative layers `aria-hidden` and out of the tab order.

### 4.10 Anti-patterns to avoid

- Fully diegetic menus that slow navigation (a criticism of FFXVI's menu transitions) **[A]** [MEDIUM-UI].
- Particle overload behind text (a criticism of FFXVI combat readability) **[A]** [GAMEUX].
- A fighting-game HUD aesthetic without a reason (the fan reaction that FFXVI first faced) **[D]** [VGC].
- Unskippable or over-long cinematic sequences (Kojima's own stated concern in 1997) **[D]** [SHMUP-MGS97].
- Color as the only signal, or motion that ignores accessibility settings.

---

## 5. What is documented, what is analysis, what is inference

| Claim area | Status |
| --- | --- |
| FFXVI Eikon battle themes, in-engine cutscenes, UI rationale, music process | Documented in developer interviews [D]. |
| FFVII Remake ATB roles, materia intent, cutscene lighting/DOF/motion blur, camera AI | Documented in developer interviews [D]. |
| Kojima's statements on cutscenes, strand design, likes, detail, game-first philosophy | Documented in interviews and his book [D]. |
| "HUD is cluttered", "menu transitions are slow", "Aerith's opening shot is re-staged" | Press/community analysis [A]. |
| Portfolio-specific durations, palettes, and rules in Section 4 | Inference and recommendation [I]. |

---

## Sources

All sources accessed **2026-12-17**. Entries that are not cited inline are included as further reading consulted during the research.

### Final Fantasy XVI

| Tag | Source | Type | Link |
| --- | --- | --- | --- |
| GI-ART | Game Informer, "Creating The Look Of Final Fantasy 16", 2023-06-06 | Developer interview | https://gameinformer.com/exclusive-feature/2023/06/06/creating-the-look-of-final-fantasy-16 |
| GI-BUILD | Game Informer, "How To Build A New Final Fantasy: An Interview With Creative Business Unit III", 2023-06-06 | Developer interview | https://gameinformer.com/exclusive-feature/2023/06/06/how-to-build-a-new-final-fantasy-an-interview-with-creative-business |
| GI-PREVIEW | Game Informer, "An Interview With Naoki Yoshida On Eikons, Boss Fights, And When We'll See More", 2022-06-21 | Developer interview | https://gameinformer.com/preview/2022/06/21/an-interview-with-naoki-yoshida-on-eikons-boss-fights-and-when-well-see-more |
| ANN | Anime News Network, "Final Fantasy XVI Producer Naoki Yoshida on the Game's Anime Influences and Design Philosophy", 2023-10-20 | Developer interview | https://www.animenewsnetwork.com/interview/2023-10-20/final-fantasy-xvi-producer-naoki-yoshida-on-the-game-anime-influences-and-design-philosophy/.201560 |
| GEMATSU | Gematsu, "Final Fantasy XVI interview with producer Naoki Yoshida, director Hiroshi Takai, and combat lead Ryota Suzuki", 2023-02-28 | Developer interview | https://www.gematsu.com/2023/02/final-fantasy-xvi-interview-with-producer-naoki-yoshida-director-hiroshi-takai-and-combat-lead-ryota-suzuki |
| RPGAN | RPGFan, "Final Fantasy XVI Media Tour: Developer Roundtable Interview", 2023-02-28 | Developer roundtable | https://www.rpgfan.com/feature/final-fantasy-xvi-media-tour-developer-interview |
| VGC | VGC, "Square Enix changed Final Fantasy 16's UI following fan feedback, then changed it back", 2023-05-29 | Press report quoting Yoshida | https://www.videogameschronicle.com/news/square-enix-changed-final-fantasy-16s-ui-following-fan-feedback-then-changed-it-back |
| GAMEWATCH-UI | Game Watch, FFXVI interview with Naoki Yoshida, Hiroshi Takai, Kazutoyo Maehiro, 2022-11-04 | Developer interview (Japanese) | https://game.watch.impress.co.jp/docs/interview/1448989.html |
| JEUDVIDEO | jeuxvideo.com, "Final Fantasy 16: Open world, personnages jouables, invocations...", 2022-06-22 | Developer interview (French) | https://www.jeuxvideo.com/news/1589263/final-fantasy-16-open-world-personnages-jouables-invocations-le-producteur-du-jeu-repond-a-toutes-nos-questions-en-interview.htm |
| GEEK | Geek Culture, "Final Fantasy XVI's Naoki Yoshida (Yoshi-P) Defends Quick Time Events And Embraces The Action Genre Via RPG", 2023-02-27 | Developer interview | https://geekculture.co/geek-interview-final-fantasy-xvi-naoki-yoshida-yoshi-p |
| INVERSE-EIKON | Inverse, "A Crucial Boss Fight in 'Final Fantasy 16' Was Almost Cut", 2023-08-14 | Developer interview | https://www.inverse.com/gaming/final-fantasy-16-xvi-eikon-battle-suzuki |
| SHACK | Shacknews, "How Final Fantasy 16 embraces change to push the series legacy forward", 2023-06-15 | Developer interview | http://www.shacknews.com/article/135952/final-fantasy-16-e7-interview |
| DT-SOKEN | Digital Trends, "Final Fantasy XVI's most impressive innovations are the ones you can hear", 2023-06-30 | Developer interview | https://www.digitaltrends.com/gaming/final-fantasy-16-masayoshi-soken-interview |
| GI-MUSIC1 | Game Informer, "The Music Of Final Fantasy 16: Part 1 - Creating The Prelude", 2023-06-02 | Developer interview | https://gameinformer.com/exclusive-feature/2023/06/02/the-music-of-final-fantasy-16-part-1-creating-the-prelude |
| GI-MUSIC4 | Game Informer, "The Music Of Final Fantasy 16: Part 4 - The Sound", 2023-06-05 | Developer interview | https://gameinformer.com/exclusive-feature/2023/06/05/the-music-of-final-fantasy-16-part-4-the-sound |
| GW-SOKEN | Game Watch, FFXVI composer Masayoshi Soken interview, 2023-07-21 | Developer interview (Japanese) | https://game.watch.impress.co.jp/docs/interview/1515635.html |
| REALSOUND | Real Sound Tech, FFXVI soundtrack article with Soken, Ishikawa and Imamura, 2023-07-21 | Developer interview (Japanese) | https://realsound.jp/tech/2023/07/post-1379808.html |
| PSBLOG-SOKEN | PlayStation.Blog, "FFXVI composer Masayoshi Soken's exclusive look at the soundtrack", 2023-07-19 | Official blog | https://blog.playstation.com/2023/07/19/ffxvi-composer-masayoshi-sokens-exclusive-look-at-the-soundtrack |
| AUTOMATON | AUTOMATON WEST, "Final Fantasy XVI's fascinating 'Mini Soken System' takes player immersion to a new level", 2023-07-19 | Press summary of Soken interview | https://automaton-media.com/en/news/20230719-20168 |
| DENFAMI | Denfaminicogamer, post-completion FFXVI development team interview, 2023-05-22 | Developer interview (Japanese) | https://news.denfaminicogamer.jp/interview/230522w |
| AUTODESK | Autodesk, "SQUARE ENIX delivers standout visuals for FINAL FANTASY XVI with the help of Autodesk solutions", 2024-06-27 | Developer production case study | https://blogs.autodesk.com/media-and-entertainment/2024/06/27/square-enix-delivers-standout-visuals-for-final-fantasy-xvi-with-the-help-of-autodesk-solutions |
| CEDEC | 4Gamer, CEDEC 2023 FFXVI combat design session report, 2023-08-25 | Conference report | https://www.4gamer.net/games/529/G052958/20230825068/ |
| GAMEMAKERS | GameMakers, CEDEC 2023 FFXVI battle design report, 2023-10-11 | Conference report (Japanese) | https://gamemakers.jp/article/2023_10_11_48669/ |
| GAMER-CEDEC | Gamer.ne.jp, CEDEC 2023 FFXVI session report, 2023-08-24 | Conference report (Japanese) | https://www.gamer.ne.jp/news/202308240070 |
| GAMEUX | GameUX.dev, "UI UX Design Review: Final Fantasy XVI (16)", 2025-02-28 | Community analysis | https://gameux.dev/ui-ux-design-review-final-fantasy-xvi-16 |
| MEDIUM-UI | Medium (I_am_PD), "The Final Fantasy XVI interface - a Cabinet of Curiosities", 2023-09-11 | Community analysis | https://medium.com/@I_am_PD/the-final-fantasy-xvi-interface-a-cabinet-of-curiosities-c0fc7fc554b1 |
| NOTE-UI | note.com (HANYU, Koji), FFXVI UI as infographics, 2023-07-16 | Community analysis (Japanese) | https://note.com/gaussbeam/n/n02037934f3b2 |

### Final Fantasy VII Remake

| Tag | Source | Type | Link |
| --- | --- | --- | --- |
| UE-FF7R | Unreal Engine, "How Square Enix leveraged Unreal Engine to modernize FINAL FANTASY VII REMAKE", 2020-06-30 | Developer interview | https://www.unrealengine.com/en-US/developer-interviews/how-square-enix-leveraged-unreal-engine-to-modernize-final-fantasy-vii-remake |
| GI-FF7R-QA | Game Informer, "Final Fantasy VII Remake Creators Answer Our Questions About Summons, Combat, And Dance Scenes", 2020-04-10 | Developer Q&A | https://www.gameinformer.com/afterwords/2020/05/21/final-fantasy-vii-remake-creators-answer-our-questions-about-summons-combat |
| GI-MAKING-FF7R | Game Informer, "The Making Of Final Fantasy VII Remake", 2024-01-08 | Making-of feature | https://gameinformer.com/2024/01/08/the-making-of-final-fantasy-vii-remake |
| VG247-FF7R | VG247, "Final Fantasy 7 Remake interview", 2020-03-02 | Developer interview | https://www.vg247.com/final-fantasy-7-remake-interview |
| PUSH-FF7R | Push Square, "Interview: Final Fantasy VII Remake Producer and Co-Director on Development, Launch, and Being Grateful for the Fans", 2020-04-10 | Developer interview | https://www.pushsquare.com/news/2020/05/interview_final_fantasy_vii_remake_producer_and_co-director_on_development_launch_and_being_grateful_for_the_fans |
| SE-GAMEPLAY | Square Enix Blog, "So how does FINAL FANTASY VII REMAKE actually play?", 2019-09-12 | Official blog | https://www.square-enix-games.com/en_US/news/final-fantasy-vii-remake-gameplay |
| SE-PREVIEW | Square Enix Blog, "FINAL FANTASY VII REMAKE preview: a closer look at combat", 2020-03-05 | Official blog | https://www.square-enix-games.com/en_US/news/final-fantasy-vii-remake-preview-combat |
| PSBLOG-COMBAT | PlayStation.Blog, "How Combat in Final Fantasy VII Remake Blends the Best of Both Worlds", 2019-06-12 | Press hands-on | https://blog.playstation.com/2019/06/12/how-combat-in-final-fantasy-vii-remake-blends-the-best-of-both-worlds |
| NERDIST-FF7R | Nerdist, FFVII Remake creators interview, 2020-04-10 | Developer interview | https://nerdist.com/article/final-fantasy-vii-remake-interview-yoshinori-kitase-naoki-hamaguchi/ |
| GUARDIAN-FF7R | The Guardian, "Final Fantasy VII Remake's creators on updating one of the world's most loved games", 2020-07-06 | Developer interview | https://www.theguardian.com/games/2020/jul/06/final-fantasy-vii-remake-creators-on-updating-one-of-the-worlds-most-loved-games |
| INVERSE-WALL | Inverse, "'FF7 Remake' director reveals how he fought for Cloud's 'cool dance moves'", 2021-07-14 | Developer interview | https://www.inverse.com/gaming/ff7-remake-interview-wall-market-yoshinori-kitase-motomu-toriyama |
| PSBLOG-MIDGAR | PlayStation.Blog, "Final Fantasy VII Remake Creators Discuss Rebuilding Midgar", 2020-03-06 | Developer commentary | https://blog.playstation.com/2020/03/06/final-fantasy-vii-remake-creators-discuss-rebuilding-midgar |
| FRONTLINE | FrontlineJP, "Final Fantasy VII Remake Interview with Nomura and Kitase", 2020-04-17 | Translation of Famitsu interview | https://www.frontlinejp.net/2020/04/17/final-fantasy-vii-remake-interview-with-nomura-tetsuya-and-kitase-yoshinori |
| LIFESTREAM-MATERIA | The Lifestream, "Materia Menu First Look + New Screens and Renders", 2019-09-24 | Community analysis | https://thelifestream.net/news/final-fantasy-vii-remake/41455/materia-menu-first-look-new-screens-and-renders |
| IGN-FF7R | IGN, "Final Fantasy 7 Remake's New Battle System Is a Little like Fallout's VATS", 2019-06-20 | Press hands-on | https://www.ign.com/articles/2019/06/20/final-fantasy-7-remakes-battle-system-is-a-brilliantly-tactical-reinvention-e3-2019 |
| CGWORLD-FF7R | CGWorld, "FINAL FANTASY VII REMAKE (3) VFX & Lighting", 2020-12-23 | Developer production feature (Japanese) | https://cgworld.jp/feature/202012-ffvll-03.html |
| PRESS-START | Press Start Australia, "Final Fantasy VII Remake's Yoshinori Kitase On Delays, Splitting the Story and Adapting To The Times", 2020-03-02 | Developer interview | https://press-start.com.au/features/2020/03/02/final-fantasy-vii-remakes-yoshinori-kitase-on-delays-splitting-the-story-and-adapting-to-the-times |
| WITHFATE | With a Terrible Fate, "What's in an Opening? A Tale of Two Title Scenes", 2020-05-07 | Community analysis | https://withaterriblefate.com/2020/05/07/final-fantasy-vii-remake-opening-scene |
| INSIDE-FF7R | Inside Games, "『FF7 リメイク』10名の開発陣が語る新映像を公開", 2020-03-16 | Developer video summary (Japanese) | https://www.inside-games.jp/article/2020/03/16/127897.html |

### Hideo Kojima

| Tag | Source | Type | Link |
| --- | --- | --- | --- |
| SHMUP-MGS97 | shmuplations, "Metal Gear Solid - 1997 Developer Interview" | Translated Famitsu interview | https://shmuplations.com/metalgearsolid1997 |
| SHMUP-KOJIMA99 | shmuplations, "Hideo Kojima - 1999 Developer Interview" | Translated interview | https://shmuplations.com/kojima |
| XBOXWIRE-MGSV | Xbox Wire, "Metal Gear Solid V Q&A with Hideo Kojima", 2013-12-09 | Developer interview | https://news.xbox.com/en-us/2013/12/09/games-mgs-v-qa-with-hideo-kojima |
| EUROGAMER-KOJIMA | Eurogamer, "War has changed. But has Hideo Kojima?", 2014-03-14 | Developer interview | https://www.eurogamer.net/war-has-changed-but-has-hideo-kojima |
| VARIETY-DS | Variety, "'Death Stranding' is a 'Playground of Possibilities' Will Make You Cry", 2019-04-26 | Developer interview | https://variety.com/2019/gaming/features/death-stranding-hideo-kojima-norman-reedus-1203198264 |
| WIRED-2016 | WIRED, "Hideo Kojima, the Legendary Creator of Metal Gear Solid on Death Stranding, His Weird New Game", 2016-06-22 | Developer interview | https://www.wired.com/2016/06/hideo-kojima-death-stranding-interview |
| GI-DS | Game Informer, "Hideo Kojima Answers Our Questions About Death Stranding", 2019-09-16 | Developer interview | https://gameinformer.com/interview/2019/09/16/hideo-kojima-answers-our-questions-about-death-stranding |
| FAMITSU-DS | Famitsu, Death Stranding Kojima interview, 2019-10-08 | Developer interview (Japanese) | https://www.famitsu.com/news/201910/09184726.html |
| GAMEDEVELOPER-DS | Game Developer, "Kojima details the subtly social gameplay of Death Stranding", 2019-09-16 | Press summary | https://www.gamedeveloper.com/game-platforms/kojima-details-the-subtly-social-gameplay-of-i-death-stranding-i- |
| GAMEDEVELOPER-STRAND | Game Developer, "Strand Game, trying to understand (and explain)", 2020-04-13 | Community analysis | https://www.gamedeveloper.com/design/strand-game-trying-to-understand-and-explain- |
| GAMEREACTOR-DS | Gamereactor, "Talking Death Stranding with Hideo Kojima", 2019-09-16 | Developer interview | https://www.gamereactor.eu/talking-death-stranding-with-hideo-kojima |
| GI-KOJIMA-BOOK | GamesIndustry.biz, "Hideo Kojima: The making of a video game auteur", 2021-11-19 | Book review/analysis quoting The Creative Gene | https://www.gamesindustry.biz/hideo-kojima-the-making-of-a-video-game-auteur |
| INDIEWIRE-KOJIMA | IndieWire, "Hideo Kojima on 'Death Stranding 2,' the Sequel's Big Changes and Improvements Post-Pandemic...", 2025-08-07 | Developer interview | https://www.indiewire.com/features/interviews/death-stranding-2-hideo-kojima-interview-1235143146/ |
| POPMATTERS-MGSV | PopMatters, "Should Hideo Kojima Just Go Make a Movie, Already?", 2016-01-28 | Critical analysis | https://www.popmatters.com/hideo-kojima-metal-gear-solid |
| GUARDIAN-KOJIMA | The Guardian, "Hideo Kojima: 'Metal Gear questions US dominance of the world'", 2014-07-18 | Developer interview | http://www.theguardian.com/technology/2014/jul/18/hideo-kojima-interview-metal-gear-solid-phantom-pain |
| WIRED-GDC09 | WIRED, "Metal Gear's Hideo Kojima Talks Conflict Between Games, Stories", 2009-03-26 | GDC report | https://www.wired.com/2009/03/of-the-worlds-t |

### General game design, camera, UI, color and pacing

| Tag | Source | Type | Link |
| --- | --- | --- | --- |
| GDC-THIERY | Adam Thiery (Ubisoft), "Interactive Cinematography", GDC 2007 slides | GDC talk | https://media.gdcvault.com/gdc07/slides/S4395i1.pdf |
| GDC-CAMERA-FUND | Mark Haigh-Hutchinson, "Fundamentals of Real-Time Camera Design", GDC 2005 | GDC slides/paper | https://media.gdcvault.com/gdc05/slides/GD_Haigh-Hutchinson_FundamentalsReal-TimeCameraDesign.pdf |
| GDC-50CAM | John Nesky (thatgamecompany), "50 Camera Mistakes", GDC Vault | GDC talk | https://gdcvault.com/play/1020460/50-Camera |
| GDC-TOMBRAIDER | "Creating an Emotionally Engaging Camera in Tomb Raider", GDC 2013 slides | GDC talk | https://media.gdcvault.com/gdc2013/slides/822486GDC13_Creating_an_emotionally_engaging_camera_in_Tomb_Raider.pdf |
| GDC-PACING | Joel Burgess, Matt Scott, Lee Perry, "Level Design Workshop Section Three: Pacing", GDC China 2014 | GDC slides | https://media.gdcvault.com/gdcchina14/presentations/833762_JoelBurgess_MattScott_LeePerry_3_Pacing_EN.pdf |
| GDC-MENZEL | Menzel, "A Narrative Approach to Level Design", GDC 2017 upload | GDC slides | https://media.gdcvault.com/gdc2017/Presentations/Menzel_Narrative%20Approach%20Level%20Design.pdf |
| GDC-TLOU2-PACING | Evan Hill, "Interactive Pacing Design Ft. The Last of Us Part II", GDC 2022 | GDC slides | https://media.gdcvault.com/GDC+2022/Speaker+Slides/Interactive+Pacing+Design_Hill_Evan.pdf |
| GDC-DEADSPACE | Dino Ignacio (Visceral Games), "Crafting Destruction: The Evolution of the Dead Space User Interface", GDC 2013 | GDC talk | https://www.gdcvault.com/play/1017723/Crafting-Destruction-The-Evolution-of |
| POLYGON-DEADSPACE | Polygon, "Deliberately diegetic: Dead Space's lead interface designer chronicles the UI's evolution at GDC", 2013-03-31 | Press report | https://www.polygon.com/2013/3/31/4166250/dead-space-user-interface-gdc-2013 |
| INVENTING-DEADSPACE | Inventing Interactive, "Interview: Dino Ignacio (Dead Space)", 2013-07-10 | Developer interview | http://inventinginteractive.com/2013/07/10/interview-dino-ignacio-dead-space |
| GD-DIEGESIS | Game Developer, "Diegesis and designing for immersion", 2018-08-01 | Analysis | https://www.gamedeveloper.com/design/diegesis-and-designing-for-immersion |
| YORK-UI | MacKenzie et al., "An empirical comparison of first-person shooter information displays: HUDs, diegetic displays, and spatial representations", York University, 2018 | Academic study | https://www.yorku.ca/mack/ec2018.pdf |
| GD-BEASTBREAKER | Game Developer, "How color scripting conveyed the emotional arcs of Beast Breaker", 2022-04-29 | Developer interview | http://www.gamedeveloper.com/art/how-color-scripting-conveyed-the-emotional-arcs-of-beast-breaker |
| THESIS-COLOR | Aino Kauranen, "How Colours Guide the Player in Video Games", 2023-05-11 | Academic thesis | https://www.theseus.fi/bitstream/handle/10024/796721/Kauranen_Aino.pdf |
| GI-UNCHARTED | Game Informer, "The Secret Depth Of Uncharted 4's Art Design", 2015-01-21 | Developer interview | https://gameinformer.com/b/features/archive/2015/01/21/the-secret-depth-of-uncharted-4-s-art-design |
| GD-COLOR | Game Developer, "Color in Video Games: How to Choose a Palette", 2017-04-11 | Analysis | https://www.gamedeveloper.com/design/color-in-video-games-how-to-choose-a-palette |
| GDC-GOW | Dori Arazi (Sony Santa Monica), "Creating a Deeper Emotional Connection: The Cinematography of 'God of War'", GDC Vault | GDC talk | http://gdcvault.com/play/1025986/Creating-a-Deeper-Emotional-Connection |
| GDC-ENVDESIGN | Miriam Bellard (Rockstar North), "Environment Design as Spatial Cinematography: Theory and Practice", GDC Vault | GDC talk | http://gdcvault.com/play/1025736/Environment-Design-as-Spatial-Cinematography |
| GD-GAMEUI | Game Developer, "Game UI Discoveries: What Players Want", 2010-02-23 | Analysis | https://www.gamedeveloper.com/design/game-ui-discoveries-what-players-want |
