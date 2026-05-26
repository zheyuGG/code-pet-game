# Code Pet Project Handoff

This handoff captures the current project state and the exact image-generation workflow to continue in a new window.

## Project

Workspace:

```text
C:\Users\陈辣条\code-pet-game
```

Start dev server:

```powershell
npm run dev
```

Primary browser URL:

```text
http://localhost:5173/
```

TypeScript check:

```powershell
.\node_modules\.bin\tsc.cmd -b
```

Production build:

```powershell
npm run build
```

## Current UI State

Recent UI changes:

- `src/components/PetSelector.tsx`
  - Clicking a pet in the adoption screen opens a large detail modal.
  - The modal shows the pet name, category, description, four stage images, stage names, and full stage descriptions.
  - Stage cards now use stage colors aligned with the evolution confirmation/main pet display:
    - Stage 1: green
    - Stage 2: blue
    - Stage 3: red
    - Stage 4: gold
- `src/components/PetImage.tsx`
  - Removed forced `imageRendering: 'pixelated'` so large 1024 PNGs look smoother.

Latest check run:

```powershell
.\node_modules\.bin\tsc.cmd -b
```

It passed.

## Asset Size Standard

All pet stage images should be:

```text
1024x1024
PNG
Format32bppArgb / transparent alpha
```

Path convention:

```text
public/assets/pets/<pet_id>/stage-1.png
public/assets/pets/<pet_id>/stage-2.png
public/assets/pets/<pet_id>/stage-3.png
public/assets/pets/<pet_id>/stage-4.png
```

Do not change UI while generating images unless explicitly requested.

## Current Image State

Mech pets:

- 30 mech pets have complete stage image sets.
- Do not repair or regenerate mech pets unless the user explicitly asks.
- The user rejected mixing in a new mech style for partial repairs.

Cute realistic animal pets:

- `a_051` through `a_080` were generated once in cute realistic style.
- Validation result:

```text
TotalFiles: 120
MissingCount: 0
BadCount: 0
```

However, the user now wants several of these redone with a better crop workflow.

## Important New Generation Rule

Do not use one 2x2 four-stage sheet for the next redo batch.

The user wants a two-panel workflow:

1. For each pet, generate two separate left-right sheets.
2. Sheet A contains:
   - left half: stage 1
   - right half: stage 2
3. Sheet B contains:
   - left half: stage 3
   - right half: stage 4
4. Generate with each subject close to the outer side of its half and away from the center cut line when helpful, so the middle crop does not cut through the subject.
5. Crop each sheet exactly down the vertical center.
6. Do not use automatic bounding-box recentering.
7. Do not scan edges for crop decisions.
8. Do not shrink stage 4 after the fact; the prompt must plan stage 4 to fit fully in its half.

Reason:

- The old 2x2 layout made stage 3 and stage 4 too large vertically, and fixed quadrant crops could cut off large subjects.
- The two-panel workflow gives each stage a taller 1:1 crop area after splitting the sheet vertically.

## Chroma Key Workflow

Use built-in `image_gen`.

Prompt every generated sheet with:

```text
flat pure chroma-key green background (#00FF00)
no shadow
no frame
no labels
no text
no watermark
transparent-ready
```

Remove green background with:

```text
C:\Users\陈辣条\.codex\skills\.system\imagegen\scripts\remove_chroma_key.py
```

Recommended options used in this session:

```powershell
python "C:\Users\陈辣条\.codex\skills\.system\imagegen\scripts\remove_chroma_key.py" `
  --input <raw-crop.png> `
  --out <alpha.png> `
  --key-color "#00ff00" `
  --soft-matte `
  --transparent-threshold 40 `
  --opaque-threshold 110 `
  --edge-feather 1 `
  --despill `
  --force
```

After chroma key removal, resize the left/right crop to exactly `1024x1024` with high-quality bicubic sampling.

## Next Task

Redo the following 12 cute realistic pets using the new two-panel workflow:

```text
a_058 兔子
a_075 梅花鹿
a_073 狐獴
a_063 羊驼
a_067 企鹅
a_066 海獭
a_071 金丝猴
a_079 小马
a_080 小鸡
a_065 考拉
a_053 金毛犬
a_057 哈士奇
```

For each pet:

1. Generate sheet A for stages 1 and 2.
2. Generate sheet B for stages 3 and 4.
3. Crop sheet A vertically:
   - left half -> `stage-1.png`
   - right half -> `stage-2.png`
4. Crop sheet B vertically:
   - left half -> `stage-3.png`
   - right half -> `stage-4.png`
5. Remove chroma key.
6. Save as `1024x1024` transparent PNG in `public/assets/pets/<id>/`.

## Prompt Guidance For Redo Batch

Use cute realistic style:

```text
cute semi-realistic animal mascot
realistic fur/feather/skin texture
soft studio lighting
expressive friendly eyes
appealing to elementary school children
not chibi
not mecha
```

Stage progression:

- Stage 1: baby / small / simple, minimal accessory.
- Stage 2: young / clearer species traits, one small accessory.
- Stage 3: adult / more complete body, richer texture, meaningful accessory.
- Stage 4: final form / more decorative and magical, but still realistic and cute.

Important:

- Later stages must be clearly more decorated than earlier stages.
- Stage 4 should have tasteful ornaments, sparkles, collar/scarf/cape/garland/etc. depending on species.
- Do not let ornaments cross the center crop line.
- Do not place text, symbols, or labels in the image.

## Suggested Sheet Prompt Template

Sheet A:

```text
Use case: game pet two-stage sprite sheet
Asset type: left-right two-panel evolution sheet for public/assets/pets/<id>/stage-1..2.png
Primary request: Create stages 1 and 2 of a cute realistic <animal> pet, planned for exact vertical-center cropping.
Scene/backdrop: flat pure chroma-key green background (#00FF00), no shadow, no frame, no labels.
Subject progression: left half stage 1 is <baby description>; right half stage 2 is <young description>.
Style/medium: cute semi-realistic animal mascot, realistic <fur/feather/skin> texture, soft studio lighting, expressive eyes, appealing to elementary school children, not chibi, not mecha.
Composition/framing: exactly two separate sprites in a left-right layout; left sprite stays fully inside the left half and right sprite stays fully inside the right half; keep both sprites clear of the vertical center cut line; all ears, paws, tails, accessories, and decorations fully inside their own half.
Constraints: no text, no watermark, no cropped edges, no element crossing the center line, isolated animal only.
```

Sheet B:

```text
Use case: game pet two-stage sprite sheet
Asset type: left-right two-panel evolution sheet for public/assets/pets/<id>/stage-3..4.png
Primary request: Create stages 3 and 4 of a cute realistic <animal> pet, planned for exact vertical-center cropping.
Scene/backdrop: flat pure chroma-key green background (#00FF00), no shadow, no frame, no labels.
Subject progression: left half stage 3 is <adult description>; right half stage 4 is <final form description with stronger decoration>.
Style/medium: cute semi-realistic animal mascot, realistic <fur/feather/skin> texture, soft studio lighting, expressive eyes, appealing to elementary school children, not chibi, not mecha.
Composition/framing: exactly two separate sprites in a left-right layout; left sprite stays fully inside the left half and right sprite stays fully inside the right half; keep both sprites clear of the vertical center cut line; stage 4 must fit fully inside the right half including all ornaments and sparkles.
Constraints: no text, no watermark, no cropped edges, no element crossing the center line, isolated animal only.
```

## Validation To Run After Redo

Only validate file completeness and image format/dimensions. Do not do edge scanning unless the user asks.

```powershell
Add-Type -AssemblyName System.Drawing
$ids = 'a_058','a_075','a_073','a_063','a_067','a_066','a_071','a_079','a_080','a_065','a_053','a_057'
$missing=@(); $bad=@(); $total=0
foreach($id in $ids){
  for($s=1;$s -le 4;$s++){
    $f="public\assets\pets\$id\stage-$s.png"
    if(!(Test-Path -LiteralPath $f)){ $missing += $f; continue }
    $total++
    $img=[System.Drawing.Image]::FromFile((Resolve-Path $f))
    try{
      if($img.Width -ne 1024 -or $img.Height -ne 1024 -or $img.PixelFormat.ToString() -ne 'Format32bppArgb'){
        $bad += "$f $($img.Width)x$($img.Height) $($img.PixelFormat)"
      }
    } finally {
      $img.Dispose()
    }
  }
}
[PSCustomObject]@{TotalFiles=$total; MissingCount=$missing.Count; BadCount=$bad.Count; Missing=($missing -join "`n"); Bad=($bad -join "`n")}
```

Also run:

```powershell
.\node_modules\.bin\tsc.cmd -b
```

## Notes

- Keep changes surgical.
- Do not delete unrelated temp files unless they are clearly from the current task.
- The repo has many untracked generated assets and other existing changes; do not revert user work.
- Generated images are saved under:

```text
C:\Users\陈辣条\.codex\generated_images\019e610f-7394-7692-9004-f5dcf99cbcb3
```

Copy generated assets into the project; leave original generated images in place.
