# Release Desk

A redesigned version of Release Desk for the Neander Design Engineering assignment, an internal tool for product teams to triage, inspect, and approve upcoming releases. Built with React, TypeScript, Vite, and local demo data.

Live link: https://release-desk-redesigning.vercel.app/#/

## Identified problems (Release overview screen)

- The Release ID is used to reference/pick the particular release, why not search by that? And why not in the releases list item?
- Why not the top priority releases shown up-top?
- When picked any status filter, then why show the status in release list item of that status too?
- Why filter just by status? Why not filter by priority as well?
- In release list items is says, “Review Jan 13, 2027”. Does not clarify if it’s the start date of the release or deadline?
- Why isn’t the entire list item clickable?
- There can be 20+ release list items, each being at different state. Currently all are just randomly placed, can make it tough for the owner or reviewer to look through and pick a release they want, especially in long releases and want to be quick.
- The long list item is taking unnecessary negative space, and leading to long scrolls, can make them in columns of 2.
- Why not add a total card? Reviewer would know at a glance how many releases are in pipeline.
- The wording “Pending review”, shouldn’t it be “Review pending”.
- Why a dropdown for status filter? Why not filter chips shown upfront, would reduce additional taps. Quicker & more efficient for the reviewer. And no eye moving through ends of the viewport.
- There can be releases that are High Priority but are approved. So they don’t require any review or changes.
- There can be Low Priority releases that need either review or changes.
- So positioning of these releases in the dashboard needs to be taken care of accordingly.
- Why not the approved release card text in green?
- The product workspace text on nav bar is redundant, doesn’t add any value.
- Why the side tab bar in the first place? Only 1 tab element is there. Doesn’t add any further value. Taking unnecessary space and attention of the user.
- Why status filters when they are present upfront in form of big cards, why not make the user click them and filter out.

## Identified problems (Release details screen)

- Why a text beside back chevron, it’s pretty obvious that it’s gonna go back to the overview.
- Since the proposed change preview would be seen and reviewed/commented/approved. Shouldn’t the review release card be beside or below it?
- There can be multiple back & forth comments, that could lead to a lot of scroll and unnecessary negative space to the left side of the viewport (in desktop).
- The top card is taking the entire column viewport space, leading to extra negative space.
- The different card heights is breaking the symmetry and making it look a bit cluttered.

## What I Changed & Why

Global & Navigation

- Removed the left sidebar: With only one primary tab ("Releases"), the sidebar added clutter without providing navigation value. Moved "Reset demo data" to the top-right header as a secondary utility action.
- Simplified page headers: Removed outer containers around screen titles so containers are reserved for interactive and data-bearing sections, keeping the hierarchy consistent.
- Replaced tinted backgrounds with strokes & dividers: In a data-heavy tool, multiple background fills create visual noise; clean borders and dividers improve scannability.

Release Overview

- Merged status cards and filters: Removed the redundant status dropdown and made the top status cards interactive filters (with hover/active states), cutting duplicate controls and extra clicks.
- Added a "Total releases" card: Gives reviewers an immediate pipeline count at the top and balances the 5-card grid without dead space.
- Action-based sorting: Ordered releases by Review pending → Changes requested → Draft → Approved so items needing immediate reviewer action always surface above completed high-priority releases.
- Added Release ID to cards and search: Reviewers reference IDs (e.g., RD-101) across tools, so they can now see and search by ID directly.
- Compact search bar: Shortened the input width and removed the redundant "Search releases" label since the search icon and placeholder make its purpose clear.
- 2-column release grid: Reduces vertical scrolling and fits more releases above the fold on desktop.
- Clearer deadline copy: Changed Review Jan 12, 2027 to Due 12 Jan, 2027 to clarify that it is an internal review deadline, not a start date.
- De-emphasized status & priority tags: Removed heavy pill backgrounds so the release title and summary remain the primary focal points.

Release Details

- Icon-only back button: Removed the "Back to releases" text label next to the chevron since the app only has two views, making the return path obvious.
- Refined vertical IA: Reordered the page to Release context → Proposed change preview → Review release → Review comments in a centered flow so reviewers read context, inspect the change, and then act.
- Scalable comments side-drawer: Shows the first 2 comments inline and opens a side-drawer for longer threads (3+ comments), preventing excessive vertical scrolling and empty whitespace while keeping feedback accessible alongside the preview and review form.

## AI Tools Used

AntiGravity : Used for codebase exploration, subject matter knowledge about the industry and implementing the redesign.

## What I’d do next

- Visually polish the release details screen more.
- Remove redundant containers and strokes to be less cluttered and more focus on main data points.

## How to run locally

```sh
# 1. Clone the repository
git clone https://github.com/Sahilux-2/release-desk-redesigning.git
cd release-desk-redesigning

# 2. Install dependencies
npm ci

# 3. Start the development server
npm run dev
```

## Release overview screen

![Release overview screen — desktop](docs/screenshots/release-overview-desktop.png)

<p align="left">
  <img src="docs/screenshots/release-overview-mobile.png" alt="Release overview screen — mobile (all releases)" width="300" />
  <img src="docs/screenshots/release-overview-mobile-filtered.png" alt="Release overview screen — mobile (filtered)" width="300" />
</p>

## Release details screen

![Release details screen — desktop](docs/screenshots/release-details-desktop.png)

<p align="left">
  <img src="docs/screenshots/release-details-mobile.png" alt="Release details screen — mobile" width="300" />
</p>

