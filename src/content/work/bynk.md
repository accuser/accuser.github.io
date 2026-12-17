---
title: Bynk
summary: A statically typed, architecture-first language for backend services. Contexts, services and agents are part of the language and checked by the compiler; it compiles to typed TypeScript and runs on Cloudflare Workers.
kind: Programming language
role: Designer and lead developer
period: 2026 – present
status: 1.0 release candidate
stack: [Rust, TypeScript, Cloudflare Workers, LSP, MCP]
accent: '#d9480f'
featured: true
order: 1
links:
  - { label: bynk-lang.org, href: 'https://bynk-lang.org/' }
  - { label: The Bynk Book, href: 'https://bynk-lang.org/book/' }
  - { label: Source on GitHub, href: 'https://github.com/bynk-lang/bynk' }
sample:
  caption: greeter.bynk
  language: bynk
  code: |
    context greeter

    service api from http {
      on GET("/hello/:name") (name: String)
        -> Effect[HttpResult[String]] by Visitor {
        Ok("Hello, \(name)!")
      }
    }
---

## The problem

Most backend code keeps its architecture outside the code: in diagrams, folder
conventions and review comments. Nothing checks that a service only talks to
what it should, or that a value crossing a boundary is what it claims to be.
Those rules drift, and the drift shows up as bugs in production.

## The idea

Bynk makes the shape of a program part of the language. A `context` is the unit
of deployment and becomes one Cloudflare Worker. Services, stateful *agents*
and the capabilities between them are declared, typed and checked by the
compiler, so an architectural mistake is a compile error rather than a design
review finding.

- **Make illegal states unrepresentable.** Refined types (types that carry a
  predicate), opaque types and errors as values (`Result`, `Ok`, `Some`,
  `None`) remove whole classes of bug.
- **Honest effects and capabilities.** Dependencies are declared in signatures
  (`given Logger`), supplied by the platform and mockable in tests.
- **Readable output.** The compiler emits typed TypeScript you can read, run and
  deploy; the router, boundary validation and Worker entry point are generated.
- **Testing in the language.** `suite` and `case` blocks, `expect` and value
  fabrication with `Val[T]` ship with the compiler.

## What I built

The compiler and toolchain are written in Rust and ship as prebuilt binaries for
Linux, macOS and Windows. Around the compiler:

- a CLI covering `new`, `dev`, `check`, `test`, `fmt`, `deploy` and `explain`;
- a language server and a VS Code extension;
- `bynk mcp`, an MCP server that lets AI agents ask the toolchain about
  diagnostics, symbols, architecture and wire contracts;
- GitHub Actions to install, check and deploy Bynk projects;
- an organisation-wide compatibility canary that re-runs every enrolled
  project against each new release and opens an issue in any it breaks;
- *The Bynk Book*, a reference, a playground and a blog.

## How it is made

The language evolves in small, specification-first increments: each change is
written down before it is built, and the Book documents only what compiles
today. Over 5,000 commits and more than 100 tagged releases later, Bynk is at
its 1.0 release candidate.

## Books

Three books sit beside the online Book, each with a different job:
[*Architecture that Compiles*](https://github.com/bynk-lang/architecture-that-compiles)
argues for the language's design, [*Building with
Bynk*](https://github.com/bynk-lang/building-with-bynk) teaches it by building a
multi-context online shop a chapter at a time, and [*Testing with
Bynk*](https://github.com/bynk-lang/testing-with-bynk) shows how to verify that
shop. All three are typeset for print and are in draft.
