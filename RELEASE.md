# Release Process

1. Cut a release commit bumping `package.json` and updating `CHANGELOG.md`.
2. Merge release PRs fast-forward into `main` so `pr.head.sha == merge_commit_sha == tag commit`.
3. Wait for `cd/npm-publish` to report `success` on the tagged commit before publishing release notes.
