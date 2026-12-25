# Tasks

## 1. What nobody has tried yet

- [ ] 1.1 Open a pull request and an issue with an account that is not in the organisation. The owner has to lend one. See that our pages and forms show up in a repository that has none, and that no workflow runs before somebody has said yes, also on the second pull request.
- [ ] 1.2 Send a private report with the same account. See that Security can read it, that an ordinary member and somebody without an account can't, and write down who is told and how soon.
- [ ] 1.3 While nothing in the demo has to be kept, take it away with its data, so that nothing of ours is left on its machine. Start it again from what is public, without any sign-in of ours. See that merchant-app opens, or write down what is missing, and measure time, memory and how much it fetches.

## 2. The pages

- [ ] 2.1 Write the first page. Let somebody read it for one minute who has never heard of us. The test passes when they can say what is invented, what is real and where to begin. It stays open until such a person has read it.
- [ ] 2.2 Write `CONTRIBUTING.md`, and the page about how we treat each other, with the way to tell us in private. Compare it with `org/repositories.yaml`, and see that it says for each repository whether it takes a change from outside, that two of us read it, and that one of us merges it. No e-mail address stands in it.
- [ ] 2.3 Write `SECURITY.md` and the form for flaws. See that GitHub shows the page above the form in a repository that has none of its own.
- [ ] 2.4 Write a check for every pull request here. The test shows that a dead link, a name with `@`, and a number without "goal" or "measured" are refused.

## 3. The forms

- [ ] 3.1 Write the three forms. See that GitHub refuses each one while a needed line is empty, and that a wish has to say who would use it and how often.
- [ ] 3.2 Look for repositories with a form of their own. The check names each one, because ours do not show there.

## 4. What every repository needs

- [ ] 4.1 By hand, by everybody with a real account, before their first merge: hide their own e-mail address in GitHub's settings. See that a merge in a test repository shows GitHub's address in its place, and that the page "Somebody joins" in `team-platform/org/` asks for it.
- [ ] 4.2 Agree with `workflows/app-build` on what `repository.yml` has to find, and write the page that says what to do when it refuses, also how to mend a commit that carries a personal e-mail address. The tests pass for an address from a private network, an e-mail address in a file and one behind a commit, and a key, for the invented people and the demo's own networks, and for a log that does not repeat what was found.
- [ ] 4.3 Bring that check into every repository, with the shared build where an app or a tool lives. Put an invented key into a branch of each kind, and see that all refuse it, that nobody can merge it once `main` asks for `approval` (`org/github-settings`), and that a team's wiki tells afterwards.
- [ ] 4.4 Put `LICENSE` into every public repository that we make by hand, and see that the starter code brings it into the others. Take it out of a test repository, and see that its team gets one card within the hour, and no second one an hour later.

## 5. Open the door

- [ ] 5.1 Write the guide, in `clusters` beside the command that it explains. Let somebody follow it who did not write it, on a machine that has never seen it. That takes a second machine and somebody new, so it waits for a visitor who has both. See that it takes no longer than it says, and that one command leaves nothing behind.
- [ ] 5.2 By hand, by an owner: pin the six repositories that explain most, and give Security the right to see private reports. See that a visitor finds the guide from the first page with one click.
