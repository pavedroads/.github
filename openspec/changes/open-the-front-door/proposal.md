# Proposal

## Why

Our repositories are public because they teach. Whoever comes from a talk has a few minutes, and must not take an invented firm for a real one. They need one page that says what this is, how to try it, where to ask, and what happens with a change or a flaw they send.

## What Changes

- The organisation gets a first page: what is invented, what is real, and three ways on.
- One guide brings the whole demo up on one machine, without asking us for anything.
- Every repository offers the same three forms: a question, something is wrong, a wish.
- A flaw is reported in private, on GitHub and not by e-mail, and a person answers.
- A change from outside runs nowhere before one of us has looked at it, and two of us read it.
- A check in every repository refuses what is private: addresses, e-mail, keys.
- The MIT licence stands in every public repository, and a check looks for it.

## Capabilities

### New Capabilities

- `front-door`: the first page, trying it, the forms, private reports, changes from outside, nothing private in public, the licence

### Modified Capabilities

None. This is the first change.

## Impact

- Owner: Platform. Security answers the private reports.
- GitHub shows these pages in every repository that has none of its own. So no other repository writes its own version, also not `platform-archetypes`, where the golden paths lie.
- Leans on `platform-clusters/demo-machine` for the demo, on `company-org/github-settings` for private reports and for the yes before a stranger's run, on `security-guardrails/approval` for the two who read, and on `platform-workflows/app-build` and `platform-cli/apps` for the check for private things in every repository.
- By hand, by an owner: pin six repositories, and give Security the right to see private reports.
