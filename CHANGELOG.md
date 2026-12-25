# Changelog

## [3.17.5](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.17.4...crypto-browserify-v3.17.5) (2026-12-25)


### Dependencies & maintenance

* ship only runtime files ([#54](https://github.com/unabandoned/crypto-browserify/issues/54)) ([802d116](https://github.com/unabandoned/crypto-browserify/commit/802d1169a79dcbce128e89e95dbdc966d3c22857))

## [3.17.4](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.17.3...crypto-browserify-v3.17.4) (2026-12-24)


### Performance Improvements

* sieve both halves of a safe prime in one pass ([#51](https://github.com/unabandoned/crypto-browserify/issues/51)) ([b8e2ba1](https://github.com/unabandoned/crypto-browserify/commit/b8e2ba180da6dd8280f473b67c3218e918a4eb44))

## [3.17.3](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.17.2...crypto-browserify-v3.17.3) (2026-10-09)


### Dependencies & maintenance

* drop inherits and safe-buffer, take elliptic by its aliased name ([#35](https://github.com/unabandoned/crypto-browserify/issues/35)) ([19cf9dc](https://github.com/unabandoned/crypto-browserify/commit/19cf9dce7905aa2bb8fce788145489f510935498))

## [3.17.2](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.17.1...crypto-browserify-v3.17.2) (2026-10-04)


### Bug Fixes

* vendor cipher-base, which this package used without declaring ([#33](https://github.com/unabandoned/crypto-browserify/issues/33)) ([a69c203](https://github.com/unabandoned/crypto-browserify/commit/a69c203b3546e598942b2084477fc128216e4397))

## [3.17.1](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.17.0...crypto-browserify-v3.17.1) (2026-09-23)


### Bug Fixes

* stop dev-only commits from cutting releases ([#26](https://github.com/unabandoned/crypto-browserify/issues/26)) ([47695c3](https://github.com/unabandoned/crypto-browserify/commit/47695c3df54cf2fdcc5320a86e1b72e7fa026261))

## [3.17.0](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.16.0...crypto-browserify-v3.17.0) (2026-09-23)


### Features

* point the DES ciphers at @unabandoned/des.js ([#23](https://github.com/unabandoned/crypto-browserify/issues/23)) ([04b1dd0](https://github.com/unabandoned/crypto-browserify/commit/04b1dd0719a11eaddcc1fdc0a96e9fe170f0b1d1))


### Dependencies & maintenance

* **deps:** update commitlint monorepo to v21.2.3 ([#24](https://github.com/unabandoned/crypto-browserify/issues/24)) ([f76649d](https://github.com/unabandoned/crypto-browserify/commit/f76649d5df889fff1b8bf7003dbbb80586845dd8))

## [3.16.0](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.15.0...crypto-browserify-v3.16.0) (2026-09-22)


### Features

* vendor the remaining abandoned shims ([#21](https://github.com/unabandoned/crypto-browserify/issues/21)) ([4588e9d](https://github.com/unabandoned/crypto-browserify/commit/4588e9d582cd363bfc9ef6daca39bbe778c84593))

## [3.15.0](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.14.0...crypto-browserify-v3.15.0) (2026-09-21)


### Features

* serve createHash and createHmac from @unabandoned/hash.js ([#18](https://github.com/unabandoned/crypto-browserify/issues/18)) ([e31daca](https://github.com/unabandoned/crypto-browserify/commit/e31daca2e0ad503e62374643d4270387383c0674))
* vendor randombytes and randomfill over Web Crypto ([#20](https://github.com/unabandoned/crypto-browserify/issues/20)) ([c015d9a](https://github.com/unabandoned/crypto-browserify/commit/c015d9aea5a0c49c382bac0a188f8fb872be493b))

## [3.14.0](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.13.2...crypto-browserify-v3.14.0) (2026-09-21)


### Features

* take browserify-sign and pbkdf2 from the org's forks ([#17](https://github.com/unabandoned/crypto-browserify/issues/17)) ([bd0d812](https://github.com/unabandoned/crypto-browserify/commit/bd0d8127351bfb54db50862cd90e17be8f3699f3))


### Dependencies & maintenance

* **deps:** update unabandoned/.github digest to 0c6624e ([#15](https://github.com/unabandoned/crypto-browserify/issues/15)) ([5b20379](https://github.com/unabandoned/crypto-browserify/commit/5b203793875f45a5784cf184d9b2ff1f76b95be5))
* **deps:** update unabandoned/.github digest to 5389d69 ([#14](https://github.com/unabandoned/crypto-browserify/issues/14)) ([a2653ce](https://github.com/unabandoned/crypto-browserify/commit/a2653cec2f11b8607a787146cab1d5c936c76759))

## [3.13.2](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.13.1...crypto-browserify-v3.13.2) (2026-08-28)


### Dependencies & maintenance

* **deps:** update unabandoned/.github digest to b7d15f4 ([#12](https://github.com/unabandoned/crypto-browserify/issues/12)) ([e7f2b9b](https://github.com/unabandoned/crypto-browserify/commit/e7f2b9bf28dac0582a5f76f8b68b9378f667d681))

## [3.13.1](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.13.0...crypto-browserify-v3.13.1) (2026-08-23)


### Dependencies & maintenance

* **deps:** update commitlint monorepo to v21.2.2 ([#9](https://github.com/unabandoned/crypto-browserify/issues/9)) ([4f49dbd](https://github.com/unabandoned/crypto-browserify/commit/4f49dbdbffe872dbdc431f62b795d770486c2d37))
* **deps:** update dependency semver to v7 ([#7](https://github.com/unabandoned/crypto-browserify/issues/7)) ([969f381](https://github.com/unabandoned/crypto-browserify/commit/969f3814467605901813382aaea7d97896a83f5d))
* **deps:** update unabandoned/.github digest to 8209b37 ([#11](https://github.com/unabandoned/crypto-browserify/issues/11)) ([12da5ad](https://github.com/unabandoned/crypto-browserify/commit/12da5ad35f271edc444b80281bc531ad3b03a3ab))
* **deps:** update unabandoned/.github digest to a6949e5 ([#10](https://github.com/unabandoned/crypto-browserify/issues/10)) ([ff4740a](https://github.com/unabandoned/crypto-browserify/commit/ff4740ab241b64a6cc8a89dd1e780569971eae4c))

## [3.13.0](https://github.com/unabandoned/crypto-browserify/compare/crypto-browserify-v3.12.1...crypto-browserify-v3.13.0) (2026-08-15)


### Features

* onboard @unabandoned/crypto-browserify ([#2](https://github.com/unabandoned/crypto-browserify/issues/2)) ([c90c8d5](https://github.com/unabandoned/crypto-browserify/commit/c90c8d51d8be90f95ab639e0c7fee4070543233b))


### Bug Fixes

* **deps:** update dependency hash-base to ~3.1.0 ([#4](https://github.com/unabandoned/crypto-browserify/issues/4)) ([b733164](https://github.com/unabandoned/crypto-browserify/commit/b73316445ba3dee477ea05489d5d9a726c2cf365))


### Dependencies & maintenance

* **deps:** pin dependencies ([#3](https://github.com/unabandoned/crypto-browserify/issues/3)) ([793465f](https://github.com/unabandoned/crypto-browserify/commit/793465f75eb364cec3a7a40f6698e9652e044f7c))
