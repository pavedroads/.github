# Paved Roads

**The firm is invented. The platform is real. Nobody can pay here.**

Paved Roads is a payments firm that does not exist, with five teams, five apps and fifteen people that somebody made up. It runs on a developer platform that does exist, and all of it is here: code, rules, decisions and mistakes.

A team describes its app in one short file and asks with one command, `pave`. The platform builds, checks, signs and runs it. The easy way is the safe way.

**Begin here: [the handbook](https://pavedroads.github.io/company-handbook/).** It has a page for somebody who is new, for somebody who has something to finish, and for somebody who wants to know why.

![An invented payments firm with its five apps stands on a real developer platform. A product team writes code and one file, and asks with one command. An approver says yes. The platform builds, checks, signs and runs the app, and a last check lets no app start unsigned.](../docs/drawings/firm-and-platform.png)

*Its source is [firm-and-platform.drawio](../docs/drawings/firm-and-platform.drawio), and [this is how to change it](https://pavedroads.github.io/company-handbook/do/change-a-drawing/).*

[![The page of the app refunds in the portal. At its top something waits for a yes. Version 1.1.0 runs in production, and 1.2.1 in staging and development. 99.97% of its calls were answered without an error, and the goal is 99.9%. A curve shows its calls since six in the morning, and a red dot for 5 that failed. It is made of api with 3 copies, sender with 2 copies, a database and a topic, and it costs £38 a month.](https://raw.githubusercontent.com/pavedroads/company-handbook/09147a72181859a099baf1e423931afb8156b6c8/docs/pictures/portal-refunds.webp)](https://pavedroads.github.io/company-handbook/look-up/what-runs-today/#what-it-looks-like)

*One app in the portal, on 25 December 2026 at 09:10. The firm is invented, programs play its customers, and nobody gets a bill. The 5 calls that failed are from two trials, in which we broke something on purpose. [More pictures of what runs](https://pavedroads.github.io/company-handbook/look-up/what-runs-today/#what-it-looks-like)*

## For whom

- **You build software in a team.** See what a day looks like when nobody has to ask for a server, a right or a password. [Your first day](https://pavedroads.github.io/company-handbook/learn/)
- **You run a platform.** Copy what you like. Each decision says what else we looked at, and why not. [Decisions](https://pavedroads.github.io/company-handbook/decisions/)
- **You look after security.** Ten rules, each with its reason, its test and the point of PCI DSS that it comes from. [Security in one page](https://pavedroads.github.io/company-handbook/understand/security-in-one-page/)

## What is real, and what is not

| Invented | Real |
|---|---|
| the firm, its people and its customers | the code, under the [MIT licence](https://github.com/pavedroads/.github/blob/main/LICENSE) |
| the bank and the card processor: a small program of ours | the clusters, on one computer |
| every payment | the signatures, and the locks that check them |

One real person owns all of this today. Nearly all of it was put in place in one night, from 24 to 25 December 2026, through one account, so no second real person has read it yet. Where a rule asks for two people, the change says "no second person". We would rather show that than hide it.

**It is young.** Not everything runs yet, and no team from outside has worked with it. [What runs today](https://pavedroads.github.io/company-handbook/look-up/what-runs-today/) is the honest list. A number that we have not measured is called a goal.

## Try it

**Now, in your browser.** Follow [a payment of £20](https://pavedroads.github.io/company-handbook/understand/the-company/) through the firm, then see [how it is built](https://pavedroads.github.io/company-handbook/understand/how-it-is-built/). There are drawings.

**In a few minutes, on your computer.** You need Git and Node 26. A small program plays the platform, so nothing real is made or changed:

```console
$ git clone https://github.com/pavedroads/platform-cli && cd platform-cli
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

You sign in as Leila, who does not exist. The small program signs you in by itself, so you need not open the address that the command shows. Then you see what a new app would get, who agreed to a database and what it costs, and a no that says what to do.

`npm ci` says a few times that it skips an integrity check. It means our own packages. npm takes them from GitHub by the number of a commit, and such a number belongs to exactly one content.

**One app, with the real command.** [Download `pave`](https://github.com/pavedroads/platform-cli/blob/main/docs/install.md), one file for Linux, a Mac or Windows. Then start one of our apps with it:

```console
$ git clone https://github.com/pavedroads/product-web-merchant-app && cd product-web-merchant-app
$ pave app run
```

That needs Git, Docker and Node 26, and no sign-in. We tried it on Linux. On a Mac and on Windows only an app without a database was tried. Most other commands need a platform, and none of ours answers on the internet.

**The five apps, with a shop that you can click through.** You need Node 26, Docker with Compose, and about 600 MB of free memory. Nobody has tried it on anything but Linux:

```console
$ git clone https://github.com/pavedroads/platform-archetypes && cd platform-archetypes/practice/together
$ npm run up
```

The first time it fetches about 2 GB of images. Then it prints the address of `merchant-app`: sign up an invented café, open its till, and pay with a pretend card. [Its page](https://github.com/pavedroads/platform-archetypes/tree/main/practice/together) says how to let customers come, how to pay the cafés out, and how to see that the books match. `npm run down` takes it all away.

**All of it, on a machine of yours.** The guide stands in [platform-clusters](https://github.com/pavedroads/platform-clusters). It needs Linux with Docker and KVM, and room for two virtual machines: 26 GB of free memory, 14 threads and 60 GB of free disk. It installs nothing, and opens no port to your network. Nobody but us has followed it yet, so it may fail for you. Please tell us when it does.

## Where is what

The first word of a name says whose it is. What belongs to all of us begins with `company-`: the handbook, the files that say who is who (`company-org`), and the contracts between our repositories (`company-specs`). `platform-` is the team Platform, `security-` the team Security, `product-` an app, `team-` the wiki of a team. Only `.github` has nothing in front. [Every repository, and what is in it](https://pavedroads.github.io/company-handbook/look-up/repositories/)

| If you want to see | Look at |
|---|---|
| the command `pave`: how a team asks, and what a no looks like | [platform-cli](https://github.com/pavedroads/platform-cli) |
| the archetypes that new apps are made from, and the golden paths: the ready-made, safe ways to do a task | [platform-archetypes](https://github.com/pavedroads/platform-archetypes) |
| the rules that nobody can bypass, and the page where a person approves a release | [security-guardrails](https://github.com/pavedroads/security-guardrails) |
| how an image is built and signed | [platform-workflows](https://github.com/pavedroads/platform-workflows) |
| how our scanner looks for flaws in every image, before it goes live and every day after | [security-scanning](https://github.com/pavedroads/security-scanning) |
| the code of an app, such as the one that takes a customer's payment | [product-api-payments](https://github.com/pavedroads/product-api-payments) |
| who may do what, as files | [company-org](https://github.com/pavedroads/company-org) |
| what our repositories promise each other | [company-specs](https://github.com/pavedroads/company-specs) |

## Ask, propose, warn

- A question, or something is wrong: [where to ask](https://github.com/pavedroads/.github/blob/main/SUPPORT.md)
- You want to change something: [how to propose a change](https://github.com/pavedroads/.github/blob/main/CONTRIBUTING.md)
- You found a flaw that somebody could misuse: [tell us in private](https://github.com/pavedroads/.github/blob/main/SECURITY.md)
