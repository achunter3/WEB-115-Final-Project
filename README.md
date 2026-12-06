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
| I | Event listeners (buttons + document) | 🟡 In progress | Buttons, image and name form have listeners; none on `document` yet |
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
