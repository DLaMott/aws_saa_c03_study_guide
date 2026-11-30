# AWS Certified Solutions Architect – Associate (SAA-C03) Study Guide

Personal study notes, condensed revision sheets and practice questions for the AWS SAA-C03 exam, published as a searchable website.

**Site:** https://dlamott.github.io/aws_saa_c03_study_guide/

## What's inside

All source content lives in `content/`.

| Folder | Contents |
|---|---|
| `content/notes/` | Full course notes, one file per chapter (IAM, EC2, S3, VPC, serverless, databases, DR, and more), plus a "Key Matches" cheat sheet |
| `content/handnotes/` | Short per-chapter summaries for quick revision, including a service key-mapping sheet |
| `content/flashcards/` | Flip cards: service cards (one per in-scope service), comparison breakdowns, exam-style scenario questions and traps |
| `content/waf/` | Well-Architected Framework: overview, the pillars, how to run a review, with transcripts (PDF) |
| `content/mcq/` | Multiple-choice practice questions with answers and explanations, grouped three ways |

Site pages in `content/` itself: Home (`index.md`), Start Here (`start-here.md`) and Final Review (`final-review.md`). The main folders have an `index.md` overview page.

Practice questions (`content/mcq/`):

- `section-based/`: one file per exam domain (Resilient, High-Performing, Secure, Cost-Optimized)
- `topic-based/`: one file per service (EC2, S3, VPC, Lambda, and others)
- `review_mode/` and `tm/`: extra question sets
- `SAA_MCQ.md`: a general mixed set

Each answer is in a collapsible block, so you can try the question before revealing it.

## Flash cards

On the site, each deck shows one card at a time: flip it, mark it **Got it** or **Study again**, then review the ones you marked. You can shuffle a deck or switch to a list. Keys: Space flips, arrows move, 1 and 2 mark.

Marks and your place are saved in the browser's local storage (per device; clearing site data removes them). Marks are matched by question text, so editing a question resets that card's mark.

| Files | Kind of card |
|---|---|
| `services-*.md` | Service name on the front. The `<div class="fc-reversible"></div>` line adds the description-to-name direction, which uses the back's first two paragraphs (*What it is*, *Use it when*) as the clue, so don't put the service's name in them |
| `breakdown-*.md` | A topic on the front, a comparison or key points on the back |
| `quick-traps.md` | True or false |
| `0-*.md` to `9-*.md` | Multiple-choice questions |

To add a card (choices are only for multiple-choice decks), follow the same pattern in a file in `content/flashcards/`:

```markdown
### 1. Question

- **A.** First choice
- **B.** Second choice

<details>
<summary>Answer</summary>

**B. Second choice**

Why it's right.

</details>
```

The flip view is in `content/javascripts/flashcards.js` and `content/stylesheets/flashcards.css`. On GitHub, or without JavaScript, cards show as a list with drop-down answers. New decks also need a menu entry in `mkdocs.yml` and a row in `content/flashcards/index.md`.

## Suggested way to use it

The site's **Start Here** page (`content/start-here.md`) explains the order:

1. Read a topic's handnote; use the full notes for detail.
2. Test your memory with flash cards.
3. Answer practice questions for the topic.
4. Review each miss, then take timed practice exams and finish with **Final Review**.

## Running the site locally

Requires Python 3.

```bash
pip install -r requirements.txt
mkdocs serve        # http://127.0.0.1:8000, live reload
mkdocs build --strict   # build to ./site; fail on warnings
```

`--strict` does **not** catch every broken link. MkDocs reports some, such as bad in-page links, only as `INFO` messages, and it doesn't check image paths written in raw HTML. Read the build output, and prefer Markdown image syntax: `![description](./img/file.png)`.

## Project layout

```
content/            site source (markdown, images, PDFs, flash card script and styles)
mkdocs.yml          site config and sidebar navigation
hooks/              small MkDocs hook so markdown renders inside <details> answer blocks
requirements.txt    pinned MkDocs dependencies
.github/workflows/  GitHub Actions workflow that deploys to GitHub Pages
```

## Editing content

- Add or edit markdown under `content/`. Images go in the `img/` folder next to the notes that use them and are linked with relative paths.
- New pages must be added to the `nav:` section of `mkdocs.yml` to appear in the sidebar.
- Pushing to `main` rebuilds and redeploys the site automatically (Pages source must be set to **GitHub Actions** in the repo settings).

## Notes

- Some answers were corrected against current AWS behaviour (for example Aurora Serverless v1 vs v2). Corrections are marked in the question files.
- These are personal study notes and are not affiliated with or endorsed by AWS.
