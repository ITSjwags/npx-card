# npx itsjwags

My business card, in your terminal.

```sh
npx itsjwags
```

## Development

Building requires Node 18+. The published card runs on any modern Node.

```sh
yarn install
yarn dev    # build the card and print it
yarn lint
```

Edit the card's contents in `build.js`. `yarn build` regenerates `bin/output` (gitignored), and it also runs automatically before publishing.
