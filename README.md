# Take a Trip To The Triangle

> WEB-115 Final Project: Interactive Browser Story
> **Live site (GitHub Pages):** https://achunter3.github.io/WEB-115-Final-Project
> **Repository:** https://github.com/achunter3/WEB-115-Final-Project

---

## 1. Team Members and Roles

| Name                    | GitHub Username | Responsibilities        | Git Branch     |
|-------------------------|-----------------|-------------------------|----------------|
| Aaron Hunter            | @achunter3      | Story writing, README, JS Feature Development   | development-AH |
| Asante Malik Boler      | @taedadev       | Styling, Imagery, JS Feature Development  | development-AB  |
| Taylor James Remington  | @tremington1k   | HTML, Base JS Functionality | development-TR  |

**How we communicated:** 
- Email
- Blackboard
- Microsoft Teams (Messenger and Voice)
---

## 2. Genre Blend

- **Genre chosen by Aaron & Asante:** Informational + Adventure

---

## 3. Application Overview

### Story Summary
- Starting point:
  - You are taking a trip to the Triangle. You're on a mission to learn about the cities that make up the triangle and visit as many museums as possible.

### Gameplay
The player will use directional buttons to cycle through options (such as moving locations). Once the player gets to a location, they will be given information about the place and given a puzzle or riddle to solve. Once they get the solution they will be given a stamp for the location, marking it complete. 

### Endings
The player must visit and get a stamp at least one museum in each city before they can end the day. The ending depends on which city they are in when they end it.
1. **Raleigh Ending:** Night Skyline of Raleigh
2. **Durham Ending:** Night Skyline of Durham 
3. **Chapel Hill Ending:**  Night Skyline of Chapel Hill

---

## 4. Story Flowchart

**Core rule:** The player can travel freely between Raleigh, Durham, and Chapel Hill. The **End the Day** button is locked until the player has visited at least one museum in each city. Once it unlocks, the city the player is in when they end the day decides the ending.

```mermaid
flowchart TD
    START["RDU Airport: Plan the Day"] --> RAL["Raleigh"]
    START --> DUR["Durham"]
    START --> CH["Chapel Hill"]

    RAL --> NS["NC Museum of Natural Sciences"]
    RAL --> NCMA["NC Museum of Art"]
    NS --> RAL
    NCMA --> RAL

    DUR --> MLS["Museum of Life and Science"]
    DUR --> NAS["Nasher Museum of Art"]
    MLS --> DUR
    NAS --> DUR

    CH --> ACK["Ackland Art Museum"]
    CH --> BOT["NC Botanical Garden"]
    ACK --> CH
    BOT --> CH

    RAL <--> DUR
    DUR <--> CH
    RAL <--> CH

    RAL -->|"End the Day (all 3 cities visited)"| E1(["Raleigh Ending"])
    DUR -->|"End the Day (all 3 cities visited)"| E2(["Durham Ending"])
    CH -->|"End the Day (all 3 cities visited)"| E3(["Chapel Hill Ending"])
```

### Scene List
| Node ID | Scene Name | City | Image File | Choices / Exits | Feature ideas | Who's writing it |
|---------|------------|------|------------|-----------------|---------------|------------------|
| START | RDU Airport: Plan the Day | — | | Raleigh, Durham, Chapel Hill | Default image (map of the Triangle) | |
| RAL | Raleigh (city hub) | Raleigh | | Natural Sciences, NC Museum of Art, travel to Durham / Chapel Hill, End the Day | | |
| NS | NC Museum of Natural Sciences | Raleigh | | Back to Raleigh | | |
| NCMA | NC Museum of Art | Raleigh | | Back to Raleigh | | |
| DUR | Durham (city hub) | Durham | | Life and Science, Nasher, travel to Raleigh / Chapel Hill, End the Day | | |
| MLS | Museum of Life and Science | Durham | | Back to Durham | | |
| NAS | Nasher Museum of Art | Durham | | Back to Durham | | |
| CH | Chapel Hill (city hub) | Chapel Hill | | Ackland, Botanical Garden, travel to Raleigh / Durham, End the Day | | |
| ACK | Ackland Art Museum | Chapel Hill | | Back to Chapel Hill | | |
| BOT | NC Botanical Garden | Chapel Hill | | Back to Chapel Hill | | |
| E1 | Raleigh Ending | Raleigh | | Night Skyline of Raleigh | | |
| E2 | Durham Ending | Durham | | Night Skyline of Durham | | |
| E3 | Chapel Hill Ending | Chapel Hill | | Night Skyline of Chapel Hill | | |

---
JS Requirement Tracker:
| Req | Requirement | Status | Where / How |
|-----|-------------|--------|-------------|
| A | Element references | ✅ Done | `elements` object, using `getElementById` / `querySelector` |
| B | Functions | ✅ Done | `renderScene()`, `setImage(filename, altText)`, `setParagraph()`, `moveToScene()`, and more |
| C | Conditional logic & loops | ✅ Done | `for` loops in `renderStampPad()`, `citiesStamped()`, `getCookie()`; `if` checks throughout |
| D | DOM element creation | ✅ Done | `createChoiceButtons()` and `renderStampPad()` use `createElement` / `appendChild` |
| E | 3+ classes | ✅ Done | `StampPad` (stamps), `Puzzle` (checks riddle and number answers), `ProgressBar` (Cities and Museums bars) |
| F | JSON game state | ✅ Done | `saveGame()` / `loadGame()` use `JSON.stringify` / `JSON.parse` |
| G | Error handling (try/catch) | ✅ Done | Used in `saveGame()` / `loadGame()` |
| H | Cookies | ✅ Done | Saved game stored in a cookie; `getCookie()` reads it |
| I | Event listeners (buttons + document) | ✅ Done | Buttons, image and name form have listeners; `document` keydown listener logs keys, and Escape works as Back |
| J | Update paragraph text | ✅ Done | `setParagraph()` |
| K | Change image src | ✅ Done | `setImage()` |
| L | Modify an element's style | ✅ Done | `updateBannerColor()`: banner changes between Wolfpack Red / Duke Blue / Carolina Blue by city |
| M | Branch on a variable | ✅ Done | End the Day unlocks only when `stampPad.hasAllCities()` |
| N | Inventory with appendChild | ✅ Done | Stamp pad; Get Stamp adds the museum's stamp |
| O | Track a value in a span / progress bar | ✅ Done | `updateProgress()`: Cities (0/3) and Museums visited (0/6) bars |
| P | Journal / log of new `<p>` elements | ✅ Done | Travel Journal at the bottom; `addJournalEntry()` adds a `<p>` for museum visits, stamps, tour time-outs and endings |
| Q | Sound effect with `new Audio()` | ✅ Done | Audio added when a stamp is earned |
| R | keydown event | ✅ Done | Same as W | 
| S | Delay a story beat with setTimeout | ✅ Done | Museum paragraphs 2 and 3 appear 1 second after the first |
| T | Countdown with setInterval + consequence | ✅ Done | 5-minute "Time left on tour"; time out without a stamp sends you back to the city |
| U | State flags | ✅ Done | `currentSceneId`, `sceneHistory`, `stampPad`, `visitedMuseums`, `playerName` |
| V | Image hover tooltip | ✅ Done | `mouseover` / `mouseout` on the story image; every scene has a `tooltip` |
| W | Keyboard input with `event.key` | ✅ Done | This is done with "Enter" |
| X | User text input | ✅ Done | Name screen; the name replaces `{name}` in the story |
| Y | Input validation with regex | ✅ Done | `NAME_PATTERN = /^[A-Za-z ]{1,40}$/` in `validateName()` |

---

## 6. Sources
Images:
- Default map: AI generated (Copilot)
- Raleigh: https://thisisraleigh.com/wp-content/uploads/2021/08/moore-square-downtown-raleigh.jpg
- Durham: https://costar.brightspotcdn.com/d0/07/80fea3b74150bc14aab757156920/durham-3x2.jpg
- Chapel Hill: https://ourstate.s3.amazonaws.com/assets/2020/11/Downtown-Chapel-Hill-1140x600-1.jpg
- NC Museum of Natural Sciences: https://assets.simpleviewinc.com/simpleview/image/upload/crm/raleigh/EX_sbp_NCMNS_03_28_14_02_JPG_d760283a-2636-499c-802e-4039f5be4246_6DE80352-052A-6C2B-012108FCA2714E38-6de8022b0e33d31_6de810e1-0638-07ad-083f4693c2ace7f7.jpg
- NC Museum of Art: https://files.nc.gov/dncr/NCMA-Feature.jpg
- Museum of Life and Science: https://www.lifeandscience.org/wp-content/uploads/2020/09/MLSbuilding1200x500.jpg
- Nasher Museum of Art: https://calendar.duke.edu/images/2026/20261203/ecd859a2b0329293310413b20321b169-CT-upcycled%20banner%20event%20image_20261029023710PM.png
- Ackland Art Museum: https://chapelboromedia.s3.amazonaws.com/uploads/2022/07/25091123/Ackland-Art-Museum-2-2022-scaled.jpg
- NC Botanical Garden: https://ncbg.unc.edu/wp-content/uploads/sites/963/2020/02/10055_JA_NCBotanicalGarden0627-sm-1.jpg
- Raleigh Ending: https://beacondevelopment.com/assets/cms/images/buildings/Raleigh-skyline.png
- Chapel Hill Ending: https://www.unc.edu/wp-content/uploads/2021/03/191121_Downtown_night_002.jpg
- Durham Ending: https://storage.ghost.io/c/4f/7d/4f7d448e-fe49-4f83-b349-3cbb39e372de/content/images/size/w600/2025/10/durham-bull-1.jpg


Check out these sources for more information about the locations and to verify the information provided.

**Raleigh**
- [Raleigh – NCpedia](https://www.ncpedia.org/Raleigh)
- [Raleigh: A Capital City – National Park Service](https://www.nps.gov/NR/travel/raleigh/text.htm)
- [Research Triangle Park – Wikipedia](https://www.wikipedia.org/wiki/Research_Triangle_Park)

**Durham**
- [Durham – NCpedia](https://www.ncpedia.org/geography/durham-city)
- [Overview of Durham History – Museum of Durham History](https://www.museumofdurhamhistory.org/?p=43)
- [National Register nomination (tobacco and textile history) – National Park Service](https://npgallery.nps.gov/NRHP/GetAsset/NRHP/64000452_text)
- [Durham History – Discover Durham](https://www.discoverdurham.com/things-to-do/history/?page=3)

**Chapel Hill**
- [The First State University – Documenting the American South (UNC)](https://www.docsouth.unc.edu/unc/essay/unc_ess03.html)
- [History Timeline – Town of Chapel Hill](https://townofchapelhill.org/government/newsroom/about-chapel-hill/history/history-timeline)
- [UNC-Chapel Hill: An Introduction – UNC Catalog](https://catalog.unc.edu/about/introduction/)
- [Franklin Street – Visit Chapel Hill](https://www.visitchapelhill.org/listing/franklin-street/310/)
- [Franklin Street (Chapel Hill) – Wikipedia](https://en.wikipedia.org/wiki/Franklin_Street_(Chapel_Hill))

**NC Museum of Natural Sciences**
- [Visiting the Museum Guide – NC Museum of Natural Sciences](https://naturalsciences.org/docs/Visiting-the-Museum-Guide.pdf)
- [NC Museum of Natural Sciences – NC Department of Natural and Cultural Resources](https://www.dncr.nc.gov/visit/museums/north-carolina-museum-natural-sciences)
- [NCMNS Advisory Commission Report – NC Department of Natural and Cultural Resources](https://www.dncr.nc.gov/html/dncr-annual-ncmns-advisory-commission-report/document/1)

**NC Museum of Art**
- [About – NC Museum of Art](https://ncartmuseum.org/about/)
- [North Carolina Museum of Art – NCpedia](https://ncpedia.org/node/3072)
- [Museum Park Map – NC Museum of Art](https://ncartmuseum.org/wp-content/uploads/2026/07/NCMA-Park-Map-English.pdf)

**Museum of Life and Science**
- [Museum of Life and Science – Wikipedia](https://en.wikipedia.org/wiki/North_Carolina_Museum_of_Life_and_Science)
- [Museum History – Museum of Life and Science](https://www.lifeandscience.org/museum-history/)
- [Museum of Life + Science – Visit NC](https://www.visitnc.com/listing/museum-of-life-science)
- [Museum of Life and Science – Nikon Small World Exhibit Tour](https://nikonsmallworld.com/tour/museum-of-life-science)

**Nasher Museum of Art**
- [About the Collections – Nasher Museum](https://nasher.duke.edu/about/about-the-collections/)
- [Nasher Museum of Art at Duke University – Sotheby's](https://sothebys.com/en/museums/nasher-museum-of-art-at-duke-university)

**Ackland Art Museum**
- [About the Ackland – Ackland Art Museum](https://ackland.org/?p=80)
- [Collection Search (departments) – Ackland Art Museum](https://ackland.emuseum.com/advancedsearch)
- [Ackland Art Museum – Giving to Carolina](https://giving.unc.edu/schools-units/ackland-art-museum)

**NC Botanical Garden**
- [NC Botanical Garden](https://ncbg.unc.edu/ncbg/)
- [How well do you know the N.C. Botanical Garden? – UNC](https://www.unc.edu/posts/2025/03/11/how-well-do-you-know-the-n-c-botanical-garden/)
- [North Carolina Botanical Garden – Visit NC](https://visitnc.com/listing/north-carolina-botanical-garden)
