---
title: rvpod
summary: A RISC-V system emulator in Rust that compiles to WebAssembly, boots Linux in a browser tab and runs unmodified OCI containers, entirely client-side.
kind: Emulator
role: Designer and developer
period: 2026 – present
status: In progress
stack: [Rust, WebAssembly, RISC-V, Linux, OCI]
accent: '#a23d8f'
featured: true
order: 4
links:
  - { label: Source on GitHub, href: 'https://github.com/accuser/rvpod' }
sample:
  caption: Roadmap
  language: text
  code: |
    0  Foundations                done
    1  User-level ISA (RV64IMAC)  done
    2  Privileged arch, platform  done
    3  Floating point (F, D)      done
    4  Storage (virtio-blk)       done
    5  Browser                    done
    6  Snapshots                  in progress
    7  Containers                 in progress
    8  Networking                 planned
    9  JIT                        planned
---

## The goal

A real Linux machine in a browser tab, with nothing to install and no server
doing the work: open a page, get a shell within two seconds, and run an
unmodified container image such as Alpine with Python.

## What runs today

The emulated hart implements RV64IMAFDC in machine, supervisor and user modes,
with interrupts and Sv39 virtual memory, on a board with a CLINT, a PLIC, a
16550 UART and virtio-mmio block and entropy devices. The SBI is served from
Rust rather than from M-mode firmware.

- Floating point is computed in software and passes Berkeley TestFloat; the
  `riscv-tests` conformance suites run in CI.
- A Linux 6.18 kernel boots Alpine 3.24 from an ext4 root disk, with `python3`
  and a working `apk`.
- In the browser, the same machine runs in a Web Worker behind an xterm.js
  terminal. Its root disk is fetched in hash-verified chunks and cached in the
  browser's private file system, and it boots in Chromium, Firefox and WebKit in
  CI.
- Whole-machine snapshots can be saved natively and restored in the browser, to
  skip the boot.
- A guest agent runs commands, terminal sessions and containers with `crun`, and
  an image pipeline pulls OCI images from a registry and builds the disks they
  run from.

## How it is built

The work is split into small crates with one job each: the core (decoder,
interpreter, MMU and soft-float) is `no_std` and reaches the rest of the
machine only through a `Bus` trait, so the same code runs natively and as
WebAssembly. Each phase on the roadmap has a concrete exit criterion, such as a
conformance suite passing or a shell appearing within two seconds of page load,
and the next phases are networking through a relay and a JIT.
