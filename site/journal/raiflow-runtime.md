---
title: "From node calls to payment events"
project: "Payment infrastructure"
category: "Research and development"
displayDate: "7 Dec 2026"
order: 80
description: "RaiFlow and the RPC gateway address two different parts of integrating Nano into a service."
source: "https://github.com/OpenRai/RaiFlow/releases"
---

RaiFlow’s August release series packaged the payment model, webhook integration and SDK. October brought the 4.0.0 package changes into the repository. These components give an application a place to handle detection and settlement after it observes activity on the ledger.

The gateway works closer to the node. Its November update added read-only JSON-RPC batches and client examples. A service can group reads while using a separate confirmation stream to follow new activity.

[RaiFlow releases](https://github.com/OpenRai/RaiFlow/releases) · [Payment runtime](https://github.com/OpenRai/RaiFlow) · [Gateway examples](https://github.com/OpenRai/nano-rpc-gateway/tree/main/examples)
