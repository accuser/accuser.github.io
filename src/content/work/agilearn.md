---
title: Agilearn
summary: Seventeen free, self-directed guides for learning Python seriously, with tutorials that run in the browser and need no install, sign-up or server.
kind: Learning platform
role: Author, designer and developer
period: 2026 – present
status: Live
stack: [Python, MkDocs Material, Jupyter, Pyodide, Thebe, Cloudflare]
accent: '#4c4fd8'
featured: true
order: 2
links:
  - { label: agilearn.co.uk, href: 'https://agilearn.co.uk/' }
sample:
  caption: Every guide has the same four parts
  language: text
  code: |
    Learn       step-by-step tutorials you run in the page
    Recipes     short, task-focused how-tos
    Reference   quick lookups
    Concepts    why things work the way they do
---

## The problem

Learners who are serious about Python tend to bounce between scattered
tutorials, each with its own structure and each assuming a local setup that
does not yet work. Setting up an environment is often the first thing that goes
wrong, and it happens before any learning starts.

## The idea

Agilearn brings seventeen guides, from conditional logic to concurrency and
packaging, under one roof, and gives every guide the same four-part shape:
**Learn**, **Recipes**, **Reference** and **Concepts**. Once you know where to
look in one guide, you know where to look in all of them.

Every tutorial is a Jupyter notebook, and every code cell has its own *Run*
button. Python runs entirely client-side with Pyodide, so you can edit the code
and see the output on the page: no install, no account and no server. Your
edits stay on your own machine.

## What I built

- The guides themselves: tutorials, recipes, reference pages and concept
  pieces, with recipes rewritten to one task-focused template across the site.
- A static site on MkDocs Material, with theme overrides and a small plugin
  that rewrites notebook links.
- In-page execution with Thebe and a vendored Pyodide kernel, including the
  service-worker set-up that the browser kernel needs to run from the site root.
- An accessibility pass covering skip links, accessible names for heading
  permalinks and distinct labels for nested navigation landmarks.

## Licensing

The code is MIT-licensed and the prose is published under CC BY 4.0, so
teachers can reuse and adapt the material.
