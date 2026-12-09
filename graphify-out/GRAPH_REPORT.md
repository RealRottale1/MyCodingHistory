# Graph Report - MyCodingHistory  (2026-12-08)

## Corpus Check
- Large corpus: 1226 files · ~80,204 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 950 nodes · 1390 edges · 58 communities (45 shown, 13 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 43 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- web/main.js group
- weaponBow group
- weaponHands group
- script.js group
- arrow group
- RecursiveTreeSimulator/main.js group
- redBattleUndyingCopy/main.js group
- render.js group
- BattleForLyrinth/main.js group
- weaponGoldSword group
- My Coding History portfolio ho group
- NotWECIBMCSimulator/main.js group
- scratchHistoryTemplateLoader.j group
- Creature group
- goblin group
- replitHistoryTemplateLoader.js group
- vsStudioHistoryTemplateLoader. group
- studioHistoryTemplateLoader.js group
- handleBackground() group
- replitPagesTemplateLoader.js group
- GUI group
- highDensityMineSweeper.js group
- runGame() group
- vsStudioTemplateLoader.js group
- .constructor() group
- bombGoblin group
- scratchTemplateLoader.js group
- StartGame (main game loop) group
- balance() group
- make-renders.mjs group
- lowDensityMineSweeper.js group
- studioTemplateLoader.js group
- .smartMove() group
- manifest.json group
- textures.js group
- getDistance() group
- Fake platform UI mimicry patte group
- myPortfolio/main.js group
- LEAVES group
- .criticalTickAction() group
- weaponDualGoldSword group
- make-font.py group
- heartItem group
- playerProps group
- Portfolio Home Page group
- educationPages/main.js group
- portfolioPages/main.js group
- weaponCopperSword group
- poisonDart group
- poisonGoblin group
- skeletonGoblin group
- handleShop() group
- Tic Tac Toe game page group
- ninjaGoblin group
- weaponTriBombBow group
- build.sh group
- worker.js group
- Red Battle Undying game page group

## God Nodes (most connected - your core abstractions)
1. `weaponHands` - 31 edges
2. `weaponBow` - 29 edges
3. `Creature` - 24 edges
4. `goblin` - 24 edges
5. `arrow` - 23 edges
6. `el()` - 17 edges
7. `render()` - 16 edges
8. `weaponGoldSword` - 16 edges
9. `GUI` - 15 edges
10. `renderStation()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Replit Project Page Template` --semantically_similar_to--> `Replit History Template (two images)`  [INFERRED] [semantically similar]
  replitPages/replitPagesTemplate.html → replitHistoryPages/replitHistoryTemplate.html
- `Scratch Game Page Template` --semantically_similar_to--> `Scratch History Template (two games)`  [INFERRED] [semantically similar]
  scratchPages/scratchTemplate.html → scratchHistoryPages/scratchHistoryTemplate.html
- `Roblox Studio Game Page Template` --semantically_similar_to--> `Studio History Template (two games)`  [INFERRED] [semantically similar]
  studioPages/studioTemplate.html → studioHistoryPages/studioHistoryTemplate.html
- `Visual Studio Project Page Template` --semantically_similar_to--> `VS Studio History Template (two games)`  [INFERRED] [semantically similar]
  vsStudioPages/vsStudioTemplate.html → vsStudioHistoryPages/vsStudioHistoryTemplate.html
- `Senior Year (WECIB) section` --references--> `Red Battle: Battle for Lyrinth page`  [INFERRED]
  index.html → BattleForLyrinth/index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Snake game per-tick update flow** — snakegamecopy_index_startgame, snakegamecopy_index_setnewsnakeposition, snakegamecopy_index_movesnaketoposition, snakegamecopy_index_snakehitself, snakegamecopy_index_snakepastborder, snakegamecopy_index_snakeatefood [EXTRACTED 1.00]
- **Platform-lookalike game page templates** — replitpages_replitpagestemplate, scratchpages_scratchtemplate, studiopages_studiotemplate, vsstudiopages_vsstudiotemplate [INFERRED 0.85]
- **Minecraft Match solver and game** — minecraft_match_instruction_makeshortestpath, minecraft_match_mc_connections, minecraft_match_web_index [INFERRED 0.85]
- **Not WECIB project artifacts** — notwecibmcsimulator_index, notwecibmcsimulator_readme, notwecibmcsimulator_demo [INFERRED 0.85]

## Communities (58 total, 13 thin omitted)

### Community 0 - "web/main.js group"
Cohesion: 0.08
Nodes (69): ACHIEVEMENT_BY_TYPE, ACHIEVEMENTS, adjacentCandidates(), adjacentPalette(), applyTransaction(), availableCount(), callWorker(), canAfford() (+61 more)

### Community 1 - "weaponBow group"
Cohesion: 0.04
Nodes (23): weaponArrowShooter, weaponBlowDart, weaponBombBow, weaponBoomerang, weaponBoomStick, weaponBow, weaponClusterBow, weaponCompactBow (+15 more)

### Community 2 - "weaponHands group"
Cohesion: 0.04
Nodes (26): weaponBattleAxe, weaponDefaultSword, weaponDiamondSword, weaponEarlyGoblinSword, weaponElfSword, weaponFlameSword, weaponGiantSword, weaponGoldenLongSword (+18 more)

### Community 3 - "script.js group"
Cohesion: 0.05
Nodes (47): AbbreviateWinAmount(), BoardFull(), ColorCode, CurrentImgs, DefaultColorCode, DisplaySelectedIcon(), ForfeitButton, GameTitle (+39 more)

### Community 4 - "arrow group"
Cohesion: 0.04
Nodes (21): aldrinStaffHugeMagic, aldrinStaffMagic, arrow, boomStickBullet, bulletBoomerang, bulletLight, cannonBall, clusterArrow (+13 more)

### Community 5 - "RecursiveTreeSimulator/main.js group"
Cohesion: 0.04
Nodes (43): backgroundAInput, backgroundBInput, backgroundGInput, backgroundImage, backgroundRInput, branchAInput, branchBInput, branchGInput (+35 more)

### Community 6 - "redBattleUndyingCopy/main.js group"
Cohesion: 0.10
Nodes (29): ctx, currentBullets, currentDropItems, currentEnemies, currentFloorgrounds, currentForegrounds, currentHords, drawDroppedItems() (+21 more)

### Community 7 - "render.js group"
Cohesion: 0.11
Nodes (28): Minecraft Match instructions (makeShortestPath spec), makeShortestPath.c++ (BFS over transactions), Transaction types (craft, uncraft, adjacent, furnace), mc_connections.txt (item graph data), uniqueItems list (first line), Minecraft Match game page, Alchemy table (sacrifice an item), Recipe book toggle (+20 more)

### Community 8 - "BattleForLyrinth/main.js group"
Cohesion: 0.10
Nodes (22): ArrowData, BM, CreatureSelection, CreatureTypes, ctx, GAMEGUIUnits, GAMEsavedUnits, gameTextures (+14 more)

### Community 9 - "weaponGoldSword group"
Cohesion: 0.08
Nodes (13): weaponAmethystSword, weaponBlackOpalSword, weaponCritineSword, weaponEmeraldSword, weaponGoldSword, weaponLongSteelSword, weaponMagmaSword, weaponObsidianSword (+5 more)

### Community 10 - "My Coding History portfolio ho group"
Cohesion: 0.09
Nodes (21): Red Battle: Battle for Lyrinth page, mainCanvas (Lyrinth), Chemistry Auto Balancer page, Coolmath Games tribute page, Migration to Scratch after school ban, getWebPage(), My Coding History portfolio homepage, Language eras (Python, Java, JavaScript, C++, Rust, Swift, React Native, Verilog) (+13 more)

### Community 11 - "NotWECIBMCSimulator/main.js group"
Cohesion: 0.10
Nodes (22): allPeople, click, computer, deathOverlay, edgeDiv, fakeStudents, finalEdge, finalScore (+14 more)

### Community 12 - "scratchHistoryTemplateLoader.j group"
Cohesion: 0.11
Nodes (17): aboutDescription, aboutDiv, aboutImportance, aboutTitle, firstName, game1, game1Image, game2 (+9 more)

### Community 14 - "goblin group"
Cohesion: 0.15
Nodes (6): archerGoblin, berserkerGoblin, bigGoblin, getMyHord(), goblin, mirrorGoblin

### Community 15 - "replitHistoryTemplateLoader.js group"
Cohesion: 0.11
Nodes (16): aboutDescription, aboutImportance, bellIcon, codeButton, codeIcon, gameDisplayDiv1, gameDisplayDiv2, gameImage1 (+8 more)

### Community 16 - "vsStudioHistoryTemplateLoader. group"
Cohesion: 0.11
Nodes (16): aboutDescription, aboutDiv, aboutImportance, arrowButtons, fakeTabs, gameDisplayDiv1, gameDisplayDiv2, gameImage1 (+8 more)

### Community 17 - "studioHistoryTemplateLoader.js group"
Cohesion: 0.12
Nodes (15): aboutDescription, aboutDiv, aboutImportance, aboutTitle, firstName, game1Image, game2Image, gameName (+7 more)

### Community 18 - "handleBackground() group"
Cohesion: 0.13
Nodes (6): handleBackground(), makeDot(), mainCanvas, observer, section_buttons_render(), singleLines

### Community 19 - "replitPagesTemplateLoader.js group"
Cohesion: 0.12
Nodes (14): aboutDescription, aboutImportance, bellIcon, codeButton, codeIcon, gameDisplayDiv, gameImage1, gameTitle (+6 more)

### Community 20 - "GUI group"
Cohesion: 0.22
Nodes (10): bootGame(), loadFillButton(), loadPlayButton(), loadResetButton(), loadSaveButton(), loadSpeedButton(), loadTileButtons(), loadUnitTab() (+2 more)

### Community 21 - "highDensityMineSweeper.js group"
Cohesion: 0.19
Nodes (12): board, [boardYSize, boardXSize], faceButton, getNearbyTiles(), isSubset(), mainWindow, readTileValue(), simulateClick() (+4 more)

### Community 22 - "runGame() group"
Cohesion: 0.20
Nodes (14): bootGame(), clearVitalLists(), establishMouseClick(), establishMouseInput(), establishRightMouseClick(), establishUserInputDown(), establishUserInputUp(), fillMouseHistoryWithBlanks() (+6 more)

### Community 23 - "vsStudioTemplateLoader.js group"
Cohesion: 0.14
Nodes (12): aboutDescription, aboutImportance, arrowButtons, fakeTabs, gameDisplayDiv, gameImage, gameTitle, importanceDiv (+4 more)

### Community 24 - ".constructor() group"
Cohesion: 0.19
Nodes (5): aldrin, summonEnemy(), weaponAldrinStaff, weaponAldrinStaffFastHuge, weaponAldrinStaffHuge

### Community 25 - "bombGoblin group"
Cohesion: 0.21
Nodes (4): bombArrow, bombGoblin, effectExplosion, triBombArrow

### Community 26 - "scratchTemplateLoader.js group"
Cohesion: 0.15
Nodes (11): aboutDescription, aboutDiv, aboutImportance, gameImage, gameText, gameTitle, importanceDiv, pageID (+3 more)

### Community 27 - "StartGame (main game loop) group"
Cohesion: 0.21
Nodes (13): Snake Game page, GetDirection, GrowSnake, MoveSnakeToPosition, SetNewSnakePosition, ShowScoreBoard, SnakeAteFood, SnakeHitSelf (+5 more)

### Community 28 - "balance() group"
Cohesion: 0.21
Nodes (8): answerText, balance(), multiplyAndCalculate(), nextMultiplier(), tryMultiplier(), balanceButton, equationHolder, waitTick()

### Community 29 - "make-renders.mjs group"
Cohesion: 0.18
Nodes (8): allNames, chrome, done, evaluate(), OUT, send(), skipped, waiting

### Community 30 - "lowDensityMineSweeper.js group"
Cohesion: 0.29
Nodes (9): currentPieces, faceButton, getMineNumber(), getNeighborData(), getTile(), heavySweepMines(), mainWindow, simulateClick() (+1 more)

### Community 31 - "studioTemplateLoader.js group"
Cohesion: 0.17
Nodes (10): aboutDescription, aboutDiv, aboutImportance, gameImage, gameTitle, mainDiv, pageID, playGameButton (+2 more)

### Community 33 - "manifest.json group"
Cohesion: 0.18
Nodes (10): action, default_icon, default_popup, 128, 48, description, manifest_version, name (+2 more)

### Community 34 - "textures.js group"
Cohesion: 0.29
Nodes (9): itemTexture(), probe(), resolveTexture(), SHAPE_SUFFIXES, TEXTURE_ALIASES, textureCache, textureCandidates(), TRANSACTION_ICONS (+1 more)

### Community 35 - "getDistance() group"
Cohesion: 0.24
Nodes (3): getDistance(), ghostGoblin, soulArrow

### Community 36 - "Fake platform UI mimicry patte group"
Cohesion: 0.22
Nodes (8): Replit History Template (two images), Replit Project Page Template, Scratch History Template (two games), Scratch Game Page Template, Studio History Template (two games), Roblox Studio Game Page Template, VS Studio History Template (two games), Visual Studio Project Page Template

### Community 37 - "myPortfolio/main.js group"
Cohesion: 0.22
Nodes (7): about_div, about_me_text_2, more_about_me_div, passion_div, passion_text_2, profile_div, title

### Community 38 - "LEAVES group"
Cohesion: 0.28
Nodes (5): generateTree(), LEAVES, mainLoop(), TREE, wait()

### Community 40 - "weaponDualGoldSword group"
Cohesion: 0.25
Nodes (4): weaponDualGoldSword, weaponGoblinDiamondSword, weaponGoblinEmeraldSword, weaponLongSword

### Community 44 - "Portfolio Home Page group"
Cohesion: 0.47
Nodes (6): Portfolio Education Page, Portfolio Home Page, About Me / My Passion sections (Christopher Markham), Portfolio Navigation Bar (Home/Projects/Education/Github/Itch.io/Archive), Portfolio Projects Page, Dynamic project card template (project_template)

### Community 45 - "educationPages/main.js group"
Cohesion: 0.33
Nodes (3): main_div, project_template, projectData

### Community 46 - "portfolioPages/main.js group"
Cohesion: 0.33
Nodes (3): main_div, project_template, projectData

### Community 47 - "weaponCopperSword group"
Cohesion: 0.33
Nodes (3): weaponCobaltSword, weaponCopperSword, weaponRhodoniteSword

### Community 48 - "poisonDart group"
Cohesion: 0.40
Nodes (3): playTransition(), poisonDart, wait()

### Community 51 - "handleShop() group"
Cohesion: 1.00
Nodes (4): handleShop(), onClick(), onEnter(), onLeave()

### Community 52 - "Tic Tac Toe game page group"
Cohesion: 0.50
Nodes (4): Tic Tac Toe game page, Left/right cosmetic icon tabs with per-player win counters, 3x3 game board (piece buttons 0-8), Settings menu (Display, Game Rules, Board Settings, Advanced)

## Knowledge Gaps
- **27 isolated node(s):** `mainCanvas (Lyrinth)`, `Minecraft Match instructions (makeShortestPath spec)`, `uniqueItems list (first line)`, `Recipe book toggle`, `QA Fix Verification Report` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 513 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `goblin` connect `goblin group` to `getDistance() group`, `redBattleUndyingCopy/main.js group`, `.criticalTickAction() group`, `heartItem group`, `poisonGoblin group`, `skeletonGoblin group`, `ninjaGoblin group`, `.constructor() group`, `bombGoblin group`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **What connects `mainCanvas (Lyrinth)`, `Minecraft Match instructions (makeShortestPath spec)`, `uniqueItems list (first line)` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `web/main.js group` be split into smaller, more focused modules?**
  _Cohesion score 0.07876712328767123 - nodes in this community are weakly interconnected._
- **Why does `weaponBow` connect `weaponBow group` to `.constructor() group`, `weaponTriBombBow group`, `weaponHands group`, `redBattleUndyingCopy/main.js group`?**
  _High betweenness centrality (0.004) - this node is a cross-community bridge._
- **Should `weaponBow group` be split into smaller, more focused modules?**
  _Cohesion score 0.037037037037037035 - nodes in this community are weakly interconnected._
- **Why does `playerProps` connect `playerProps group` to `redBattleUndyingCopy/main.js group`, `runGame() group`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._
- **Should `weaponHands group` be split into smaller, more focused modules?**
  _Cohesion score 0.038461538461538464 - nodes in this community are weakly interconnected._