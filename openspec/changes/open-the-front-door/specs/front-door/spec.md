# Spec Delta

## Purpose

What somebody from outside finds here, and what becomes of their change.

## ADDED Requirements

### Requirement: The first page says what is real

The organisation's page SHALL say first that the firm and its people are invented, the platform is real, and nobody can pay here. Then: try it, ask, report a flaw. A number that we have not measured SHALL be called a goal.

#### Scenario: A visitor after a talk
- **WHEN** somebody new opens the page
- **THEN** the first screen says what is invented, what is real, and where to begin

### Requirement: It can be tried on one machine

The platform has no public address. One guide SHALL bring a stranger from a Linux machine to our running apps (`platform-clusters/demo-machine`), without a right from us. It SHALL say first what the machine needs, how long it takes, and when it last worked.

#### Scenario: On a spare computer
- **WHEN** a visitor follows the guide
- **THEN** merchant-app opens in their browser within the time it names

### Requirement: Every question has a form

Every repository SHALL offer the same three forms: a question, something is wrong, a wish. Each says who answers, within two weeks. A wish, such as a path or an image, SHALL say who would use it and how often.

#### Scenario: A wish without a number
- **WHEN** a visitor asks for a path and leaves out how often
- **THEN** GitHub refuses the form

### Requirement: A flaw is reported in private

`SECURITY.md` SHALL lead to GitHub's private report, which only Security and the owners can read, and to no e-mail address. A person SHALL answer within 5 working days. Whoever found the flaw is named, if they like.

#### Scenario: One refund, paid twice
- **WHEN** a visitor knows how to get one refund twice, and reports it in `product-api-refunds`
- **THEN** Amara can read it, and no other visitor can

### Requirement: A stranger's change waits for us

Anybody may read, copy and propose, nothing else. `CONTRIBUTING.md` SHALL say which repositories take a change, and that two of us read it (`security-guardrails/approval`). No workflow SHALL run on it until one of us has looked and said so, every time. Then it gets the checks, and no secret, no right to write or sign, no test copy, no agent, and no run of ours reads what it left.

#### Scenario: A change that looks for secrets
- **WHEN** a stranger's pull request changes a workflow to send away what it finds
- **THEN** nothing of it has run when Elin opens it, closes it and says why

### Requirement: Nothing private stands in public

A check in every repository SHALL refuse a change with an address from a private network other than the demo's own, a personal e-mail address (also behind a commit) or a key, and name the line or commit without repeating it. Names of our machines and networks SHALL never stand in Git: a list outside it is read before each push.

#### Scenario: An address slips in
- **WHEN** Mateo's pull request in `platform-clusters` holds the address of our machine
- **THEN** the check refuses it, and says that it was public already

### Requirement: The licence stands in every repository

Every public repository SHALL have the MIT licence as its own file. The hourly check in `company-org` names each one without it.

#### Scenario: One was forgotten
- **WHEN** a new repository has no `LICENSE`
- **THEN** within the hour its team has a card about it

### Requirement: One drawing shows the firm and its platform

The first page SHALL show one drawing below the line that says where to begin: what customers use, what a team writes, and what the platform does with it. It SHALL name every app of ours that is not there for practice, and every team that has one. The check SHALL refuse a change while the drawing lacks one of them.

#### Scenario: A sixth app
- **WHEN** `company-org` has a line for a sixth app, and somebody opens a pull request here
- **THEN** the check is red, and names the app that the drawing lacks

#### Scenario: A visitor looks for one minute
- **WHEN** somebody who has never heard of us looks at the drawing for one minute
- **THEN** they can say what a team writes, what the platform does, and what customers use
