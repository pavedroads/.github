# .github

The front door: what this is, how to try it, how to ask, how to tell us about a flaw. What it promises, and how far it is: [the spec](openspec/changes/open-the-front-door/proposal.md), [how it is built](openspec/changes/open-the-front-door/design.md), and [what is done and what is not](openspec/changes/open-the-front-door/tasks.md).

What a visitor sees first. GitHub shows [profile/README.md](profile/README.md) on the page of the organisation. It shows the other pages and the forms in each of our repositories that has none of its own.

![The pages and forms of this repository are written once. GitHub shows them in every other repository that has none of its own, and the first page on the page of the organisation. From there a visitor can send an issue, a private report about a flaw or, where we take one, a pull request.](docs/drawings/front-door.png)

*Its source is [front-door.drawio](docs/drawings/front-door.drawio), and [this is how to change it](https://pavedroads.github.io/company-handbook/do/change-a-drawing/).*

| File | What it is |
|---|---|
| [profile/README.md](profile/README.md) | the first page of the organisation |
| [CONTRIBUTING.md](CONTRIBUTING.md) | how to propose a change |
| [SECURITY.md](SECURITY.md) | how to tell us about a flaw, in private |
| [SUPPORT.md](SUPPORT.md) | where to ask |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | how we treat each other |
| [.github/ISSUE_TEMPLATE](.github/ISSUE_TEMPLATE) | the three forms: a question, something is wrong, a wish |
| [.github/pull_request_template.md](.github/pull_request_template.md) | what a pull request says when it opens |
| [check/](check) | reads all of this on each change |

No other repository may have a form of its own. As soon as it has one, GitHub shows none of ours there.

**Not seen yet:** somebody from outside the organisation who sends a form or a pull request. Both wait for the first visitor.

## Try it in five minutes

You need Node 26.

```console
$ npm ci --ignore-scripts
$ npm test
```

The check refuses a link that leads nowhere, a name with an @ before it, and a time or a share that is neither called a goal nor measured.

## How it is released

There are no versions. What is on `main` is what a visitor sees.

## Where the rest is written

Everything longer stands in the [handbook](https://github.com/pavedroads/company-handbook).

This repository belongs to Platform. It is one of several that make up [Paved Roads](https://github.com/pavedroads), a small and complete example of a developer platform. Licence: [MIT](LICENSE).
