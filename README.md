# [Looprails](https://looprails.io/) Version of the PR Review By Titstack

This repo contains the looprail version of the [titstack pr-readiness](https://github.com/ChrisTitusTech/titstack/tree/main/.agents/skills/pr-readiness).

It's simply here to provide an example for how such complex workflows work in looprails.

<p align="center">
  <a href="https://www.youtube.com/shorts/9Oto489BuHA">
    <img src="https://i.ytimg.com/vi/9Oto489BuHA/oardefault.jpg" alt="Watch the video: Titstack PR Review Process" width="280">
  </a>
  <br>
  <a href="https://www.youtube.com/shorts/9Oto489BuHA">▶ Promotion Video Explaining this repo! </a>
</p>

## Howto

- Clone this repo
- [Optional] use nix to load all needed dependencies in the flake
- Using an agent (it loads the .mcp.json) or the cli (`looprail run pr-review-batch`) run the pr-review-batch looprail!
- Wait for the PRs to finis
- Review them in the [reviews](./reviews) folder

![Example Run](image.png)

## Folders:

- [.agents/looprails](.agents/looprails) Location of the looprail files
- [reviews](./reviews) example reviews (output of the looprail)
- [runs](./runs) commited looprail run history (typically this should be in a temporary folder but I left it in the repo so that the breath of data can be shared)


## Looprails Link

- Github: https://github.com/SkyG-Org/loopRail/
- Website: https://looprails.io
