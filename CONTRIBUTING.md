# How to propose a change

Anybody may read, copy and propose. Small changes are the best way in: a sentence that you had to read twice, an example that did not work.

## Which repositories take a change

| Repository | A change from outside |
|---|---|
| `company-handbook`, `.github` | yes, please. Also one single word |
| `company-specs`, `platform-agents`, `platform-archetypes`, `platform-cli`, `platform-clusters`, `platform-images`, `platform-workflows`, `security-guardrails`, `security-scanning` | yes. For more than a small mending, [open a wish](https://github.com/pavedroads/company-handbook/issues/new?template=wish.yml) first, so that nobody works for nothing |
| `company-org` | no. It says who the people of the firm are |
| `platform-deployments` | no. Only our program writes there |
| the apps and the wikis of the teams | no. They belong to the story of the invented teams |

## How it goes

1. Copy the repository (GitHub calls it a fork), and change one thing.
2. Run its tests. The front page of each repository names the one command.
3. Open a pull request. Say what changes for whom, why, and how you tried it.
4. **Nothing runs until one of us has looked.** That is so every time, also when you have helped before. A change can hold a program that steals, and we can't see from outside that yours does not.
5. Two of us read it, because we do not know who sent it. Today there is one real person here, and the change then says so.
6. One of us merges it.

You hear from a person within two weeks.

## What we look at

- Does it do one thing, and does the text say which?
- Is there a test that fails without it?
- Is it plain English? Many of our readers learned it later. [Our words](https://pavedroads.github.io/company-handbook/look-up/words/)
- Does it hold anything private? A check refuses e-mail addresses, private networks and keys. What you push is public from the first second, also when the check then says no.

## Before your first commit

GitHub shows the e-mail address of each commit to everybody. Switch on "Keep my email addresses private" in [your settings](https://github.com/settings/emails), and use the address that GitHub gives you there.

## Your rights

What you send stands under the [MIT licence](LICENSE), like everything here. Send only what is yours. If something comes from elsewhere, say from where and under which licence.

Did a program write a part of it? That is fine, and you answer for it as for your own.
