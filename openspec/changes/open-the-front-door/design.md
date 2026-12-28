# Design

## Context

A repository called `.github` is special on GitHub. Its pages and forms show up in every repository of the organisation that has none of its own, and `profile/README.md` is the organisation's first page. We have 23 public repositories, one real person who answers, and readers who may come from anywhere.

![The pages and forms of this repository are written once. GitHub shows them in every other repository that has none of its own, and the first page on the page of the organisation. From there a visitor can send an issue, a private report about a flaw or, where we take one, a pull request.](../../../docs/drawings/front-door.png)

## Goals / Non-Goals

- Goals: a stranger knows in one minute what this is, and nothing they send can do harm or get lost.
- Non-goals: teaching the platform (`company-handbook/pages`), building the demo (`platform-clusters/demo-machine`), and who reads a change (`security-guardrails/approval`).

## Decisions

**Only what GitHub has.** `profile/README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `SUPPORT.md`, three forms, and one form for flaws. A visitor arrives on GitHub first, and these pages need nothing that runs. For everything longer they lead to `pavedroads.dev`. Looked at: that site as the first page. It would be one click further away.

**No repository has a form of its own.** As soon as one repository has one, GitHub shows none of ours there. So the wish for a path or an image is one of the three, and neither `platform-archetypes`, where the paths lie, nor `platform-images` needs another. Looked at: a set for each repository. That is 23 sets that drift apart.

**The forms set no label.** GitHub leaves a label out, without a word, when the repository does not have it. The first line of a form says which kind it is.

**The guide stands in `platform-clusters`,** beside the one command that it explains, and is tried with it. It needs Linux with Docker and KVM, and room for two virtual machines: 22 GB of memory with 12 threads, and 2 GB with 2. Nothing is installed, and no port is opened to a network. The visitor signs in as one of the invented people. The first page has the link, what the machine needs, and the day on which the guide last worked. Looked at: the steps here as well. They would soon differ.

**A stranger's run waits for a yes,** also when that person has helped before. GitHub's usual setting asks only the first time, and one good change is easy to make. The setting is in `company-org/settings/actions.yaml`. What strangers could start by themselves, such as a run after a comment, starts nowhere (`company-org/github-settings`).

**No e-mail address stands anywhere.** `company-org/settings/security.yaml` switches on GitHub's private reports for every public repository, and they need none. Whoever wants to tell us in private how somebody behaved uses the same form. Looked at: an address for Security. It would be one more private thing in public.

**We promise that nothing private is public, and `platform-workflows` checks it.** `repository.yml` runs on every pull request, inside the shared builds or alone (`platform-workflows/app-build`), and nothing goes in while it is red (`security-guardrails/approval`). In a team's wiki, where nobody has to ask, it can only tell afterwards. It looks for addresses from private networks, for personal e-mail addresses, also behind each commit, and for keys. The addresses of the demo's own networks and the invented people pass. The names of our machines stand on a list outside Git, read before each push. Looked at: one run at night over everything. By then somebody has read it. Our scanner reads the whole history as well (`security-scanning/look`).

**We promise little and keep it.** Two weeks for a question, 5 working days for a flaw. One person can keep that next to a job.

**The licence is a file in each repository.** GitHub does not hand it down. The starter code brings it for apps, we add it by hand to our own, and the check that goes through all repositories every hour anyway names what is missing. Looked at: a timed run of its own for this.

## Risks / Trade-offs

- [Somebody takes the firm for a real one] → the first lines say it, no page asks for data, and there is no phone number or address.
- [What stood in a branch was public, even if the check then refuses it] → the page of the check says what to do: a key is changed at once.
- [A merge can publish somebody's e-mail address after the check] → everybody hides it in GitHub's settings first.
- [GitHub writes about a private report only to people who watch that repository] → whoever answers for Security watches all of them.
- [Security can't see a private report without the right] → an owner gives the team that right. Until then the owner reads them.
- [The demo needs GitHub Apps whose keys only we have] → the guide starts what is public and follows our Git. Whoever wants to make their own apps needs their own organisation, and the guide says so.
- [A flood of issues or changes] → an owner can close the door for strangers for a day, with a button on GitHub.

## Not tried yet

- The whole demo on an empty machine, by somebody who did not build it, without any sign-in of ours. Both virtual machines, their walls and the three clusters have run.
- A private report: who is told, and whether Security sees it on the Free plan.
- That a run from outside waits for a yes every time, on the Free plan.
- That the forms for a question and for a wish, and the page where to ask, show up in a repository that has none. The other pages were seen in `company-specs`, and the form "Something is wrong" in `company-handbook`.
