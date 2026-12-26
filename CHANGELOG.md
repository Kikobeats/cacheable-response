# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### 2.11.2 (2026-12-26)


### Bug Fixes

* require Node 22.12 in engines ([#160](https://github.com/Kikobeats/cacheable-response/issues/160)) ([d01f349](https://github.com/Kikobeats/cacheable-response/commit/d01f3496ea953837f2b8f6c1f3bc3bda1b812377))

### 2.11.1 (2026-12-26)

## 2.11.0 (2026-12-03)


### Features

* add `pendingGroup` to split the pending get by request ([#156](https://github.com/Kikobeats/cacheable-response/issues/156)) ([03d66c6](https://github.com/Kikobeats/cacheable-response/commit/03d66c6f4f0cfcbf9649ca24bd79a74e345b97c5))

### 2.10.27 (2026-11-24)

### 2.10.26 (2026-10-29)


### Bug Fixes

* **types:** type `cache` as a Keyv instance or Keyv options ([#153](https://github.com/Kikobeats/cacheable-response/issues/153)) ([0aef307](https://github.com/Kikobeats/cacheable-response/commit/0aef307e7b3c42dd11c0475f16ad6628a43ed6f3))

### 2.10.25 (2026-10-29)


### Bug Fixes

* **types:** describe the CommonJS export with export = ([#152](https://github.com/Kikobeats/cacheable-response/issues/152)) ([fd87d7f](https://github.com/Kikobeats/cacheable-response/commit/fd87d7f7906200ea309d656c09a8ac7af8af5939))

### 2.10.24 (2026-10-28)


### Bug Fixes

* declare the real minimum Node.js version ([#151](https://github.com/Kikobeats/cacheable-response/issues/151)) ([9e44192](https://github.com/Kikobeats/cacheable-response/commit/9e441927706ed6f085d17e94d6330936296ff6c1))

### 2.10.23 (2026-10-28)

### 2.10.22 (2026-10-19)


### Bug Fixes

* honor per-entry ttl on compressed cache entries ([#149](https://github.com/Kikobeats/cacheable-response/issues/149)) ([df54794](https://github.com/Kikobeats/cacheable-response/commit/df54794ac89a7a9f0dcf2668375593759eb2d971))

### 2.10.21 (2026-09-10)


### Bug Fixes

* persist default createdAt so HIT max-age can shrink ([#148](https://github.com/Kikobeats/cacheable-response/issues/148)) ([a70f4a3](https://github.com/Kikobeats/cacheable-response/commit/a70f4a3e0e1be1ac0135f70cb50aec7c89bfc5e3))

### 2.10.20 (2026-09-10)

### 2.10.19 (2026-08-31)


### Bug Fixes

* detect force bypass when req.query is a raw query string ([#146](https://github.com/Kikobeats/cacheable-response/issues/146)) ([bc4bc1d](https://github.com/Kikobeats/cacheable-response/commit/bc4bc1d44fb7335a0ae14c2c2408f9f305cb200f))

### 2.10.18 (2026-08-16)


### Bug Fixes

* do not cache GET //host under the homepage key ([#144](https://github.com/Kikobeats/cacheable-response/issues/144)) ([b4d7dbe](https://github.com/Kikobeats/cacheable-response/commit/b4d7dbe455591d0896aed1a6214c8417f370883f))

### 2.10.17 (2026-08-07)

### 2.10.16 (2026-08-06)


### Bug Fixes

* make cache bypass actually refresh and stay uncached ([#142](https://github.com/Kikobeats/cacheable-response/issues/142)) ([0387d02](https://github.com/Kikobeats/cacheable-response/commit/0387d0243583ed646fc91bce0aef2a59706ac5fa))

### 2.10.15 (2026-08-03)

### 2.10.14 (2026-06-30)


### Bug Fixes

* skip 304 short-circuit when get bypasses cache ([#140](https://github.com/Kikobeats/cacheable-response/issues/140)) ([beb7a8e](https://github.com/Kikobeats/cacheable-response/commit/beb7a8ee621afb25e1bcdc1c3332b7067df9396c)), closes [#138](https://github.com/Kikobeats/cacheable-response/issues/138)

### 2.10.13 (2026-06-19)

### 2.10.12 (2026-06-16)


### Bug Fixes

* handle null return from get without crashing ([#138](https://github.com/Kikobeats/cacheable-response/issues/138)) ([467a630](https://github.com/Kikobeats/cacheable-response/commit/467a630d55f72231039471055dbe794114192ac2))

### 2.10.11 (2026-06-14)

### 2.10.10 (2026-06-09)


### Bug Fixes

* force bypass returns fresh data during stale window ([#132](https://github.com/Kikobeats/cacheable-response/issues/132)) ([e0cef04](https://github.com/Kikobeats/cacheable-response/commit/e0cef04fe5d383f9a2b4a946646f044e15f41ef7))

### 2.10.9 (2026-06-09)

### 2.10.8 (2026-05-06)

### 2.10.7 (2026-04-14)

### 2.10.6 (2026-03-18)

### 2.10.5 (2026-03-13)


### Bug Fixes

* set private Cache-Control for forced responses ([#124](https://github.com/Kikobeats/cacheable-response/issues/124)) ([486e636](https://github.com/Kikobeats/cacheable-response/commit/486e636b0d62d476e864230e9bb97945680f10f1))

### 2.10.4 (2025-08-13)

### 2.10.3 (2025-05-10)

### 2.10.2 (2024-05-09)

### 2.10.1 (2024-03-31)

## 2.10.0 (2024-03-25)


### Features

* automatically decorate etag ([#116](https://github.com/Kikobeats/cacheable-response/issues/116)) ([d37f262](https://github.com/Kikobeats/cacheable-response/commit/d37f262e9766899620f1c925fb0a4ebb89ca30a5))

## 2.9.0 (2024-03-24)


### Features

* store etag ([#115](https://github.com/Kikobeats/cacheable-response/issues/115)) ([f1aaef9](https://github.com/Kikobeats/cacheable-response/commit/f1aaef948d6ae671d7e9221148c8f746b0b67be6))

### 2.8.13 (2024-03-23)

### 2.8.12 (2024-02-09)

### 2.8.11 (2024-02-08)

### 2.8.10 (2023-10-24)

### 2.8.9 (2023-10-03)

### 2.8.8 (2023-10-03)

### 2.8.7 (2023-09-05)

### 2.8.6 (2023-04-24)

### 2.8.5 (2023-04-24)

### 2.8.4 (2023-03-28)

### 2.8.3 (2023-03-28)

### 2.8.2 (2023-02-04)

### 2.8.1 (2022-07-06)

## [2.8.0](https://github.com/Kikobeats/cacheable-response/compare/v2.7.10...v2.8.0) (2022-07-05)


### Features

* use a external logger ([df20890](https://github.com/Kikobeats/cacheable-response/commit/df20890ee443eee53066c7c61c2e0340411d79e0))


### Bug Fixes

* linter ([57f361e](https://github.com/Kikobeats/cacheable-response/commit/57f361e8db1a685ae645b82b8ce3209cf47dd561))

### 2.7.10 (2022-03-02)

### 2.7.9 (2022-02-25)

### 2.7.8 (2021-12-11)

### 2.7.7 (2021-10-06)

### 2.7.6 (2021-09-17)

### 2.7.5 (2021-09-13)

### 2.7.4 (2021-09-09)


### Bug Fixes

* missing staleTtl in type definition ([#85](https://github.com/Kikobeats/cacheable-response/issues/85)) ([51479ff](https://github.com/Kikobeats/cacheable-response/commit/51479ffb37d2502b5fd7e05b767480e9a59c8443))

### 2.7.3 (2021-09-01)

### 2.7.2 (2021-08-25)


### Bug Fixes

* etag calculation ([9735c69](https://github.com/Kikobeats/cacheable-response/commit/9735c697070c5d82376d9a8a5ee02d67f27970eb))

### 2.7.1 (2021-08-25)

## 2.7.0 (2021-08-22)


### Features

* add EXPIRED cache state ([8a9eba7](https://github.com/Kikobeats/cacheable-response/commit/8a9eba73e6dacb5690f5cb83812656f6a4ff436b))

### 2.6.2 (2021-08-22)

### 2.6.1 (2021-08-19)


### Bug Fixes

* ensure bypass refresh the value ([422b3c4](https://github.com/Kikobeats/cacheable-response/commit/422b3c4352bce2b114481fb4e580877079307dd0))

## 2.6.0 (2021-08-19)


### Features

* rename getKey into key ([5ae0a1f](https://github.com/Kikobeats/cacheable-response/commit/5ae0a1f2952001f97a0903c5537d1946e8a0a056))

### 2.5.3 (2021-08-18)


### Bug Fixes

* prevent to cache after res is written ([fca3334](https://github.com/Kikobeats/cacheable-response/commit/fca3334b6423a214951ce054b3e4404b074fb6ec))

### 2.5.2 (2021-08-17)

### 2.5.1 (2021-08-17)

## 2.5.0 (2021-08-16)


### Features

* be possible to set staleTtl from data ([026a27b](https://github.com/Kikobeats/cacheable-response/commit/026a27b5b9ef6985ccac462b0ad92d87a2798f39))

### 2.4.3 (2021-08-12)

### 2.4.2 (2021-08-12)


### Bug Fixes

* add src as part of the npm bundle ([b0ce95b](https://github.com/Kikobeats/cacheable-response/commit/b0ce95bf0627910a02cb36864bc51a3e142f4749))

### 2.4.1 (2021-08-12)


### Bug Fixes

* finepack script ([3755164](https://github.com/Kikobeats/cacheable-response/commit/37551646da526dc04b4b221ec183e176c3a43c31))

## [2.4.0](https://github.com/Kikobeats/cacheable-response/compare/v2.3.0...v2.4.0) (2021-08-12)


### Features

* add stale support ([#80](https://github.com/Kikobeats/cacheable-response/issues/80)) ([facd72d](https://github.com/Kikobeats/cacheable-response/commit/facd72d66ea2555dedd4feb8f44e8bd7adc6cc2e))

## 2.3.0 (2021-08-03)


### Features

* customize bypass query parameter ([#79](https://github.com/Kikobeats/cacheable-response/issues/79)) ([929b8cc](https://github.com/Kikobeats/cacheable-response/commit/929b8ccc351f53f78c6bb085131728f1bd8ab56c)), closes [#72](https://github.com/Kikobeats/cacheable-response/issues/72)

## 2.2.0 (2021-08-03)


### Features

* add BYPASS cache state ([#78](https://github.com/Kikobeats/cacheable-response/issues/78)) ([e6bf8d6](https://github.com/Kikobeats/cacheable-response/commit/e6bf8d6d3fc0e57e6a492fdd12fe2e5e29ac28c6))

### [2.1.12](https://github.com/Kikobeats/cacheable-response/compare/v2.1.11...v2.1.12) (2021-04-08)

### [2.1.11](https://github.com/Kikobeats/cacheable-response/compare/v2.1.10...v2.1.11) (2021-04-05)

### [2.1.10](https://github.com/Kikobeats/cacheable-response/compare/v2.1.9...v2.1.10) (2021-04-01)

### [2.1.9](https://github.com/Kikobeats/cacheable-response/compare/v2.1.8...v2.1.9) (2020-12-13)

### [2.1.8](https://github.com/Kikobeats/cacheable-response/compare/v2.1.7...v2.1.8) (2020-11-10)

### [2.1.7](https://github.com/Kikobeats/cacheable-response/compare/v2.1.6...v2.1.7) (2020-09-29)

### [2.1.6](https://github.com/Kikobeats/cacheable-response/compare/v2.1.5...v2.1.6) (2020-08-31)

### [2.1.5](https://github.com/Kikobeats/cacheable-response/compare/v2.1.4...v2.1.5) (2020-08-31)


### Bug Fixes

* avoid caching redirect under force ([4d9830b](https://github.com/Kikobeats/cacheable-response/commit/4d9830b84d2a422c097c4bd436b27f9c261e9c76))

### [2.1.4](https://github.com/Kikobeats/cacheable-response/compare/v2.1.3...v2.1.4) (2020-08-25)

### [2.1.3](https://github.com/Kikobeats/cacheable-response/compare/v2.1.2...v2.1.3) (2020-08-19)

### [2.1.2](https://github.com/Kikobeats/cacheable-response/compare/v2.1.1...v2.1.2) (2020-08-18)


### Bug Fixes

* don't add revalidate headers if value is 0 ([ab38c5e](https://github.com/Kikobeats/cacheable-response/commit/ab38c5e2e02c8accc9ff5d18dbf61ff8de6e54e5))

### [2.1.1](https://github.com/Kikobeats/cacheable-response/compare/v2.1.0...v2.1.1) (2020-08-18)

## [2.1.0](https://github.com/Kikobeats/cacheable-response/compare/v2.0.10...v2.1.0) (2020-06-18)


### Features

* add stale-if-error directive ([0a7ee28](https://github.com/Kikobeats/cacheable-response/commit/0a7ee282736a0ca038023fc6a087a79d9f3dda55))


### Bug Fixes

* linter ([6642027](https://github.com/Kikobeats/cacheable-response/commit/6642027bbbfe755231d470ee5b6eaa59ac90f151))

### [2.0.10](https://github.com/Kikobeats/cacheable-response/compare/v2.0.9...v2.0.10) (2020-06-16)


### Bug Fixes

* linter ([9831f22](https://github.com/Kikobeats/cacheable-response/commit/9831f2289f2c2c7fefe33434654c8612b9ddbece))
* ttl ([469db51](https://github.com/Kikobeats/cacheable-response/commit/469db51a3e638a46fe7d1c324b46bd7140cb24c2))

### [2.0.9](https://github.com/Kikobeats/cacheable-response/compare/v2.0.8...v2.0.9) (2020-05-06)


### Bug Fixes

* type definations ([#51](https://github.com/Kikobeats/cacheable-response/issues/51)) ([89d1341](https://github.com/Kikobeats/cacheable-response/commit/89d13418283caeb944bbe4d50de214b7c3de0748))

### [2.0.8](https://github.com/Kikobeats/cacheable-response/compare/v2.0.7...v2.0.8) (2020-04-28)

### [2.0.7](https://github.com/Kikobeats/cacheable-response/compare/v2.0.6...v2.0.7) (2020-03-16)

### [2.0.6](https://github.com/Kikobeats/cacheable-response/compare/v2.0.5...v2.0.6) (2020-02-21)

### [2.0.5](https://github.com/Kikobeats/cacheable-response/compare/v2.0.4...v2.0.5) (2020-02-19)

### [2.0.4](https://github.com/Kikobeats/cacheable-response/compare/v2.0.3...v2.0.4) (2020-02-19)


### Bug Fixes

* save into cache under 304 response ([#43](https://github.com/Kikobeats/cacheable-response/issues/43)) ([c033b79](https://github.com/Kikobeats/cacheable-response/commit/c033b79058f131ddfe0946a0cf2f9a67c23c9470))

### [2.0.3](https://github.com/Kikobeats/cacheable-response/compare/v2.0.2...v2.0.3) (2020-02-18)

### [2.0.2](https://github.com/Kikobeats/cacheable-response/compare/v2.0.1...v2.0.2) (2020-02-16)

### [2.0.1](https://github.com/Kikobeats/cacheable-response/compare/v2.0.0...v2.0.1) (2020-02-13)

## [2.0.0](https://github.com/Kikobeats/cacheable-response/compare/v1.10.2...v2.0.0) (2020-02-03)


### ⚠ BREAKING CHANGES

* requires Node.js >= 10

### build

* update dependencies ([731d08d](https://github.com/Kikobeats/cacheable-response/commit/731d08d636cf53f27222f7a3f841462057226a01))

### [1.10.2](https://github.com/Kikobeats/cacheable-response/compare/v1.10.1...v1.10.2) (2020-01-22)


### Bug Fixes

* exclude force from key ([2fdb19f](https://github.com/Kikobeats/cacheable-response/commit/2fdb19f93345636960e79ad0f87b61f898ca4287)), closes [#37](https://github.com/Kikobeats/cacheable-response/issues/37)

### [1.10.1](https://github.com/Kikobeats/cacheable-response/compare/v1.10.0...v1.10.1) (2020-01-18)

## [1.10.0](https://github.com/Kikobeats/cacheable-response/compare/v1.9.2...v1.10.0) (2019-12-07)


### Features

* add all options to getKey params ([a692392](https://github.com/Kikobeats/cacheable-response/commit/a69239276d06d5fd1bcea204989bc1bfa26e09b9))


### Bug Fixes

* linter ([9ef6331](https://github.com/Kikobeats/cacheable-response/commit/9ef633161bfcb72db76e345577543fbb21816545))

### [1.9.2](https://github.com/Kikobeats/cacheable-response/compare/v1.9.1...v1.9.2) (2019-11-25)

### [1.9.1](https://github.com/Kikobeats/cacheable-response/compare/v1.9.0...v1.9.1) (2019-11-19)

## [1.9.0](https://github.com/Kikobeats/cacheable-response/compare/v1.7.5...v1.9.0) (2019-11-04)


### Features

* return 304 when If-None-Match matches ETag ([ca08d9b](https://github.com/Kikobeats/cacheable-response/commit/ca08d9b877600fbf2e4c2bb73a041676cd7002c2)), closes [#31](https://github.com/Kikobeats/cacheable-response/issues/31)
* return 304 when If-None-Match matches ETag ([#32](https://github.com/Kikobeats/cacheable-response/issues/32)) ([ef672a1](https://github.com/Kikobeats/cacheable-response/commit/ef672a17a77c927dcb5c344d5a578bfbfa9167a5))

## [1.8.0](https://github.com/Kikobeats/cacheable-response/compare/v1.7.5...v1.8.0) (2019-10-30)


### Features

* return 304 when If-None-Match matches ETag ([ca08d9b](https://github.com/Kikobeats/cacheable-response/commit/ca08d9b877600fbf2e4c2bb73a041676cd7002c2)), closes [#31](https://github.com/Kikobeats/cacheable-response/issues/31)
* return 304 when If-None-Match matches ETag ([#32](https://github.com/Kikobeats/cacheable-response/issues/32)) ([ef672a1](https://github.com/Kikobeats/cacheable-response/commit/ef672a17a77c927dcb5c344d5a578bfbfa9167a5))

### [1.7.5](https://github.com/Kikobeats/cacheable-response/compare/v1.7.4...v1.7.5) (2019-10-30)

### [1.7.4](https://github.com/Kikobeats/cacheable-response/compare/v1.7.3...v1.7.4) (2019-10-15)

### [1.7.3](https://github.com/Kikobeats/cacheable-response/compare/v1.7.2...v1.7.3) (2019-09-21)

### [1.7.2](https://github.com/Kikobeats/cacheable-response/compare/v1.7.1...v1.7.2) (2019-09-11)

### [1.7.1](https://github.com/Kikobeats/cacheable-response/compare/v1.7.0...v1.7.1) (2019-09-11)

## [1.7.0](https://github.com/Kikobeats/cacheable-response/compare/v1.6.12...v1.7.0) (2019-09-11)


### Build System

* update dependencies ([5c502e6](https://github.com/Kikobeats/cacheable-response/commit/5c502e6))


### Features

* add response to getKey attributes ([da25929](https://github.com/Kikobeats/cacheable-response/commit/da25929))



### [1.6.12](https://github.com/Kikobeats/cacheable-response/compare/v1.6.11...v1.6.12) (2019-06-26)


### Build System

* handle unexpected situations ([5dda36e](https://github.com/Kikobeats/cacheable-response/commit/5dda36e))



### [1.6.11](https://github.com/Kikobeats/cacheable-response/compare/v1.6.10...v1.6.11) (2019-06-19)


### Build System

* update meta ([52576f3](https://github.com/Kikobeats/cacheable-response/commit/52576f3))



### [1.6.10](https://github.com/Kikobeats/cacheable-response/compare/v1.6.9...v1.6.10) (2019-06-18)


### Build System

* explicit return ([69507e9](https://github.com/Kikobeats/cacheable-response/commit/69507e9))



### [1.6.9](https://github.com/Kikobeats/cacheable-response/compare/v1.6.8...v1.6.9) (2019-06-18)


### Build System

* exclude embed query parameter ([2f58d0d](https://github.com/Kikobeats/cacheable-response/commit/2f58d0d))



### [1.6.8](https://github.com/Kikobeats/cacheable-response/compare/v1.6.7...v1.6.8) (2019-06-18)


### Build System

* explicit return ([6c1c6a6](https://github.com/Kikobeats/cacheable-response/commit/6c1c6a6))
* remove explicit return ([dd8d826](https://github.com/Kikobeats/cacheable-response/commit/dd8d826))



### [1.6.7](https://github.com/Kikobeats/cacheable-response/compare/v1.6.6...v1.6.7) (2019-06-12)


### Build System

* exclude proxy from query parameters ([3067172](https://github.com/Kikobeats/cacheable-response/commit/3067172))



### [1.6.6](https://github.com/Kikobeats/cacheable-response/compare/v1.6.5...v1.6.6) (2019-06-04)


### Build System

* better debug ([da881d4](https://github.com/Kikobeats/cacheable-response/commit/da881d4))



### [1.6.5](https://github.com/Kikobeats/cacheable-response/compare/v1.6.4...v1.6.5) (2019-05-28)


### Build System

* better debug log ([497e953](https://github.com/Kikobeats/cacheable-response/commit/497e953))



### [1.6.4](https://github.com/Kikobeats/cacheable-response/compare/v1.6.3...v1.6.4) (2019-05-20)


### Build System

* change git-authors-cli position ([d1e9879](https://github.com/Kikobeats/cacheable-response/commit/d1e9879))



### [1.6.3](https://github.com/Kikobeats/cacheable-response/compare/v1.6.2...v1.6.3) (2019-05-17)


### Build System

* add debug ([5b7e429](https://github.com/Kikobeats/cacheable-response/commit/5b7e429))



### [1.6.2](https://github.com/Kikobeats/cacheable-response/compare/v1.6.1...v1.6.2) (2019-05-16)



### [1.6.1](https://github.com/Kikobeats/cacheable-response/compare/v1.6.0...v1.6.1) (2019-05-06)


### Bug Fixes

* condition ([c9f8761](https://github.com/Kikobeats/cacheable-response/commit/c9f8761))



# [1.6.0](https://github.com/Kikobeats/cacheable-response/compare/v1.5.2...v1.6.0) (2019-05-05)


### Bug Fixes

* **package:** update pretty-ms to version 5.0.0 ([63c6dab](https://github.com/Kikobeats/cacheable-response/commit/63c6dab))


### Features

* expose .getKey method ([3603e4d](https://github.com/Kikobeats/cacheable-response/commit/3603e4d)), closes [#11](https://github.com/Kikobeats/cacheable-response/issues/11) [#22](https://github.com/Kikobeats/cacheable-response/issues/22)



<a name="1.5.2"></a>
## [1.5.2](https://github.com/Kikobeats/cacheable-response/compare/v1.5.1...v1.5.2) (2019-04-11)


### Bug Fixes

* remove origin form redis key ([b15375b](https://github.com/Kikobeats/cacheable-response/commit/b15375b))



<a name="1.5.1"></a>
## [1.5.1](https://github.com/Kikobeats/cacheable-response/compare/v1.5.0...v1.5.1) (2019-04-11)



<a name="1.5.0"></a>
# [1.5.0](https://github.com/Kikobeats/cacheable-response/compare/v1.4.2...v1.5.0) (2019-04-11)


### Features

* expose serialize ([a8b2e74](https://github.com/Kikobeats/cacheable-response/commit/a8b2e74))



<a name="1.4.2"></a>
## [1.4.2](https://github.com/Kikobeats/cacheable-response/compare/v1.4.1...v1.4.2) (2019-04-06)



<a name="1.4.1"></a>
## [1.4.1](https://github.com/Kikobeats/cacheable-response/compare/v1.4.0...v1.4.1) (2019-04-06)



<a name="1.4.0"></a>
# [1.4.0](https://github.com/Kikobeats/cacheable-response/compare/v1.3.2...v1.4.0) (2019-04-06)


### Bug Fixes

* dont change stable code ([16aad9d](https://github.com/Kikobeats/cacheable-response/commit/16aad9d))


### Features

* reduce library footprint ([a9b35a7](https://github.com/Kikobeats/cacheable-response/commit/a9b35a7))



<a name="1.3.2"></a>
## [1.3.2](https://github.com/Kikobeats/cacheable-response/compare/v1.3.1...v1.3.2) (2019-04-03)


### Bug Fixes

* **package:** update normalize-url to version 4.3.0 ([0fa3f47](https://github.com/Kikobeats/cacheable-response/commit/0fa3f47))



<a name="1.3.1"></a>
## [1.3.1](https://github.com/Kikobeats/cacheable-response/compare/v1.3.0...v1.3.1) (2019-03-29)



<a name="1.3.0"></a>
# [1.3.0](https://github.com/Kikobeats/cacheable-response/compare/v1.2.1...v1.3.0) (2019-03-28)


### Features

* add compress support ([3ce5fd7](https://github.com/Kikobeats/cacheable-response/commit/3ce5fd7))



<a name="1.2.1"></a>
## [1.2.1](https://github.com/Kikobeats/cacheable-response/compare/v1.2.0...v1.2.1) (2019-03-28)


### Bug Fixes

* ensure cached result is accesible ([a051945](https://github.com/Kikobeats/cacheable-response/commit/a051945))



<a name="1.2.0"></a>
# [1.2.0](https://github.com/Kikobeats/cacheable-response/compare/v1.1.6...v1.2.0) (2019-03-12)


### Features

* add must-revalidate directive ([0ca286f](https://github.com/Kikobeats/cacheable-response/commit/0ca286f))



<a name="1.1.6"></a>
## [1.1.6](https://github.com/Kikobeats/cacheable-response/compare/v1.1.5...v1.1.6) (2019-03-04)


### Bug Fixes

* set additional things into cache ([883610e](https://github.com/Kikobeats/cacheable-response/commit/883610e))



<a name="1.1.5"></a>
## [1.1.5](https://github.com/Kikobeats/cacheable-response/compare/v1.1.4...v1.1.5) (2019-03-01)



<a name="1.1.4"></a>
## [1.1.4](https://github.com/Kikobeats/cacheable-response/compare/v1.1.3...v1.1.4) (2019-02-27)



<a name="1.1.3"></a>
## [1.1.3](https://github.com/Kikobeats/cacheable-response/compare/v1.1.2...v1.1.3) (2019-02-25)


### Bug Fixes

* deterministics tests ([edd2f37](https://github.com/Kikobeats/cacheable-response/commit/edd2f37))
* invalidation ([40965fc](https://github.com/Kikobeats/cacheable-response/commit/40965fc))



<a name="1.1.2"></a>
## [1.1.2](https://github.com/Kikobeats/cacheable-response/compare/v1.1.1...v1.1.2) (2019-02-23)



<a name="1.1.1"></a>
## [1.1.1](https://github.com/Kikobeats/cacheable-response/compare/v1.1.0...v1.1.1) (2019-02-23)


### Bug Fixes

* ensure typo is boolean ([b0d396e](https://github.com/Kikobeats/cacheable-response/commit/b0d396e))



<a name="1.1.0"></a>
# [1.1.0](https://github.com/Kikobeats/cacheable-response/compare/v1.0.0...v1.1.0) (2019-02-22)


### Features

* add custom ttl and revalidate ([b8b4cff](https://github.com/Kikobeats/cacheable-response/commit/b8b4cff))
* add etag support ([e917ab2](https://github.com/Kikobeats/cacheable-response/commit/e917ab2))



<a name="1.0.0"></a>
# 1.0.0 (2019-02-21)
