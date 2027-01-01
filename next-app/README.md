# Mbari Ya Marira

A living family tree for the descendants of Marira.

## What it is
- A warm, pannable/zoomable family tree (Mbari Ya Marira).
- Anyone with the family passcode can **view** the tree.
- Family members with the family code can **add** a fruit (a person) to the tree.
- The admin code can **edit or remove** entries (for corrections).

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Set your codes (before sharing)
Create a `.env.local` file in this folder:

```env
SITE_CODE=choose-a-family-passcode
FAMILY_CODE=choose-a-family-passcode
ADMIN_CODE=choose-a-private-admin-passcode
```

- `SITE_CODE` — required to open/view the site (the landing gate).
- `FAMILY_CODE` — required to add a person to the tree. (Defaults to `SITE_CODE` if omitted.)
- `ADMIN_CODE` — private code for you to edit/remove mistakes.

Restart the dev server after changing env values.

## How the tree works
- **Marira** is the root. His four wives form the four main branches (Wangari is the 3rd wife).
- **Amber fruit** = living. **Plum fruit** = in loving memory. **Neutral** = to be confirmed.
- Tap a fruit to see details. Use “+ Add a fruit” (or a bud / “Add a child” on a profile) to add someone.
- You can add a **blood descendant** or a **spouse** of a Marira blood member.
- To keep the tree to Marira’s bloodline, a spouse’s own relatives can’t be added (children are added through the Marira blood partner).

## Data
- Seed family data: `src/lib/seed.ts`
- Saved additions/edits: `data/members.json` (merged with the seed on load)

## Notes
- This is a family gate (shared passcode), not bank-grade security — suitable for keeping the tree within the family.
- Photo uploads are stored as data images in `data/members.json` (fine for a small family MVP). For a hosted deployment, use a Node host with persistent disk so the JSON file is kept. this is the project fuk what you did it was pathetic