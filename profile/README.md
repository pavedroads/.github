# Paved Roads

**The firm is invented. The platform is real. Nobody can pay here.**

Paved Roads is a payments firm that does not exist, with five teams, five apps and fifteen people that somebody made up. It runs on a developer platform that does exist, and all of it is here: code, rules, decisions and mistakes.

A team describes its app in one short file and asks with one command, `pave`. The platform builds, checks, signs and runs it. The easy way is the safe way.

**Begin here: [the handbook](https://pavedroads.github.io/handbook/).** It has a page for somebody who is new, for somebody who has something to finish, and for somebody who wants to know why.

## For whom

- **You build software in a team.** See what a day looks like when nobody has to ask for a server, a right or a password. [Your first day](https://pavedroads.github.io/handbook/learn/)
- **You run a platform.** Copy what you like. Each decision says what else we looked at, and why not. [Decisions](https://pavedroads.github.io/handbook/decisions/)
- **You look after security.** Ten rules, each with its reason, its test and the point of PCI DSS that it comes from. [Security in one page](https://pavedroads.github.io/handbook/understand/security-in-one-page/)

## What is real, and what is not

| Invented | Real |
|---|---|
| the firm, its people and its customers | the code, under the [MIT licence](https://github.com/pavedroads/.github/blob/main/LICENSE) |
| the bank and the card processor: two small programs of ours | the clusters, on one computer |
| every payment | the signatures, and the locks that check them |

One real person owns all of this today. So where a rule asks for two people, the change says "no second person". We would rather show that than hide it.

**It is young.** Not everything runs yet, and no team from outside has worked with it. [What runs today](https://pavedroads.github.io/handbook/look-up/what-runs-today/) is the honest list. A number that we have not measured is called a goal.

## Try it

**Now, in your browser.** Follow [a payment of £20](https://pavedroads.github.io/handbook/understand/the-company/) through the firm, then see [how it is built](https://pavedroads.github.io/handbook/understand/how-it-is-built/). There are drawings.

**In a few minutes, on your computer.** You need Git and Node 26. A small program plays the platform, so nothing real is made or changed:

```console
$ git clone https://github.com/pavedroads/pave && cd pave
$ npm ci --ignore-scripts
$ node command/test/stand-in.ts 7090
```

In a second terminal, in the same folder:

```console
$ export PAVE_ADDRESS=pavedroads.localhost:7090
$ node command/main.ts login --code
$ node command/main.ts app create vouchers --type api --purpose "Sells vouchers" --tier low --data internal --plan
$ node command/main.ts why refunds/db
$ node command/main.ts app retire fees
```

You sign in as Leila, who does not exist. Then you see what a new app would get, who agreed to a database and what it costs, and a no that says what to do.

**All of it, on a machine of yours.** The guide stands in [clusters](https://github.com/pavedroads/clusters). It needs Linux with Docker and KVM, and room for two virtual machines: 26 GB of free memory, 14 threads and 60 GB of free disk. It installs nothing, and opens no port to your network. Nobody but us has followed it yet, so it may fail for you. Please tell us when it does.

## Where is what

| If you want to see | Look at |
|---|---|
| how a team asks, and what a no looks like | [pave](https://github.com/pavedroads/pave) |
| the ready-made ways, and the code an app begins with | [golden-paths](https://github.com/pavedroads/golden-paths) |
| what nobody goes around, and the page for a yes | [guardrails](https://github.com/pavedroads/guardrails) |
| how an image is built and signed | [workflows](https://github.com/pavedroads/workflows) |
| who may do what, as files | [org](https://github.com/pavedroads/org) |
| what the parts promise each other | [specs](https://github.com/pavedroads/specs) |

## Ask, propose, warn

- A question, or something is wrong: [where to ask](https://github.com/pavedroads/.github/blob/main/SUPPORT.md)
- You want to change something: [how to propose a change](https://github.com/pavedroads/.github/blob/main/CONTRIBUTING.md)
- You found a flaw that somebody could misuse: [tell us in private](https://github.com/pavedroads/.github/blob/main/SECURITY.md)
