# Release Desk

Release Desk is a starter app for the Neander design engineering assignment. It lets a fictional product team review proposed releases. It uses React, TypeScript, Vite, and local demo data.

## Run locally

Use Node.js 22.12 or newer with npm.

```sh
git clone https://github.com/neanderhq/neander-design-engineering-assignment.git
cd neander-design-engineering-assignment
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production build, run `npm run build` and then `npm run preview`. Deploy the generated `dist/` directory to a static host. The app uses hash URLs so release details can be opened directly on a static host.

## What should work

- Browse nine releases across Pending review, Approved, Draft, and Changes requested. Each entry shows its owner, area, description, priority, and review date.
- Search by title, owner, area, description, or release ID. Combine search with a status filter.
- Open any release to see its context, proposed change preview, and seeded review comments. The proposed change preview is a static mockup.
- Approve with or without a comment, or request changes with a comment. The decision appears in the review history and updates the release status, overview counts, and filter results.
- Open the app on desktop or mobile. Decisions and added comments are stored in the current browser. **Reset demo data** restores the seeded state.

## Work in your own repository

Use the `starter-v1` commit as your starting point and preserve its history. After creating your own empty repository, rename the current remote to `starter`, add your repository as `origin`, and push your branch there.

```sh
git remote rename origin starter
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

The app and its fictional data are provided for candidates to modify and deploy for the assignment.

## Identified problems (Release overview screen)

- [ ] The Release ID is used to reference/pick the particular release, why not search by that? And why not in the releases list item?
- [ ] Why not the top priority releases shown up-top?
- [ ] When picked any status filter, then why show the status in release list item of that status too?
- [ ] Why filter just by status? Why not filter by priority as well?
- [ ] In release list items is says, “Review Jan 13, 2027”. Does not clarify if it’s the start date of the release or deadline?
- [ ] Why isn’t the entire list item clickable?
- [ ] There can be 20+ release list items, each being at different state. Currently all are just randomly placed, can make it tough for the owner or reviewer to look through and pick a release they want, especially in long releases and want to be quick.
- [ ] The long list item is taking unnecessary negative space, and leading to long scrolls, can make them in columns of 2.
- [ ] Why not add a total card? Reviewer would know at a glance how many releases are in pipeline.
- [ ] The wording “Pending review”, shouldn’t it be “Review pending”.
- [ ] Why a dropdown for status filter? Why not filter chips shown upfront, would reduce additional taps. Quicker & more efficient for the reviewer. And no eye moving through ends of the viewport.
- [ ] There can be releases that are High Priority but are approved. So they don’t require any review or changes.
- [ ] There can be Low Priority releases that need either review or changes.
- [ ] So positioning of these releases in the dashboard needs to be taken care of accordingly.
- [ ] Why not the approved release card text in green?
- [ ] The product workspace text on nav bar is redundant, doesn’t add any value.
- [ ] Why the side tab bar in the first place? Only 1 tab element is there. Doesn’t add any further value. Taking unnecessary space and attention of the user.
- [ ] Why status filters when they are present upfront in form of big cards, why not make the user click them and filter out.

## Identified problems (Release details screen)

- [ ] Why a text beside bac chevron, it’s pretty obvious that it’s gonna go back to the overview.
- [ ] Since the proposed change preview would be seen and reviewed/commented/approved. Shouldn’t the review release card be beside or below it?
- [ ] There can be multiple back & forth comments, that could lead to a lot of scroll and unnecessary negative space to the left side of the viewport (in desktop).
- [ ] The top card is taking the entire column viewport space, leading to extra negative space.
- [ ] The different card heights is breaking the symmetry and making it look a bit cluttered.

