---
title: Transpose
summary: A pair of books that bridge software engineering and data science in both directions, each starting from what its reader already knows.
kind: Book series
role: Author
period: '2026'
status: Published, free to read online
stack: [Quarto, Python]
accent: '#0f7b6c'
featured: true
order: 3
links:
  - { label: transpose.guide, href: 'https://transpose.guide/' }
  - { label: Thinking in Uncertainty, href: 'https://thinking-in-uncertainty.transpose.guide/' }
  - { label: Building with Certainty, href: 'https://building-with-certainty.transpose.guide/' }
  - { label: Reader feedback, href: 'https://github.com/accuser/thinking-in-uncertainty-book' }
sample:
  caption: Two books, two directions
  language: text
  code: |
    Thinking in Uncertainty
      software engineering  →  data science

    Building with Certainty
      data science  →  software engineering
---

## The problem

Software engineers and data scientists solve different kinds of problems with
overlapping tools and divergent instincts. Most resources that try to cross the
gap assume either a background the reader does not have or no technical
background at all: the first leaves readers pattern-matching formulae they do
not understand, and the second wastes their time explaining what a function is.

## The idea

*Transpose* is a series that crosses the gap in both directions, and every book
in it follows the same principles:

- **Start from what you know.** Each concept is introduced through something the
  reader already understands, then extended into new territory.
- **Intuition before formalism.** Whether it is a proof or a design pattern, the
  *why* comes before the *how*.
- **Executable examples.** Every technique comes with complete, runnable code,
  not pseudocode or snippets.
- **Honest about difficulty.** Where a concept is genuinely hard, or an analogy
  breaks down, the book says so.

## The books

**Thinking in Uncertainty** is for software engineers who have been asked to
evaluate a model, review a data pipeline or judge whether a result is
statistically significant. It begins with one uncomfortable shift (the same
input can produce different outputs, and that is not a bug) and builds through
distributions and probability to inference, A/B testing, Bayesian reasoning and
modelling. I wrote it while making the same transition myself.

**Building with Certainty** goes the other way. It is for data scientists whose
models work in a notebook but who are now asked to make them reproducible,
tested and deployable. It starts from the fact that a notebook is not a system,
and builds up version control, reproducible environments, readable and modular
code, testing (even when outputs are stochastic) and the practices that let
other people run and trust their work.

## How they are made

Both books are written in Quarto and published as websites, with runnable Python
throughout. Readers report problems and discuss the material through a public
GitHub repository with issue templates that ask for the chapter and the exact
passage.
