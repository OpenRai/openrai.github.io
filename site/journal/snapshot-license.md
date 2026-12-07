---
title: "Publishing and recovering ledger snapshots"
project: "Ledger distribution"
category: "Research and development"
displayDate: "7 Dec 2026"
order: 40
description: "The snapshot swarm records how to distribute a changing ledger snapshot and recover its publisher."
source: "https://github.com/OpenRai/nano-snapshot-swarm"
---

The producer publishes snapshots through BEP 46 mutable torrents, allowing mirrors to follow a changing publication. The repository keeps the producer, mirror and status API together with interoperability research.

August work documented a publisher recovery and added disk and seeder safeguards. The retrospective and operating documentation are the lasting outputs for anyone running another mirror.

[Snapshot swarm](https://github.com/OpenRai/nano-snapshot-swarm) · [Interoperability research](https://github.com/OpenRai/nano-snapshot-swarm/blob/main/INTEROP-RESEARCH.md) · [Operations documents](https://github.com/OpenRai/nano-snapshot-swarm/tree/main/docs)
