Everything on this branch since {{ state.base }} is about to be pushed, where others can read it. Read all of it first. Change no file.

```sh
git log -p --cc {{ state.base }}..HEAD
git diff {{ state.base }}...HEAD
```

Read every commit and not only the end result: a secret that a later commit removed is still published.

Your verdict is `clean` when you have read it all and it holds none of these:

- a password, a token, a key or other credentials, real or likely real
- debug prints, scratch files or commented-out trials
- generated or build output that the repository does not keep
- commits or files that have nothing to do with the rest of the change

Otherwise your verdict is `stop`, and `problems` lists each one with its commit and file. Never repeat a secret itself. When you could not read everything, that is a `stop` too.
