# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [7.22.13](https://github.com/crimx/ext-saladict/compare/v7.22.12...v7.22.13) (2026-12-06)


### Bug Fixes

* **import-export:** add JSON import/export functionality ([0abe676](https://github.com/crimx/ext-saladict/commit/0abe676ac839a612f1bd88ed2f23a951217786bd))

### [7.22.12](https://github.com/crimx/ext-saladict/compare/v7.22.11...v7.22.12) (2026-11-06)


### Features

* **maimemo:** add notebook syncing ([#2369](https://github.com/crimx/ext-saladict/issues/2369)) ([c9847f9](https://github.com/crimx/ext-saladict/commit/c9847f91c5bbdc4c6516816fc7baaed02423e529))


### Bug Fixes

* **etymonline:** refactor search URL encoding and add network compatibility ([755ead2](https://github.com/crimx/ext-saladict/commit/755ead212a2a7d8d0176862732f517e9f3948642))
* **permission-manager:** add permission checks for background access ([88a96fe](https://github.com/crimx/ext-saladict/commit/88a96fe3699c996e9372c21474cedc5bd350bf79))

### [7.22.11](https://github.com/crimx/ext-saladict/compare/v7.22.10...v7.22.11) (2026-10-20)


### Bug Fixes

* add migration for broken Anki note type ([473d6ec](https://github.com/crimx/ext-saladict/commit/473d6ec3de0c68a75e1dc6b7d6dbcc6acec7ad24))

### [7.22.10](https://github.com/crimx/ext-saladict/compare/v7.22.9...v7.22.10) (2026-10-19)


### Bug Fixes

* **ankiconnect:** create and validate cloze note types ([#2365](https://github.com/crimx/ext-saladict/issues/2365)) ([4bd90b2](https://github.com/crimx/ext-saladict/commit/4bd90b268dfe9b39ed1cc67d1c26cd41babbcdc7)), closes [#2362](https://github.com/crimx/ext-saladict/issues/2362) [#2363](https://github.com/crimx/ext-saladict/issues/2363)

### [7.22.9](https://github.com/crimx/ext-saladict/compare/v7.22.8...v7.22.9) (2026-09-25)


### Features

* **search:** add Escape key functionality to close suggestions ([74261a1](https://github.com/crimx/ext-saladict/commit/74261a1b325a3e08806f643a843ec7b352ad0366)), closes [#2358](https://github.com/crimx/ext-saladict/issues/2358)
* **webDAV:** support mirror sync for remote notebook deletions ([#2357](https://github.com/crimx/ext-saladict/issues/2357)) ([8c11e8c](https://github.com/crimx/ext-saladict/commit/8c11e8c3fe996369e63161eb900dd27fbfa46995))


### Bug Fixes

* **network:** deduplicate cookie names for Collins requests ([5424763](https://github.com/crimx/ext-saladict/commit/542476349e181c403cb5b8cf6cc152f0ad364f1d))
* **profiles:** remove 'tencent' from nihongo dictionary list ([bc7b587](https://github.com/crimx/ext-saladict/commit/bc7b58737c911a9308131b8c692e4712c136050c))
* **profiles:** update default selected dictionaries ([b93dc3c](https://github.com/crimx/ext-saladict/commit/b93dc3c854aed9898f743109c710f19ababc5369))

### [7.22.8](https://github.com/crimx/ext-saladict/compare/v7.22.7...v7.22.8) (2026-07-26)


### Features

* implement auto-hide for unpinned panels ([9c0d9d7](https://github.com/crimx/ext-saladict/commit/9c0d9d7968dc9532682b87afcdb86a20d217d0a7)), closes [#2339](https://github.com/crimx/ext-saladict/issues/2339) [#2145](https://github.com/crimx/ext-saladict/issues/2145)


### Bug Fixes

* implement textarea blur auto-save ([2cabfe0](https://github.com/crimx/ext-saladict/commit/2cabfe0066ad3d2dc75654b70489cf3700bb74c7))
* locate frame under shadow dom ([41d2d6f](https://github.com/crimx/ext-saladict/commit/41d2d6f2c82f17cb89c6f58587005d0e2db408ec)), closes [#2349](https://github.com/crimx/ext-saladict/issues/2349)
* **cambridge:** convert img to base64 ([c9a8a9e](https://github.com/crimx/ext-saladict/commit/c9a8a9ece030edd409d25a529a47151ff59b540e)), closes [#2347](https://github.com/crimx/ext-saladict/issues/2347)
* close empty popup panel ([d053a38](https://github.com/crimx/ext-saladict/commit/d053a38a6395d8f5fe4cc39608d9ff9b5de442a2)), closes [#2345](https://github.com/crimx/ext-saladict/issues/2345)

### [7.22.7](https://github.com/crimx/ext-saladict/compare/v7.22.6...v7.22.7) (2026-07-12)


### Features

* **bingtrans:** add Bing Translate dictionary ([#2341](https://github.com/crimx/ext-saladict/issues/2341)) ([2d130d2](https://github.com/crimx/ext-saladict/commit/2d130d25c9070fb2a645cab415256f25917c9b7b))
* **i18n:** add Korean translation acknowledgement ([fee5300](https://github.com/crimx/ext-saladict/commit/fee530044a091703f08874ef772c592683b1a0d2))


### Bug Fixes

* **bingtrans:** enhance auth token handling and add error management for translations ([6c27e44](https://github.com/crimx/ext-saladict/commit/6c27e449d3e13580866f3d944a1236fd229adb44))
* **dicts:** cambridge url ([e9543ff](https://github.com/crimx/ext-saladict/commit/e9543ff1b1bb19ea2ec0d4866478d853f9e7b3b1))
* **dicts:** enhance request ([7b977ca](https://github.com/crimx/ext-saladict/commit/7b977ca59d917e33414f3a5b7bbe981f0f3f1a9d))

### [7.22.6](https://github.com/crimx/ext-saladict/compare/v7.22.5...v7.22.6) (2026-06-29)


### Bug Fixes

* append cookies instead ([51549f7](https://github.com/crimx/ext-saladict/commit/51549f73cb50b63b77e7f925599a2270e788f873))
* **dicts:** correct cobuild select label ([cca333b](https://github.com/crimx/ext-saladict/commit/cca333bf424bf6c6a6cd70eb4bfd1a1d057a475e))

### [7.22.5](https://github.com/crimx/ext-saladict/compare/v7.22.4...v7.22.5) (2026-06-27)


### Features

* add DeepL and DeepLX translators ([#2338](https://github.com/crimx/ext-saladict/issues/2338)) ([a8a2235](https://github.com/crimx/ext-saladict/commit/a8a22352b1b0e0a070c9b8b09f910c1c4ae79587))


### Bug Fixes

* keep duplicated cookies ([04d71b0](https://github.com/crimx/ext-saladict/commit/04d71b02cfd92f445022fa416819efd9d4ede402))
* **dicts:** deeplx lang mapping ([a0e1e25](https://github.com/crimx/ext-saladict/commit/a0e1e25757bc360798d2d07834742c153432c960))

### [7.22.4](https://github.com/crimx/ext-saladict/compare/v7.22.3...v7.22.4) (2026-06-07)


### Features

* **dicts:** add alibaba, niutrans, volc ([#2337](https://github.com/crimx/ext-saladict/issues/2337)) ([764521b](https://github.com/crimx/ext-saladict/commit/764521bae30cf76cbac42aeaaf2e6d8017963508))


### Bug Fixes

* **dicts:** update volcengine src page ([1dbee34](https://github.com/crimx/ext-saladict/commit/1dbee349ca97edc7e88c619a593b8abad4ffd08e))
* add normalization for dictionary authentication values ([3c05c43](https://github.com/crimx/ext-saladict/commit/3c05c43c5d0e5b9129d8cfcad4661a29e4a92717))
* lint ([f279f7c](https://github.com/crimx/ext-saladict/commit/f279f7cfa64b38ec7cccb2b6c8cdd4f32b6a0b82))

### [7.22.3](https://github.com/crimx/ext-saladict/compare/v7.22.2...v7.22.3) (2026-05-18)


### Bug Fixes

* broken sogou ([d735dab](https://github.com/crimx/ext-saladict/commit/d735dabc41ea175e7e27ce5ea51e524714ef68ce))
* implement network compatibility for Collins dictionary and enhance error handling ([96e6980](https://github.com/crimx/ext-saladict/commit/96e69802c7d2197a455c037b6e3648f41d8a6364))
* update word of the day fetching logic to use RSS feeds ([6c06238](https://github.com/crimx/ext-saladict/commit/6c062389117de00bf33223e52781d44f57d57121))
* update zdic ([4ec70b4](https://github.com/crimx/ext-saladict/commit/4ec70b46437a8b4aead6286a75de6c61d889897d)), closes [#2329](https://github.com/crimx/ext-saladict/issues/2329)

### [7.22.2](https://github.com/crimx/ext-saladict/compare/v7.22.1...v7.22.2) (2026-05-17)


### Bug Fixes

* qsPanel not responding ([6b246c7](https://github.com/crimx/ext-saladict/commit/6b246c74790b1774168cb28a176ef0e4894a6e14)), closes [#2327](https://github.com/crimx/ext-saladict/issues/2327)
* remove remote code ([32b458c](https://github.com/crimx/ext-saladict/commit/32b458cbf5b59256221ab6acfac41101b55389b9))
* update audio loading for 'nothing to play' scenario ([72af4d5](https://github.com/crimx/ext-saladict/commit/72af4d57bbe979392bd55bd4022924f024ebc309))
* update google analytics 4 ([fd031ef](https://github.com/crimx/ext-saladict/commit/fd031ef91c68f896618f1eee16d86ba8f5514267))

### [7.22.1](https://github.com/crimx/ext-saladict/compare/v7.22.0...v7.22.1) (2026-05-05)


### Bug Fixes

* dict tests ([33583b6](https://github.com/crimx/ext-saladict/commit/33583b684affd67c4ece8d4e28d70b7882ece61e))
* zdic no result ([70487d2](https://github.com/crimx/ext-saladict/commit/70487d293e423e8d025575ae2a9708c4bea0ae81)), closes [#2321](https://github.com/crimx/ext-saladict/issues/2321)

## [7.22.0](https://github.com/crimx/ext-saladict/compare/v7.21.0...v7.22.0) (2026-05-01)


### Features

* add utility functions for DOM manipulation ([6340484](https://github.com/crimx/ext-saladict/commit/63404840427eef6181af07717c22c7803f28d6b3))
* update theme mode ([8af665f](https://github.com/crimx/ext-saladict/commit/8af665f4f1cbc3be6b34620b4deb654a84e906ed))
* update zip script ([94d8d2c](https://github.com/crimx/ext-saladict/commit/94d8d2c3c0f4500ec9756aeac57607b13c69b2ce))


### Bug Fixes

* pdf sniffing ([62653e5](https://github.com/crimx/ext-saladict/commit/62653e58eb1590e7dc5e702a258b84e5c28a2f85))
* update Firefox strict_min_version ([45cc47d](https://github.com/crimx/ext-saladict/commit/45cc47dfcc6f10b5e62e06b118de4956d974a085))

## [7.21.0](https://github.com/crimx/ext-saladict/compare/v7.20.0...v7.21.0) (2026-04-25)


### Features

* add GitHub Actions workflows for build and PR testing ([c9d1fb4](https://github.com/crimx/ext-saladict/commit/c9d1fb402cceb874dc5620d4eb747ebe452f114a))
* add manual verification ([1eb60be](https://github.com/crimx/ext-saladict/commit/1eb60bed96f11d8e33bc5f14a7f4e2788dca1433))
* **locales:** added nepali translation ([#2153](https://github.com/crimx/ext-saladict/issues/2153)) ([3374ec3](https://github.com/crimx/ext-saladict/commit/3374ec3c1978abb6d0f783566943f7dc0b977a8a))


### Bug Fixes

* audio error on standalone panel ([f453335](https://github.com/crimx/ext-saladict/commit/f45333508e76b705afea7a912d656e762de48ba4))
* bing audio ([c224c8d](https://github.com/crimx/ext-saladict/commit/c224c8d4c10c009de638041e42787c48d4570ada))
* cobuild styles ([23728dd](https://github.com/crimx/ext-saladict/commit/23728dd6c11a4169ed3ab72107d1c4a402a7cc11))
* correct regex of locating default pdf ([#1775](https://github.com/crimx/ext-saladict/issues/1775)) ([7dc226c](https://github.com/crimx/ext-saladict/commit/7dc226cefafc4f2f49542b89293e0a70dd932ac6))
* dictionary mock ([e03423c](https://github.com/crimx/ext-saladict/commit/e03423c6b6e043c4b8b59d29e2da0b63f5f355ff))
* downgrade `node-fetch` to version 2.6.7 for compatibility ([94a303e](https://github.com/crimx/ext-saladict/commit/94a303ece482975b566ffa6af6dc34882fbef341))
* eudic ([1c11345](https://github.com/crimx/ext-saladict/commit/1c11345f86db2e3bec9b175ed7193083d78aff22))
* fixture downloading ([4fe0dab](https://github.com/crimx/ext-saladict/commit/4fe0dab0c61264a0c72645c96f87b181c54a0d50))
* googledict ([a1fe08b](https://github.com/crimx/ext-saladict/commit/a1fe08beb3cd5def955592993a10aceeabc1fb35))
* hjdict ([b0b686f](https://github.com/crimx/ext-saladict/commit/b0b686fd42ee4ffafe731e7d4793f5aed0ad871e))
* implement dark mode context and update stories to use it ([bd880ec](https://github.com/crimx/ext-saladict/commit/bd880ec4c76230fc5953a5db4cd8f4ada2a1dfe2))
* implement network compatibility ([8f71f3a](https://github.com/crimx/ext-saladict/commit/8f71f3a33dfe0d94f1c533124331fb8eac842437))
* improve readability ([cd9813f](https://github.com/crimx/ext-saladict/commit/cd9813f74d73f10f9cf063924bcd7877f924c610))
* lint ([114a8fe](https://github.com/crimx/ext-saladict/commit/114a8fed234ae07a8b7c7ad6a020a1357abc9d0c))
* modify the z-index of WordEditorPanel ([#1784](https://github.com/crimx/ext-saladict/issues/1784)) ([438d137](https://github.com/crimx/ext-saladict/commit/438d137a4392850411ffbc30c6cc66b2cc3ad66e))
* mojidict ([b871f07](https://github.com/crimx/ext-saladict/commit/b871f076fd27d01633cd65b115f389a2b70c656b))
* mv3 request blocking ([2d30c18](https://github.com/crimx/ext-saladict/commit/2d30c182d1646954b7d7f675085c07ec09319737))
* outdated `caniuse-lite` ([#2166](https://github.com/crimx/ext-saladict/issues/2166)) ([1aaad9d](https://github.com/crimx/ext-saladict/commit/1aaad9dabdb7465b5b24d7166bfa97be4bd9c7c9))
* pdf viewer color mode ([3a70ff0](https://github.com/crimx/ext-saladict/commit/3a70ff09a2d7a8687c23b990306bce340eb45f29))
* pdf.js download ([#2077](https://github.com/crimx/ext-saladict/issues/2077)) ([1fe30b8](https://github.com/crimx/ext-saladict/commit/1fe30b8f8aef512a905eef35bdffe35112f3e9be))
* remove broken dictionaries ([5c010ad](https://github.com/crimx/ext-saladict/commit/5c010ad118bedad5df59dd6d7284331e144c55b7))
* remove fixtures proxy ([fd0c587](https://github.com/crimx/ext-saladict/commit/fd0c5875634b5a8db78a07e2b0906ffafd25abfc))
* remove static setting innerHTML ([47a6332](https://github.com/crimx/ext-saladict/commit/47a633234964fd2feaca9e63a5b78dd6a7d8636c))
* remove unstable googledict ([3355a39](https://github.com/crimx/ext-saladict/commit/3355a39aa500d974333e507861779370505eaf80))
* remove unused GOOGLE_TOKEN ([1b9404c](https://github.com/crimx/ext-saladict/commit/1b9404c14bc0754fbca016a26d48b19166b65b6b))
* tests ([28edb7e](https://github.com/crimx/ext-saladict/commit/28edb7e3aeff779f9d9e38a2a685f931da01c265))
* translators ([bc16fba](https://github.com/crimx/ext-saladict/commit/bc16fba17421ae848151bb539f122b65a17be794))
* type checking ([5452b7d](https://github.com/crimx/ext-saladict/commit/5452b7d075b106db1a2b37fc16a644153a27d28e))
* typo in `"description"` in `package.json` ([#2164](https://github.com/crimx/ext-saladict/issues/2164)) ([7cfccc5](https://github.com/crimx/ext-saladict/commit/7cfccc59a5887e8a122f2773fdb608df841afce8))
* update dicts ([5a99b85](https://github.com/crimx/ext-saladict/commit/5a99b856bf856bad870f5e92afcffd83ce00ae53))
* update ESLint rules and improve GitHub Actions workflow names ([234ce60](https://github.com/crimx/ext-saladict/commit/234ce6089db47846e571a51ad1460dd69d1e689a))
* update merriam webster styles ([e3634b1](https://github.com/crimx/ext-saladict/commit/e3634b1235fdfd6da09f5bc43517be1eef8d0062))
* urban ([5cc52c4](https://github.com/crimx/ext-saladict/commit/5cc52c4fa80d4d781fde46f4bd9e8746864e935d))
* weblioejje audio ([1713451](https://github.com/crimx/ext-saladict/commit/1713451625629e6658668e14eaead810fc06b503))
* wikipedia ([1cfbd68](https://github.com/crimx/ext-saladict/commit/1cfbd68b9e4180a0b875acd47560acf16a70f575))
* **dict:** merriamwebster dict ([#1601](https://github.com/crimx/ext-saladict/issues/1601)) ([41f789c](https://github.com/crimx/ext-saladict/commit/41f789cad6ca43850a8460c3c05b034c8f1b6b9d))
* **dict:** naver dict ui ([#1545](https://github.com/crimx/ext-saladict/issues/1545)) ([3c3316c](https://github.com/crimx/ext-saladict/commit/3c3316cdc6a80edf1168f2b65abc26c36174cb85))
* **dicts:** oaldict ui ([#1547](https://github.com/crimx/ext-saladict/issues/1547)) ([062bd0f](https://github.com/crimx/ext-saladict/commit/062bd0f1851fcc519dd12cd6a527d3bf63d15f9e))
* **dicts:** wiki ui set section headers [role=button] ([#1548](https://github.com/crimx/ext-saladict/issues/1548)) ([1f95e75](https://github.com/crimx/ext-saladict/commit/1f95e7584133406dd66bf61c80ff947d979f0bb9))
* **locales:** remove missing es locale ([5bde0d3](https://github.com/crimx/ext-saladict/commit/5bde0d3c152cb243cc2f1e786d68e57c6ae1d0ab))
* **merriamwebster:** update Wester dictionary ([#2118](https://github.com/crimx/ext-saladict/issues/2118)) ([0db7979](https://github.com/crimx/ext-saladict/commit/0db7979df04e752dfe9b4c6b57cca27a4d745f25))
* **notebook:** remove extra {{ ([5fd68c6](https://github.com/crimx/ext-saladict/commit/5fd68c69885a90d85cabc3acaed383c89bbf1636)), closes [#1763](https://github.com/crimx/ext-saladict/issues/1763)
* **notebook:** support anki favicon data uri ([663c160](https://github.com/crimx/ext-saladict/commit/663c16025929dd607f88305f80557c5f10975f60)), closes [#1763](https://github.com/crimx/ext-saladict/issues/1763)
* **options:** typo ([c7a57f7](https://github.com/crimx/ext-saladict/commit/c7a57f78e21da9e14cfdb4f253a5a44c6fd1d9a7))
* **pdf:** fix the regex of disabling validateFileURL function ([#1961](https://github.com/crimx/ext-saladict/issues/1961)) ([cff2a5b](https://github.com/crimx/ext-saladict/commit/cff2a5b5ada67ec86e9e6122085bf5e65486a750))
* 移除谷歌翻译cn ([#1860](https://github.com/crimx/ext-saladict/issues/1860)) ([72a97b0](https://github.com/crimx/ext-saladict/commit/72a97b0506b84b61bc6d3ae1183859f4bcf5a976))

## [7.20.0](https://github.com/crimx/ext-saladict/compare/v7.19.1...v7.20.0) (2021-10-17)


### Features

* **pdf:** inject vimium-c ([#1462](https://github.com/crimx/ext-saladict/issues/1462)) ([#1463](https://github.com/crimx/ext-saladict/issues/1463)) ([029c07a](https://github.com/crimx/ext-saladict/commit/029c07a0801177bf9d8137163fc43f70fe1e7a30))
* **sync-services:** add eudic ([#1467](https://github.com/crimx/ext-saladict/issues/1467)) ([452bf53](https://github.com/crimx/ext-saladict/commit/452bf537a4aee7d1e3d79b7960cd5183cdff88af))
* **wordpage:** add context cloze ([b910769](https://github.com/crimx/ext-saladict/commit/b91076941940dc82961830f43dcb9ee081596aa4))
* add Oxford Learner's Dict ([#1458](https://github.com/crimx/ext-saladict/issues/1458)) ([aaffe00](https://github.com/crimx/ext-saladict/commit/aaffe00d760adb44676042142a5ce2af34ce5001)), closes [#1253](https://github.com/crimx/ext-saladict/issues/1253)


### Bug Fixes

* **dictpanel:** remove waveform box if option is off ([e979c1c](https://github.com/crimx/ext-saladict/commit/e979c1c62fb022f23e4e3edc600e5d0abee830c1))
* **dicts:** fix srcset protocol ([21a0032](https://github.com/crimx/ext-saladict/commit/21a0032a3acb6b25cc5444409218b689176a9cb1)), closes [#1366](https://github.com/crimx/ext-saladict/issues/1366)
* **hot-words:** remove daily hot words of urban dict ([#1428](https://github.com/crimx/ext-saladict/issues/1428)) ([5dc29cd](https://github.com/crimx/ext-saladict/commit/5dc29cd61fc181929804dcf4d1cd4337289a062b))
* **notebook:** make export panel textarea background transparent ([09bddc0](https://github.com/crimx/ext-saladict/commit/09bddc0579f7844b4688aca4e6e60e409407d292))
* **panel:** pin panel by default ([e4ee931](https://github.com/crimx/ext-saladict/commit/e4ee931efe04f13946a1883425ced8fca7f52931)), closes [#1505](https://github.com/crimx/ext-saladict/issues/1505)
* **selecion:** check range count before getting range ([dfc46a0](https://github.com/crimx/ext-saladict/commit/dfc46a0378b3c71bbc9f0febf5d2b0058fdb3826)), closes [#1144](https://github.com/crimx/ext-saladict/issues/1144)

### [7.19.1](https://github.com/crimx/ext-saladict/compare/v7.19.0...v7.19.1) (2021-07-25)


### Bug Fixes

* **no-typefield:** add support for content editable ([#1334](https://github.com/crimx/ext-saladict/issues/1334)) ([7984991](https://github.com/crimx/ext-saladict/commit/7984991e0e7adfb0b5fa16d604ffa3da6be65a40))
* **pdf:** update pdf dir ([a8df19f](https://github.com/crimx/ext-saladict/commit/a8df19f12bcc5000eedaf40f6c0d3e0438386371))

## [7.19.0](https://github.com/crimx/ext-saladict/compare/v7.18.2...v7.19.0) (2021-05-23)


### Features

* **dict-panel:** add a option to pin panel by default ([#1296](https://github.com/crimx/ext-saladict/issues/1296)) ([bbaeb76](https://github.com/crimx/ext-saladict/commit/bbaeb76c77d62e18e3d6a0af52d7bad983dbcd69))


### Bug Fixes

* **fixtures:** cnki url ([0fd0125](https://github.com/crimx/ext-saladict/commit/0fd012596c4e82e5acf7fa91469bdb78209fbbbc))

### [7.18.2](https://github.com/crimx/ext-saladict/compare/v7.18.1...v7.18.2) (2021-05-23)


### Bug Fixes

* **dict-panel:** move root el to document element ([aaeae1c](https://github.com/crimx/ext-saladict/commit/aaeae1cc6f4ea9ad43e2042b8b670f8480aaefb1)), closes [#1293](https://github.com/crimx/ext-saladict/issues/1293) [#1190](https://github.com/crimx/ext-saladict/issues/1190) [#474](https://github.com/crimx/ext-saladict/issues/474) [#421](https://github.com/crimx/ext-saladict/issues/421) [#398](https://github.com/crimx/ext-saladict/issues/398) [#278](https://github.com/crimx/ext-saladict/issues/278)
* **dict-panel:** prevent input method conflict on first input ([e4dda57](https://github.com/crimx/ext-saladict/commit/e4dda573263f77ad9bfbf10c577971b9a9631fb8)), closes [#1149](https://github.com/crimx/ext-saladict/issues/1149)
* **dicts:** fix zdic icon ([9aea435](https://github.com/crimx/ext-saladict/commit/9aea435fc8f8141d448d2f8309fef3d9872ea75a)), closes [#1244](https://github.com/crimx/ext-saladict/issues/1244)

### [7.18.1](https://github.com/crimx/ext-saladict/compare/v7.18.0...v7.18.1) (2021-01-18)


### Bug Fixes

* **fixtures:** read url of undefined ([52e209d](https://github.com/crimx/ext-saladict/commit/52e209d2ca55715bdc5f574ae9f10420ce87306b))

## [7.18.0](https://github.com/crimx/ext-saladict/compare/v7.17.0...v7.18.0) (2020-11-02)


### Features

* **panel:** add shortcut for switch search history ([0a61c49](https://github.com/crimx/ext-saladict/commit/0a61c4982a0232daaecf9c9c5573858a2a2cd1a1)), closes [#1063](https://github.com/crimx/ext-saladict/issues/1063)
* add options for browser action panel width and height ([fab67dd](https://github.com/crimx/ext-saladict/commit/fab67dd5d82a1fc13d15886d92b5e03f518c434f)), closes [#983](https://github.com/crimx/ext-saladict/issues/983)


### Bug Fixes

* **background:** query error on http url ([1922c09](https://github.com/crimx/ext-saladict/commit/1922c0914f46c306ce905d87b298b5ccd7e15e5a))
* **dicts:** sogou access token is required Closes [#1011](https://github.com/crimx/ext-saladict/issues/1011) ([a449119](https://github.com/crimx/ext-saladict/commit/a449119ae1643b2cb19b23e68aa1a998382c6cb9))
* **options:** hide unsupported features on Firefox ([516e030](https://github.com/crimx/ext-saladict/commit/516e03048525f426ac9145db96866fe4673ee25c)), closes [#1062](https://github.com/crimx/ext-saladict/issues/1062)

## [7.17.0](https://github.com/crimx/ext-saladict/compare/v7.15.1...v7.17.0) (2020-09-08)


### Features

* add lingocloud browser shortcut ([badd839](https://github.com/crimx/ext-saladict/commit/badd839a0c40602a79337b646a0b6baa6f66f834))
* add Lingocloud trs ([fe75c7a](https://github.com/crimx/ext-saladict/commit/fe75c7a6c9431aeeaa63138b4fd1c1eff153124f))


### Bug Fixes

* **dicts:** add google tts ([bbbe0a1](https://github.com/crimx/ext-saladict/commit/bbbe0a10a6def4608ff850e849005997abb37ad6))
* **options:** fix dict title overflows on small screens ([54d4fe3](https://github.com/crimx/ext-saladict/commit/54d4fe30ddd0a62f0c41bc7423bf0eb3c3a9309e))
* **options:** replace react-sortable-hoc with react-beautiful-dnd ([7e3d0c7](https://github.com/crimx/ext-saladict/commit/7e3d0c744f1d1bc18c8778460f811f2a55d029a3)), closes [#966](https://github.com/crimx/ext-saladict/issues/966)
* **panel:** remove text loading delay on standalone panel ([42827bb](https://github.com/crimx/ext-saladict/commit/42827bb30499c7b5788be9cb10f6c9f4cf191508)), closes [#974](https://github.com/crimx/ext-saladict/issues/974)
* **panel:** simplify summoned panel initialization ([ae322be](https://github.com/crimx/ext-saladict/commit/ae322beb688414264ce6a2a4b958e69392ab4c2c))
* **popup:** close popup panel after menus being triggered ([931afc2](https://github.com/crimx/ext-saladict/commit/931afc279ce6f9ff1e4ad211eccf2fd86f95f330))

### [7.16.1](https://github.com/crimx/ext-saladict/compare/v7.15.1...v7.16.1) (2020-09-05)


### Features

* add lingocloud browser shortcut ([badd839](https://github.com/crimx/ext-saladict/commit/badd839a0c40602a79337b646a0b6baa6f66f834))
* add Lingocloud trs ([fe75c7a](https://github.com/crimx/ext-saladict/commit/fe75c7a6c9431aeeaa63138b4fd1c1eff153124f))


### Bug Fixes

* **dicts:** add google tts ([bbbe0a1](https://github.com/crimx/ext-saladict/commit/bbbe0a10a6def4608ff850e849005997abb37ad6))
* **options:** fix dict title overflows on small screens ([54d4fe3](https://github.com/crimx/ext-saladict/commit/54d4fe30ddd0a62f0c41bc7423bf0eb3c3a9309e))
* **options:** replace react-sortable-hoc with react-beautiful-dnd ([7e3d0c7](https://github.com/crimx/ext-saladict/commit/7e3d0c744f1d1bc18c8778460f811f2a55d029a3)), closes [#966](https://github.com/crimx/ext-saladict/issues/966)
* **panel:** remove text loading delay on standalone panel ([42827bb](https://github.com/crimx/ext-saladict/commit/42827bb30499c7b5788be9cb10f6c9f4cf191508)), closes [#974](https://github.com/crimx/ext-saladict/issues/974)
* **popup:** close popup panel after menus being triggered ([931afc2](https://github.com/crimx/ext-saladict/commit/931afc279ce6f9ff1e4ad211eccf2fd86f95f330))

## [7.16.0](https://github.com/crimx/ext-saladict/compare/v7.15.1...v7.16.0) (2020-09-04)


### Features

* add lingocloud browser shortcut ([badd839](https://github.com/crimx/ext-saladict/commit/badd839a0c40602a79337b646a0b6baa6f66f834))
* add Lingocloud trs ([fe75c7a](https://github.com/crimx/ext-saladict/commit/fe75c7a6c9431aeeaa63138b4fd1c1eff153124f))


### Bug Fixes

* **dicts:** add google tts ([bbbe0a1](https://github.com/crimx/ext-saladict/commit/bbbe0a10a6def4608ff850e849005997abb37ad6))
* **options:** fix dict title overflows on small screens ([54d4fe3](https://github.com/crimx/ext-saladict/commit/54d4fe30ddd0a62f0c41bc7423bf0eb3c3a9309e))
* **options:** replace react-sortable-hoc with react-beautiful-dnd ([7e3d0c7](https://github.com/crimx/ext-saladict/commit/7e3d0c744f1d1bc18c8778460f811f2a55d029a3)), closes [#966](https://github.com/crimx/ext-saladict/issues/966)
* **panel:** remove text loading delay on standalone panel ([42827bb](https://github.com/crimx/ext-saladict/commit/42827bb30499c7b5788be9cb10f6c9f4cf191508)), closes [#974](https://github.com/crimx/ext-saladict/issues/974)
* **popup:** close popup panel after menus being triggered ([931afc2](https://github.com/crimx/ext-saladict/commit/931afc279ce6f9ff1e4ad211eccf2fd86f95f330))

### [7.15.1](https://github.com/crimx/ext-saladict/compare/v7.15.0...v7.15.1) (2020-08-07)

## [7.15.0](https://github.com/crimx/ext-saladict/compare/v7.14.5...v7.15.0) (2020-08-07)


### Features

* **sync-services:** add sync server to ankiconnect ([b6a7487](https://github.com/crimx/ext-saladict/commit/b6a74873b71282805892e8172961dec1a77e13bb))


### Bug Fixes

* **background:** remove background permission on Opera ([151b0a1](https://github.com/crimx/ext-saladict/commit/151b0a16320ff7ab875ad970525b358459f733a3)), closes [#916](https://github.com/crimx/ext-saladict/issues/916)
* **dicts:** cambridge amp-img replacement ([1aed3f4](https://github.com/crimx/ext-saladict/commit/1aed3f41f24e0b91e5bf9b20ab11a3f38967d8a7)), closes [#939](https://github.com/crimx/ext-saladict/issues/939)
* **dicts:** cambridge idiom-only entry ([0135b3e](https://github.com/crimx/ext-saladict/commit/0135b3e84ec85af382e2e94470b5c1705e1e830e)), closes [#940](https://github.com/crimx/ext-saladict/issues/940)
* **dicts:** replace cambridge amp-audio ([aac184c](https://github.com/crimx/ext-saladict/commit/aac184cd9d9ddb035f8331457baf8b0a160a3224)), closes [#943](https://github.com/crimx/ext-saladict/issues/943)
* **dicts:** same url for src page ([a0696e1](https://github.com/crimx/ext-saladict/commit/a0696e1709dd700d20d182c0f277025090a14608)), closes [#935](https://github.com/crimx/ext-saladict/issues/935)
* **locales:** typo ([8dcb8e1](https://github.com/crimx/ext-saladict/commit/8dcb8e11cf5f9e40dd424fa332525329d3385ca4))
* **panel:** reset opacity on root container ([40abbbc](https://github.com/crimx/ext-saladict/commit/40abbbc884f6ac3fba44e9423e9d4887048e91e0)), closes [#904](https://github.com/crimx/ext-saladict/issues/904)
* **panel:** search box on in-page panel loses focus ([c1d5984](https://github.com/crimx/ext-saladict/commit/c1d598473d02dc247c218d48e183bfa58251def2)), closes [#927](https://github.com/crimx/ext-saladict/issues/927)
* **panel:** select background color ([2a9c144](https://github.com/crimx/ext-saladict/commit/2a9c14484d56a2815bb9fb09d98f361e41616f52))
* **panel:** support Super Dark Mode ([6e6164e](https://github.com/crimx/ext-saladict/commit/6e6164eeb9ec1f5eeff80bad3f3b9715a3627447)), closes [#947](https://github.com/crimx/ext-saladict/issues/947)
* **sync-services:** shanbay batch upload interrupting ([5881389](https://github.com/crimx/ext-saladict/commit/5881389b05823258383ba7448eb836e6cb59bc30)), closes [#932](https://github.com/crimx/ext-saladict/issues/932)
* **word-editor:** correct container dimension ([0b51e6b](https://github.com/crimx/ext-saladict/commit/0b51e6bb0026d363f728cde758e299219580c791))


### Build System

* **deps-dev:** bump standard-version from 6.0.1 to 8.0.1 ([#903](https://github.com/crimx/ext-saladict/issues/903)) ([d1ac2b5](https://github.com/crimx/ext-saladict/commit/d1ac2b57d576f4eaaa94f3a8a6595b44a28b76f1))

### [7.14.5](https://github.com/crimx/ext-saladict/compare/v7.14.4...v7.14.5) (2020-07-12)


### Bug Fixes

* **panel:** set missing initial config ([791cb57](https://github.com/crimx/ext-saladict/commit/791cb57cbd40264b255da03576693af3a15daf24))

### [7.14.4](https://github.com/crimx/ext-saladict/compare/v7.14.3...v7.14.4) (2020-07-12)


### Bug Fixes

* **dicts:** correct machine translator rtl source text collapse fading ([42003e5](https://github.com/crimx/ext-saladict/commit/42003e51c0c3778c3ecbc0d6771142baae720ab9))


### Build System

* always strip momentjs locales ([7dbb309](https://github.com/crimx/ext-saladict/commit/7dbb309bbe3caafc70348999ca5e4526fd649618))

### [7.14.3](https://github.com/crimx/ext-saladict/compare/v7.14.2...v7.14.3) (2020-07-12)


### Bug Fixes

* **panel:** fix machine source text fade color ([b36deb6](https://github.com/crimx/ext-saladict/commit/b36deb68df02254da2577cad4b9eb65722e5155a))

### [7.14.2](https://github.com/crimx/ext-saladict/compare/v7.14.1...v7.14.2) (2020-07-12)


### Bug Fixes

* **panel:** move saladict-theme down under darkMode ([52d8fb2](https://github.com/crimx/ext-saladict/commit/52d8fb20dd9d53a83b0c1f807102220977aa9e0d))

### [7.14.1](https://github.com/crimx/ext-saladict/compare/v7.14.0...v7.14.1) (2020-07-12)


### Bug Fixes

* **options:** update antd typings ([2879c4f](https://github.com/crimx/ext-saladict/commit/2879c4fe9e1ef6a5397ac807ce94a2d188d61d30))
* fixed incorrect options merging ([8e062dc](https://github.com/crimx/ext-saladict/commit/8e062dc7dc87642da282bcceeabbaf86d58770f4))
* switch default slInitial back to collapse ([524223c](https://github.com/crimx/ext-saladict/commit/524223c4a2cfafd5a0a8d0a2eb6fa494926e5099))


### Build System

* add sass globals to storybook ([f44ce5a](https://github.com/crimx/ext-saladict/commit/f44ce5a6bd54b2f3346d63934151db6aa76789d0))

## [7.14.0](https://github.com/crimx/ext-saladict/compare/v7.13.4...v7.14.0) (2020-07-10)


### Features

* **background:** add background permission ([9d41e09](https://github.com/crimx/ext-saladict/commit/9d41e0980e17dffbcce2804a66b850f9e33c147e)), closes [#892](https://github.com/crimx/ext-saladict/issues/892)
* **menus:** add saladict standlone panel ([0d4a732](https://github.com/crimx/ext-saladict/commit/0d4a73278a523405b1ab1d28ade9d514826ecd4a)), closes [#864](https://github.com/crimx/ext-saladict/issues/864)
* **panel:** add dict item catalog ([f07ea25](https://github.com/crimx/ext-saladict/commit/f07ea25751fcb746363e09b3804da03520b35249))


### Bug Fixes

* **components:** fix select padding in firefox ([dd366d3](https://github.com/crimx/ext-saladict/commit/dd366d396e8ca63298aeb70a575dfaad858f75b7))
* **components:** typo ([0229cc2](https://github.com/crimx/ext-saladict/commit/0229cc28124567cbe6a79c71d474c935da094756))
* **dicts:** update tts for tencent and caiyun ([afdac41](https://github.com/crimx/ext-saladict/commit/afdac41d4099aef1efa6021c60b741e3ad6fda22))
* **options:** update sortable list on store changes ([075aef7](https://github.com/crimx/ext-saladict/commit/075aef764d8327f78288e0d6d183ae51f9f82f48))
* **panel:** correct panel history ([1b2781f](https://github.com/crimx/ext-saladict/commit/1b2781f48e875f07536be14a733e93a901db5958)), closes [#881](https://github.com/crimx/ext-saladict/issues/881)
* **panel:** fix catalog scrolling ([ded090d](https://github.com/crimx/ext-saladict/commit/ded090d81b7d2bd66b0c12806a1c3fa457257328))


### Tests

* **panel:** update dict item stories ([507c638](https://github.com/crimx/ext-saladict/commit/507c638ba34a9b903cbee06b36056ede15c66a2d))
* update stories ([49b2ad2](https://github.com/crimx/ext-saladict/commit/49b2ad2eb68e0b39117b224ad1c05264b8ed678f))
* **dicts:** log runtime messages ([5c23327](https://github.com/crimx/ext-saladict/commit/5c23327db3f6b44f25487b3cc0866ab38741adc9))

### [7.13.4](https://github.com/crimx/ext-saladict/compare/v7.13.3...v7.13.4) (2020-06-23)


### Bug Fixes

* **options:** entry incorrect initial form state ([f009670](https://github.com/crimx/ext-saladict/commit/f0096707ba14425e3c4a60a9548ddad3adf8f3e0)), closes [#865](https://github.com/crimx/ext-saladict/issues/865)

### [7.13.3](https://github.com/crimx/ext-saladict/compare/v7.13.2...v7.13.3) (2020-06-20)


### Bug Fixes

* **dicts:** add macmillan american ([0c63217](https://github.com/crimx/ext-saladict/commit/0c632178733dd32cbd0a5aaab2aad31207a237b1)), closes [#837](https://github.com/crimx/ext-saladict/issues/837)
* **dicts:** update cnki params ([952702c](https://github.com/crimx/ext-saladict/commit/952702c57946c7058291a062163511594b7c5d57)), closes [#852](https://github.com/crimx/ext-saladict/issues/852)


### Build System

* upgrade deps ([549983a](https://github.com/crimx/ext-saladict/commit/549983ac77d58de9471c8cf01a29ff95b4616e8f))

### [7.13.2](https://github.com/crimx/ext-saladict/compare/v7.13.1...v7.13.2) (2020-06-04)


### Bug Fixes

* **sync-services:** fix anki returning random order of field names ([227089c](https://github.com/crimx/ext-saladict/commit/227089c8f713b32bafd512a74c5423ea0a7b5673))

### [7.13.1](https://github.com/crimx/ext-saladict/compare/v7.13.0...v7.13.1) (2020-06-02)


### Bug Fixes

* **ankiconnect:** compatible with anki localization ([f1ce54c](https://github.com/crimx/ext-saladict/commit/f1ce54c732c4a3ed04b8b881c1df3d4810c65f62))
* remove unused ([f0d203c](https://github.com/crimx/ext-saladict/commit/f0d203c84f107762d7b753593851d4ffb417c310))

## [7.13.0](https://github.com/crimx/ext-saladict/compare/v7.12.1...v7.13.0) (2020-06-01)


### Features

* **panel:** add option for panel size and position memo ([bce3bfb](https://github.com/crimx/ext-saladict/commit/bce3bfbaeee386529232d261025844b187ca43e8)), closes [#812](https://github.com/crimx/ext-saladict/issues/812)
* **sync-services:** add ankiconnect ([cd12702](https://github.com/crimx/ext-saladict/commit/cd127027a66909903f91c1f17ed7173428a0ecfd))


### Bug Fixes

* **dicts:** remove horizontal scroll ([7ebf09d](https://github.com/crimx/ext-saladict/commit/7ebf09d224e06df08750cdbde6f6cd31034875c3)), closes [#818](https://github.com/crimx/ext-saladict/issues/818)
* **dicts:** remove lexico associated translation ([81d2cc7](https://github.com/crimx/ext-saladict/commit/81d2cc7a811a249b4ef7350fe9f31e95d1a7ce78)), closes [#818](https://github.com/crimx/ext-saladict/issues/818)
* **i18n:** make loader singleton ([6539fc7](https://github.com/crimx/ext-saladict/commit/6539fc78debda645c4d3524ac42c146ee20e4d00))
* **options:** add key to react component ([09a7d32](https://github.com/crimx/ext-saladict/commit/09a7d3277943aafae090e172e5046bca72181ee0))
* **panel:** open standalone panel anyway ([88259b0](https://github.com/crimx/ext-saladict/commit/88259b0893967a0e993d1c8102043378cd27c9c7)), closes [#832](https://github.com/crimx/ext-saladict/issues/832)
* **panel:** update fav icon after saving words ([c803998](https://github.com/crimx/ext-saladict/commit/c803998132dbc71f78d4a29730784e9446035f58))
* **sync-services:** add version on request ([f84f359](https://github.com/crimx/ext-saladict/commit/f84f3590c577b43e67ced19382565692b6cdc67c))
* **word-editor:** translate context when word editor shows up ([95bf129](https://github.com/crimx/ext-saladict/commit/95bf129dbfc97a9992c62e84cf7be27ce294eecc))
* stop playing audio on panel close ([97cabf4](https://github.com/crimx/ext-saladict/commit/97cabf49e7aca7754edde247003fbcb4ea42dd59)), closes [#824](https://github.com/crimx/ext-saladict/issues/824)
* **wordpage:** dark mode ([5921673](https://github.com/crimx/ext-saladict/commit/59216735ab2f88e9bdc9f6b8adae6e4cb4e7d93c))


### Tests

* **sync-services:** add Anki Connect ([1fb55e8](https://github.com/crimx/ext-saladict/commit/1fb55e83b58354e8449ed0b6353e591f4c47e779))
* **sync-services:** update webdav to new architecture ([d98c16c](https://github.com/crimx/ext-saladict/commit/d98c16cdfca16a5f2c0df4a7ed78e75b4441c8cd))

### [7.12.1](https://github.com/crimx/ext-saladict/compare/v7.12.0...v7.12.1) (2020-05-17)


### Bug Fixes

* **dicts:** update googledict style ([52e66df](https://github.com/crimx/ext-saladict/commit/52e66dfe282b74bc21a7bec4e91bf8a66a34f0cf))
* **macmillan:** add styles on labels ([768ba78](https://github.com/crimx/ext-saladict/commit/768ba7851d7e22517a3d4a23dad135c103f229ab)), closes [#803](https://github.com/crimx/ext-saladict/issues/803)

## [7.12.0](https://github.com/crimx/ext-saladict/compare/v7.11.2...v7.12.0) (2020-05-15)


### Features

* **command:** add shortcut for adding notebook ([524dd6c](https://github.com/crimx/ext-saladict/commit/524dd6c7a250c415a865f1587c79b09bef7cbc7c)), closes [#785](https://github.com/crimx/ext-saladict/issues/785)
* **pdf:** open pdf viewer in standalone panel ([07f8c71](https://github.com/crimx/ext-saladict/commit/07f8c71195d1c0cf41f0592115921d226bebef07))
* **selection:** add altKey for search modes ([fdc2ba5](https://github.com/crimx/ext-saladict/commit/fdc2ba56ad63d278668633c507a1e0c3a11070eb)), closes [#729](https://github.com/crimx/ext-saladict/issues/729)


### Bug Fixes

* respect qsFocus option ([2a9cf06](https://github.com/crimx/ext-saladict/commit/2a9cf062a29aea60aa15f473ba3b5a543f9dea49)), closes [#784](https://github.com/crimx/ext-saladict/issues/784)
* upgrade neutrino-webextension ([5c1c48d](https://github.com/crimx/ext-saladict/commit/5c1c48d0b58a22ad172196e3106e00383b133eaa)), closes [#790](https://github.com/crimx/ext-saladict/issues/790)


### Tests

* **dicts:** update macmillan ([70150fd](https://github.com/crimx/ext-saladict/commit/70150fd41a34de85c24418932ba33d4cb8ce84d8))
* **pdf:** update pdf tests ([6890c6d](https://github.com/crimx/ext-saladict/commit/6890c6d030415fa53adb741e7cfc0650fe43e044))

### [7.11.2](https://github.com/crimx/ext-saladict/compare/v7.11.1...v7.11.2) (2020-05-06)


### Bug Fixes

* **wordeditor:** incorrect z-index ([3701084](https://github.com/crimx/ext-saladict/commit/3701084299cc3902a2e55e9e14d472fba9bcdf27)), closes [#780](https://github.com/crimx/ext-saladict/issues/780)
* **wordpage:** refresh table on word changes ([5520feb](https://github.com/crimx/ext-saladict/commit/5520feb1b28eb73e689f5881cc07d9855c11fac9)), closes [#780](https://github.com/crimx/ext-saladict/issues/780)

### [7.11.1](https://github.com/crimx/ext-saladict/compare/v7.11.0...v7.11.1) (2020-05-05)


### Bug Fixes

* **firefox:** add franc to dynamic chunks ([61580b1](https://github.com/crimx/ext-saladict/commit/61580b1217bd293885b854ad061d55b082b5be2b)), closes [#778](https://github.com/crimx/ext-saladict/issues/778)
* **wordeditor:** fix z-index on internal page ([5c80ebb](https://github.com/crimx/ext-saladict/commit/5c80ebb186c782c0c4747fca3de97e035a334cb6))


### Tests

* update check-update ([6582938](https://github.com/crimx/ext-saladict/commit/6582938c814a92b5ab36a8ae20b4ebdf6a77cc98))

## [7.11.0](https://github.com/crimx/ext-saladict/compare/v7.10.4...v7.11.0) (2020-05-01)


### Features

* **dicts:** add jikipedia ([046b850](https://github.com/crimx/ext-saladict/commit/046b850c83516c43022773bdd2ab6cacbb7696fa))
* fix buggy axios ([9eb8172](https://github.com/crimx/ext-saladict/commit/9eb817242365961cd940bd5e54547b601678c7ce))
* **panel:** add sticky folding ([7b2c352](https://github.com/crimx/ext-saladict/commit/7b2c3524b452925d126d6bd15770649a353e2068)), closes [#765](https://github.com/crimx/ext-saladict/issues/765)
* **panel:** remember last standalone window position ([3d25428](https://github.com/crimx/ext-saladict/commit/3d254280e6c2a16a7bd5de99eace55090c04cc88)), closes [#766](https://github.com/crimx/ext-saladict/issues/766)
* **profiles:** add shortcuts for top profiles ([de9ca07](https://github.com/crimx/ext-saladict/commit/de9ca077c23147859ebc648b3202faa5b25bca15))
* added option qsFocus ([51e59f9](https://github.com/crimx/ext-saladict/commit/51e59f91fb27ed3c942d2f9c4aa88e31f78eef84)), closes [#764](https://github.com/crimx/ext-saladict/issues/764)


### Bug Fixes

* **badge:** remove badge text ([873b1c7](https://github.com/crimx/ext-saladict/commit/873b1c77d3655e4b10dcb389108aabf9c9e31b4c)), closes [#770](https://github.com/crimx/ext-saladict/issues/770)
* **options:** prevent panel being opened accidentally ([a673c9f](https://github.com/crimx/ext-saladict/commit/a673c9f94f46d19121058b0f534a5aaa750d8453)), closes [#769](https://github.com/crimx/ext-saladict/issues/769)
* **panel:** do not update search box text on selection ([b104405](https://github.com/crimx/ext-saladict/commit/b1044050d92ee4fb5a2f4bd594d2bd9ca44eca12))
* **pdf:** remove 'unsafe-eval' CSP ([eaea459](https://github.com/crimx/ext-saladict/commit/eaea459ae500cf84cea3f65e59c573d6816d222d))


### Build System

* fix script arguments ([df78f19](https://github.com/crimx/ext-saladict/commit/df78f199b71fd4b018903fd57e00c39928986c1c))


### Tests

* **background:** remove update check ([1f1b5ff](https://github.com/crimx/ext-saladict/commit/1f1b5ffa7ed8fb99773f645eb20555a00b12bacd))
* **storybook:** add path pattern ([61a883a](https://github.com/crimx/ext-saladict/commit/61a883a928aaa7c640194592ceb42a650e6d2647))

### [7.10.4](https://github.com/crimx/ext-saladict/compare/v7.10.3...v7.10.4) (2020-04-27)

### [7.10.3](https://github.com/crimx/ext-saladict/compare/v7.10.2...v7.10.3) (2020-04-26)

### [7.10.2](https://github.com/crimx/ext-saladict/compare/v7.10.1...v7.10.2) (2020-04-26)


### Bug Fixes

* **dicts:** cnki should respect options ([c78d2d7](https://github.com/crimx/ext-saladict/commit/c78d2d7ae41dc08d1c7a8a3900613392825c3527)), closes [#752](https://github.com/crimx/ext-saladict/issues/752)
* **options:** smooth dark/bright transition ([5433cac](https://github.com/crimx/ext-saladict/commit/5433cac8f074e00a597e91c6804cf3fc8acf3bef))
* **options:** typo ([c66ed05](https://github.com/crimx/ext-saladict/commit/c66ed0586a1662d2a9c4611f8ef8e2c4c7099b60))
* **selection:** cancel instant capture on keyup ([c6dbaa7](https://github.com/crimx/ext-saladict/commit/c6dbaa7ef92c29827b6a35db7bc6824c8696843f)), closes [#756](https://github.com/crimx/ext-saladict/issues/756)

### [7.10.1](https://github.com/crimx/ext-saladict/compare/v7.10.0...v7.10.1) (2020-04-24)


### Bug Fixes

* **wordpage:** firefox layout ([7165fda](https://github.com/crimx/ext-saladict/commit/7165fda9101b24a229e15a64396ef39ef1c7fb85))

## [7.10.0](https://github.com/crimx/ext-saladict/compare/v7.9.3...v7.10.0) (2020-04-24)


### Features

* add token settings ([df2924f](https://github.com/crimx/ext-saladict/commit/df2924f7f1a88ce50c21e6019ddf63c73f3a2ae1))


### Bug Fixes

* **context-menus:** encode selection text ([0da9e84](https://github.com/crimx/ext-saladict/commit/0da9e84fd2c5805d66af637f8977340408b2d21a))
* **context-menus:** load locale ([e1981b1](https://github.com/crimx/ext-saladict/commit/e1981b145680a7b2fbce86be5a93e50e0266beac))
* **googledict:** audio link ([407fa9b](https://github.com/crimx/ext-saladict/commit/407fa9b669800bde3ccc29b217e8515d810f022d))
* **i18n:** make ready changes every time ([2a03730](https://github.com/crimx/ext-saladict/commit/2a0373045d343c77782ca327bce3d6bdf40b7c0c))
* **i18n:** proper init language without reloading ([bca03cb](https://github.com/crimx/ext-saladict/commit/bca03cb2f3c0d3fb7258b594e69661512606877d))
* **options:** avoid stale values ([d98b53a](https://github.com/crimx/ext-saladict/commit/d98b53a7973edca8da7274f7fc774da532e30e5e))
* **options:** layout adjustment ([84496e6](https://github.com/crimx/ext-saladict/commit/84496e698cba7656ea0a46b8dd959fee00f1faaf))
* **options:** make data immutable ([fc967db](https://github.com/crimx/ext-saladict/commit/fc967db6cb3eed729c9bb3dfd1b3ba9545d0c917))
* **options:** only get values from item name ([fea31ab](https://github.com/crimx/ext-saladict/commit/fea31abd5ade22c9ff44a0a8115519a5586ff1c3))
* **options:** reduce re-rendering of the whole form ([02f61a9](https://github.com/crimx/ext-saladict/commit/02f61a9105b0adbf87a17b4170e6522bcc5de370))
* **options:** rerender error boundary on entry change ([7450057](https://github.com/crimx/ext-saladict/commit/7450057896ce10bd52f5c0602353e2532563d999))
* **options:** search words on options page ([4bfc211](https://github.com/crimx/ext-saladict/commit/4bfc211d26286d71b178ffcecf9145d7ec222b15))
* **panel:** correct standalone position on multi-screen ([f2f152f](https://github.com/crimx/ext-saladict/commit/f2f152ff604260e6e65a05b7dfea7d84f8d07e96))
* **panel:** disable external style reset on standalone panel ([c2f26be](https://github.com/crimx/ext-saladict/commit/c2f26bec4ae533b3f22610fe5ce7ad722e15d446))
* **panel:** hide external divs ([d584e31](https://github.com/crimx/ext-saladict/commit/d584e313e4cbf6370a8d8c397ce32f4fb9659976)), closes [#703](https://github.com/crimx/ext-saladict/issues/703)
* **panel:** more robust dargging ([e5a876b](https://github.com/crimx/ext-saladict/commit/e5a876b5475e29538874834ed985cde21a7a5ae2)), closes [#747](https://github.com/crimx/ext-saladict/issues/747)
* **panel:** mta font size ([0b261fd](https://github.com/crimx/ext-saladict/commit/0b261fd23d9ea9512ffc59d3adafdd14967b69c7)), closes [#721](https://github.com/crimx/ext-saladict/issues/721)
* **panel:** profiles float box ([7b59fb3](https://github.com/crimx/ext-saladict/commit/7b59fb3246bca4c99acd8129ddb981c913affd56))
* **pdf:** update pdf script ([f419402](https://github.com/crimx/ext-saladict/commit/f419402bfe96e9759076f865c0ea813a8dc011d1))
* **selection:** instant selection ([85d43a0](https://github.com/crimx/ext-saladict/commit/85d43a0a03519985828362c99556719c86761f84)), closes [#742](https://github.com/crimx/ext-saladict/issues/742)
* **sync-services:** ignore word addition from sync services ([685cd02](https://github.com/crimx/ext-saladict/commit/685cd02e09adb11bf508ef9ae3033d4d4591763c)), closes [#717](https://github.com/crimx/ext-saladict/issues/717)
* content style origin ([230275d](https://github.com/crimx/ext-saladict/commit/230275d5db56e65de9570d27d62ceed1f0618a32))


### Build System

* better chunk naming for dict favicons ([d1f65fd](https://github.com/crimx/ext-saladict/commit/d1f65fde14b23992ce7a1969a0a3b778a4caef70))
* control split chunks ([858ea64](https://github.com/crimx/ext-saladict/commit/858ea644d19016218b2b4481fbd63e80e8345f65))
* fix dotenv ([07c7fc6](https://github.com/crimx/ext-saladict/commit/07c7fc6b78c1acc84607a0946775d2332f875ffb))


### Tests

* **panel:** update storybook ([657da12](https://github.com/crimx/ext-saladict/commit/657da12dd418a99a5d13f83158ed9f1d51fe3c33))

### [7.9.3](https://github.com/crimx/ext-saladict/compare/v7.9.2...v7.9.3) (2020-03-19)


### Bug Fixes

* **panel:** prevent ff flash ([#691](https://github.com/crimx/ext-saladict/issues/691)) ([d18df80](https://github.com/crimx/ext-saladict/commit/d18df80956e8423d808e9a8ac64458ddc73b3b22))
* **word-editor:** inner panel not showing up ([b8c6064](https://github.com/crimx/ext-saladict/commit/b8c606486d69fc00c1babe5d6569bcb61f26a801)), closes [#694](https://github.com/crimx/ext-saladict/issues/694)

### [7.9.2](https://github.com/crimx/ext-saladict/compare/v7.9.1...v7.9.2) (2020-03-14)


### Bug Fixes

* **dicts:** wrong dict config ([551a0b3](https://github.com/crimx/ext-saladict/commit/551a0b30db29c14dd093d33f01c440d669846fc4))

### [7.9.1](https://github.com/crimx/ext-saladict/compare/v7.9.0...v7.9.1) (2020-03-10)


### Bug Fixes

* **dicts:** add fallback language for machine translate ([60b10da](https://github.com/crimx/ext-saladict/commit/60b10da2dbb890270965de7b24a6672ced4ce579)), closes [#674](https://github.com/crimx/ext-saladict/issues/674)
* **dicts:** enhance cjk detection ([8311d9e](https://github.com/crimx/ext-saladict/commit/8311d9e30d01740930725cd9a83adfa5a92bf26e))
* **dicts:** remove caching async function ([03d7866](https://github.com/crimx/ext-saladict/commit/03d78669dacece312ba7bf2a5d8763d9b760730b))

## [7.9.0](https://github.com/crimx/ext-saladict/compare/v7.8.0...v7.9.0) (2020-03-09)


### Features

* **dicts:** add lexico ([a86fc7d](https://github.com/crimx/ext-saladict/commit/a86fc7db85f8646f6326b6e1dbbd235ce930c7d6))
* **dicts:** add renren ([b4dc38d](https://github.com/crimx/ext-saladict/commit/b4dc38da25e838f1c9869d66d6cb2b9ecfbf3fb5))


### Bug Fixes

* **dicts:** correct tts language ([76eb34d](https://github.com/crimx/ext-saladict/commit/76eb34d70fe802b3117a5c31a2e8f1d732f2f34e)), closes [#659](https://github.com/crimx/ext-saladict/issues/659)
* **renren:** prevent detail click event being captured by panel ([921d102](https://github.com/crimx/ext-saladict/commit/921d102deac23ec19196a41512883d645c73ae13))
* **wordpage:** keyword matching ([b9a1a3e](https://github.com/crimx/ext-saladict/commit/b9a1a3e211a405595724a9e466ffc8d9a2c7ec1d))


### Tests

* fix bing fixtures ([a7731a2](https://github.com/crimx/ext-saladict/commit/a7731a22131dc358c3036b14d59b9a3d33344a53))

## [7.8.0](https://github.com/crimx/ext-saladict/compare/v7.7.6...v7.8.0) (2020-02-13)


### Bug Fixes

* remove extra clipboard search on command ([0b7166e](https://github.com/crimx/ext-saladict/commit/0b7166e)), closes [#647](https://github.com/crimx/ext-saladict/issues/647)
* space escape ([2c31562](https://github.com/crimx/ext-saladict/commit/2c31562)), closes [#635](https://github.com/crimx/ext-saladict/issues/635)


### Features

* add standalone word editor ([24d487a](https://github.com/crimx/ext-saladict/commit/24d487a)), closes [#608](https://github.com/crimx/ext-saladict/issues/608)



### [7.7.6](https://github.com/crimx/ext-saladict/compare/v7.7.5...v7.7.6) (2020-02-03)



### [7.7.5](https://github.com/crimx/ext-saladict/compare/v7.7.4...v7.7.5) (2020-02-03)



### [7.7.4](https://github.com/crimx/ext-saladict/compare/v7.7.3...v7.7.4) (2020-02-03)



### [7.7.3](https://github.com/crimx/ext-saladict/compare/v7.7.2...v7.7.3) (2020-02-02)



### [7.7.2](https://github.com/crimx/ext-saladict/compare/v7.7.1...v7.7.2) (2020-01-27)



### [7.7.1](https://github.com/crimx/ext-saladict/compare/v7.7.0...v7.7.1) (2020-01-24)


### Bug Fixes

* pdf.js requires unsafe-eval csp ([533a66d](https://github.com/crimx/ext-saladict/commit/533a66d)), closes [#630](https://github.com/crimx/ext-saladict/issues/630)



## [7.7.0](https://github.com/crimx/ext-saladict/compare/v7.6.2...v7.7.0) (2020-01-24)


### Bug Fixes

* **pdf:** match double quotes ([46060bd](https://github.com/crimx/ext-saladict/commit/46060bd))


### Features

* **options:** add privacy settings ([9408002](https://github.com/crimx/ext-saladict/commit/9408002))



### [7.6.2](https://github.com/crimx/ext-saladict/compare/v7.6.1...v7.6.2) (2020-01-16)


### Tests

* remove fixtures ([eca13a3](https://github.com/crimx/ext-saladict/commit/eca13a3))



### [7.6.1](https://github.com/crimx/ext-saladict/compare/v7.6.0...v7.6.1) (2020-01-06)


### Bug Fixes

* **background:** remove duplicated qs panel onclose response ([b9d209b](https://github.com/crimx/ext-saladict/commit/b9d209b)), closes [#618](https://github.com/crimx/ext-saladict/issues/618)
* **selection:** respect qs panel selection settings ([4990479](https://github.com/crimx/ext-saladict/commit/4990479))



## [7.6.0](https://github.com/crimx/ext-saladict/compare/v7.5.4...v7.6.0) (2019-12-29)


### Bug Fixes

* **panel:** ignore snapshot if the panel was hidden ([ae9a538](https://github.com/crimx/ext-saladict/commit/ae9a538))
* **panel:** open word editor on wordpage ([dbb9b58](https://github.com/crimx/ext-saladict/commit/dbb9b58)), closes [#590](https://github.com/crimx/ext-saladict/issues/590)
* **selection:** detect mouseup in panel ([989a9f6](https://github.com/crimx/ext-saladict/commit/989a9f6))
* remove invalid window state ([c258de2](https://github.com/crimx/ext-saladict/commit/c258de2))
* round window positions ([fa3d264](https://github.com/crimx/ext-saladict/commit/fa3d264)), closes [#607](https://github.com/crimx/ext-saladict/issues/607)


### Features

* **content:** add picker for ctx translated results ([6c0c4b8](https://github.com/crimx/ext-saladict/commit/6c0c4b8))
* **menus:** add copu pdf url to clipboard ([cfe6d9d](https://github.com/crimx/ext-saladict/commit/cfe6d9d)), closes [#571](https://github.com/crimx/ext-saladict/issues/571)



### [7.5.4](https://github.com/crimx/ext-saladict/compare/v7.5.3...v7.5.4) (2019-12-11)


### Bug Fixes

* dual screen windows management ([8196a6d](https://github.com/crimx/ext-saladict/commit/8196a6d)), closes [#587](https://github.com/crimx/ext-saladict/issues/587)



### [7.5.3](https://github.com/crimx/ext-saladict/compare/v7.5.2...v7.5.3) (2019-12-10)


### Bug Fixes

* **dicts:** update moji ([fb528b1](https://github.com/crimx/ext-saladict/commit/fb528b1))
* self messaging server init order ([8473faa](https://github.com/crimx/ext-saladict/commit/8473faa))
* 自定义 css 对独立面板不生效 ([#579](https://github.com/crimx/ext-saladict/issues/579)) ([1db0c5a](https://github.com/crimx/ext-saladict/commit/1db0c5a))


### Tests

* remove opentranslate ([d655258](https://github.com/crimx/ext-saladict/commit/d655258))
* update api ([34535ea](https://github.com/crimx/ext-saladict/commit/34535ea))
* update webdav testing ([782f288](https://github.com/crimx/ext-saladict/commit/782f288))



### [7.5.2](https://github.com/crimx/ext-saladict/compare/v7.5.1...v7.5.2) (2019-11-11)


### Bug Fixes

* **sync:** webdav url ending ([5dc51a8](https://github.com/crimx/ext-saladict/commit/5dc51a8)), closes [#562](https://github.com/crimx/ext-saladict/issues/562)



### [7.5.1](https://github.com/crimx/ext-saladict/compare/v7.5.0...v7.5.1) (2019-11-04)


### Bug Fixes

* translate context before editing ([5c92445](https://github.com/crimx/ext-saladict/commit/5c92445)), closes [#550](https://github.com/crimx/ext-saladict/issues/550)



## [7.5.0](https://github.com/crimx/ext-saladict/compare/v7.4.0...v7.5.0) (2019-11-03)


### Bug Fixes

* update homepage url ([102ff19](https://github.com/crimx/ext-saladict/commit/102ff19))
* **config:** merge machine pronounce config ([1c37346](https://github.com/crimx/ext-saladict/commit/1c37346)), closes [#540](https://github.com/crimx/ext-saladict/issues/540)
* **content:** prevent triggering page key events ([a74b255](https://github.com/crimx/ext-saladict/commit/a74b255))
* **panel:** reset text align ([3b38d19](https://github.com/crimx/ext-saladict/commit/3b38d19)), closes [#537](https://github.com/crimx/ext-saladict/issues/537)
* missing pdf locale properties ([10e9636](https://github.com/crimx/ext-saladict/commit/10e9636)), closes [#548](https://github.com/crimx/ext-saladict/issues/548)


### Features

* **content:** add bowl offset config ([3a1327f](https://github.com/crimx/ext-saladict/commit/3a1327f)), closes [#535](https://github.com/crimx/ext-saladict/issues/535)



## [7.4.0](https://github.com/crimx/ext-saladict/compare/v7.3.2...v7.4.0) (2019-10-24)


### Bug Fixes

* **dicts:** fix custom tl ([1156c5e](https://github.com/crimx/ext-saladict/commit/1156c5e))
* **menus:** update all menus before selected Closes [#533](https://github.com/crimx/ext-saladict/issues/533) ([076e072](https://github.com/crimx/ext-saladict/commit/076e072))
* **selection:** get page info on selection ([972a9aa](https://github.com/crimx/ext-saladict/commit/972a9aa)), closes [#531](https://github.com/crimx/ext-saladict/issues/531)
* **selection:** prevent mouseup being cancelled ([0485244](https://github.com/crimx/ext-saladict/commit/0485244))


### Features

* **dicts:** add mojidict ([2ec91ef](https://github.com/crimx/ext-saladict/commit/2ec91ef))



### [7.3.2](https://github.com/crimx/ext-saladict/compare/v7.3.1...v7.3.2) (2019-10-19)


### Bug Fixes

* ignore numbers ([352a84c](https://github.com/crimx/ext-saladict/commit/352a84c))



### [7.3.1](https://github.com/crimx/ext-saladict/compare/v7.3.0...v7.3.1) (2019-10-18)


### Bug Fixes

* **badges:** prevent stale values ([5f4c5d5](https://github.com/crimx/ext-saladict/commit/5f4c5d5))



## [7.3.0](https://github.com/crimx/ext-saladict/compare/v7.2.2...v7.3.0) (2019-10-18)


### Features

* **wordpage:** support replacing linebreaks ([c112de5](https://github.com/crimx/ext-saladict/commit/c112de5))



### [7.2.2](https://github.com/crimx/ext-saladict/compare/v7.2.1...v7.2.2) (2019-10-15)



### [7.2.1](https://github.com/crimx/ext-saladict/compare/v7.2.0...v7.2.1) (2019-10-13)


### Bug Fixes

* **selection:** in-panel selection ([507581a](https://github.com/crimx/ext-saladict/commit/507581a)), closes [#513](https://github.com/crimx/ext-saladict/issues/513)



## [7.2.0](https://github.com/crimx/ext-saladict/compare/v7.1.1...v7.2.0) (2019-10-12)


### Bug Fixes

* **selection:** ignore anchor and button click on panel ([904445c](https://github.com/crimx/ext-saladict/commit/904445c)), closes [#512](https://github.com/crimx/ext-saladict/issues/512)


### Features

* match all characters ([59c8183](https://github.com/crimx/ext-saladict/commit/59c8183)), closes [#434](https://github.com/crimx/ext-saladict/issues/434)



### [7.1.1](https://github.com/crimx/ext-saladict/compare/v7.1.0...v7.1.1) (2019-10-08)


### Bug Fixes

* **panel:** save word without confirm ([#500](https://github.com/crimx/ext-saladict/issues/500)) ([3d77d97](https://github.com/crimx/ext-saladict/commit/3d77d97))
* **selection:** only detect left click ([fc3797d](https://github.com/crimx/ext-saladict/commit/fc3797d)), closes [#502](https://github.com/crimx/ext-saladict/issues/502)
* **selection:** prevent unexpected in-panel selection ([3c057ce](https://github.com/crimx/ext-saladict/commit/3c057ce)), closes [#498](https://github.com/crimx/ext-saladict/issues/498)



## [7.1.0](https://github.com/crimx/ext-saladict/compare/v7.0.4...v7.1.0) (2019-10-03)


### Bug Fixes

* **panel:** always focus mta box on expand ([57840eb](https://github.com/crimx/ext-saladict/commit/57840eb))
* **panel:** prevent page shortkeys when typing ([ba9a37a](https://github.com/crimx/ext-saladict/commit/ba9a37a)), closes [#490](https://github.com/crimx/ext-saladict/issues/490)


### Features

* **panel:** add new shortcut for searching clipboard ([e5f279d](https://github.com/crimx/ext-saladict/commit/e5f279d)), closes [#485](https://github.com/crimx/ext-saladict/issues/485)
* **panel:** add touch mode close [#492](https://github.com/crimx/ext-saladict/issues/492) ([c86e6e8](https://github.com/crimx/ext-saladict/commit/c86e6e8))



### [7.0.4](https://github.com/crimx/ext-saladict/compare/v7.0.3...v7.0.4) (2019-10-01)


### Bug Fixes

* **dicts:** hjdict switch buttons. close [#489](https://github.com/crimx/ext-saladict/issues/489) ([a2718d4](https://github.com/crimx/ext-saladict/commit/a2718d4))
* youdao translate ([02381da](https://github.com/crimx/ext-saladict/commit/02381da))



### [7.0.3](https://github.com/crimx/ext-saladict/compare/v7.0.2...v7.0.3) (2019-09-30)


### Bug Fixes

* **panel:** fix mta box init focus with clipboard content [#487](https://github.com/crimx/ext-saladict/issues/487) ([789270d](https://github.com/crimx/ext-saladict/commit/789270d))
* **qs:** selection on quick search panel ([3ede289](https://github.com/crimx/ext-saladict/commit/3ede289)), closes [#487](https://github.com/crimx/ext-saladict/issues/487)



### [7.0.2](https://github.com/crimx/ext-saladict/compare/v7.0.0...v7.0.2) (2019-09-30)


### Bug Fixes

* **config:** number merging ([cb53388](https://github.com/crimx/ext-saladict/commit/cb53388))
* **config:** update quick search location ([70bd9be](https://github.com/crimx/ext-saladict/commit/70bd9be)), closes [#479](https://github.com/crimx/ext-saladict/issues/479)
* **dicts:** include cambridge dphrase block ([29f7b3c](https://github.com/crimx/ext-saladict/commit/29f7b3c)), closes [#480](https://github.com/crimx/ext-saladict/issues/480)
* **pdf:** inject panel on firefox close [#477](https://github.com/crimx/ext-saladict/issues/477) ([a7ac72b](https://github.com/crimx/ext-saladict/commit/a7ac72b))
* **popup:** correct popup width ([170fe72](https://github.com/crimx/ext-saladict/commit/170fe72)), closes [#481](https://github.com/crimx/ext-saladict/issues/481)
* **sync:** update mkcol authorzation close [#475](https://github.com/crimx/ext-saladict/issues/475) ([2e433e5](https://github.com/crimx/ext-saladict/commit/2e433e5))

### [7.0.1](https://github.com/crimx/ext-saladict/compare/v7.0.0...v7.0.1) (2019-09-30)


### Bug Fixes

* **config:** number merging ([569f69c](https://github.com/crimx/ext-saladict/commit/569f69c))
* **config:** update quick search location ([34a6a07](https://github.com/crimx/ext-saladict/commit/34a6a07)), closes [#479](https://github.com/crimx/ext-saladict/issues/479)
* **dicts:** include cambridge dphrase block ([807923f](https://github.com/crimx/ext-saladict/commit/807923f)), closes [#480](https://github.com/crimx/ext-saladict/issues/480)
* **pdf:** inject panel on firefox close [#477](https://github.com/crimx/ext-saladict/issues/477) ([745bb75](https://github.com/crimx/ext-saladict/commit/745bb75))
* **popup:** correct popup width ([6f14ba2](https://github.com/crimx/ext-saladict/commit/6f14ba2)), closes [#481](https://github.com/crimx/ext-saladict/issues/481)
* **sync:** update mkcol authorzation close [#475](https://github.com/crimx/ext-saladict/issues/475) ([ddd6b77](https://github.com/crimx/ext-saladict/commit/ddd6b77))

## [7.0.0](https://github.com/crimx/ext-saladict/compare/v6.33.2...v7.0.0) (2019-09-29)


### Bug Fixes

* **background:** show unsupported badge on internal tabs ([fe06a06](https://github.com/crimx/ext-saladict/commit/fe06a06))
* **content:** correct history index ([bb94e87](https://github.com/crimx/ext-saladict/commit/bb94e87))
* **dicts:** convert chs to chz on guoyu and liangan ([5e5a058](https://github.com/crimx/ext-saladict/commit/5e5a058))
* **dicts:** correct text color on dark mode ([7484469](https://github.com/crimx/ext-saladict/commit/7484469))
* **dicts:** fix tencent referer ([9c7b0de](https://github.com/crimx/ext-saladict/commit/9c7b0de))
* **dicts:** params encoding ([c689e69](https://github.com/crimx/ext-saladict/commit/c689e69))
* **dicts:** update sogou ([c0dffa1](https://github.com/crimx/ext-saladict/commit/c0dffa1))
* **dicts:** update sogou api ([04a1e74](https://github.com/crimx/ext-saladict/commit/04a1e74))
* **dicts:** update sogou api ([055f24e](https://github.com/crimx/ext-saladict/commit/055f24e))
* **dicts:** update tencent api ([f13039f](https://github.com/crimx/ext-saladict/commit/f13039f))
* **dicts:** url params encode ([3db28ff](https://github.com/crimx/ext-saladict/commit/3db28ff))
* **options:** disable selection outside panel on options page ([491a791](https://github.com/crimx/ext-saladict/commit/491a791))
* **options:** increase ant modal mask z-index ([337e92a](https://github.com/crimx/ext-saladict/commit/337e92a))
* **options:** z-index on tooltips ([c94e340](https://github.com/crimx/ext-saladict/commit/c94e340))
* **panel:** add to notebook on standalone panel ([c7b00e5](https://github.com/crimx/ext-saladict/commit/c7b00e5))
* **panel:** calc hight changes on expand ([f6f335e](https://github.com/crimx/ext-saladict/commit/f6f335e))
* **panel:** correct standalone css variables ([f0e087c](https://github.com/crimx/ext-saladict/commit/f0e087c))
* **panel:** fancy scrollbar on standalone panel ([4734ab8](https://github.com/crimx/ext-saladict/commit/4734ab8))
* **panel:** keep panel showing on options page ([d43ac1f](https://github.com/crimx/ext-saladict/commit/d43ac1f))
* **panel:** normal scrollbar width on firefox ([a0385a8](https://github.com/crimx/ext-saladict/commit/a0385a8))
* **panel:** remove Firefox button inner border ([00a069f](https://github.com/crimx/ext-saladict/commit/00a069f))
* **selection:** add page info in selection ([b64e85e](https://github.com/crimx/ext-saladict/commit/b64e85e))
* **selection:** check mouse target when anchor node is null ([1a2487f](https://github.com/crimx/ext-saladict/commit/1a2487f))
* **selection:** keep panel coords when pinned ([7648247](https://github.com/crimx/ext-saladict/commit/7648247))
* **selection:** skip extra selection change on Firefox ([754db43](https://github.com/crimx/ext-saladict/commit/754db43))
* firefox ext api ([b8efad0](https://github.com/crimx/ext-saladict/commit/b8efad0))
* lang check ([a8bfe92](https://github.com/crimx/ext-saladict/commit/a8bfe92))
* **selection:** text field selection ([a8628b6](https://github.com/crimx/ext-saladict/commit/a8628b6))
* remove buttons option on filrefox ([970b921](https://github.com/crimx/ext-saladict/commit/970b921))
* remove scrollbar color on firefox ([a00214c](https://github.com/crimx/ext-saladict/commit/a00214c))
* skip empty src for speaker ([65ff654](https://github.com/crimx/ext-saladict/commit/65ff654))
* sync service download ([af05e51](https://github.com/crimx/ext-saladict/commit/af05e51))
* **components:** add appear styles for shadow portal ([b84a8e8](https://github.com/crimx/ext-saladict/commit/b84a8e8))
* **content:** max panel height calculation ([de30946](https://github.com/crimx/ext-saladict/commit/de30946))
* **content:** search on bowl hover ([d7e126d](https://github.com/crimx/ext-saladict/commit/d7e126d))
* **dicts:** axios api ([dda444d](https://github.com/crimx/ext-saladict/commit/dda444d))
* **dicts:** encode uri component ([101ae50](https://github.com/crimx/ext-saladict/commit/101ae50))
* **dicts:** update new speaker classname ([ad19c84](https://github.com/crimx/ext-saladict/commit/ad19c84))
* **i18n:** sync init ([3aedb2d](https://github.com/crimx/ext-saladict/commit/3aedb2d))
* **manifest:** new assets path ([67e3421](https://github.com/crimx/ext-saladict/commit/67e3421))
* **options:** new quick search locations ([667dc13](https://github.com/crimx/ext-saladict/commit/667dc13))
* **panel:** add dict item key ([e85f949](https://github.com/crimx/ext-saladict/commit/e85f949))
* **panel:** env detection ([7817f54](https://github.com/crimx/ext-saladict/commit/7817f54))
* **panel:** firefox detect height change ([9016d81](https://github.com/crimx/ext-saladict/commit/9016d81))
* **panel:** fix sluggish scroll on Firefox ([d054f81](https://github.com/crimx/ext-saladict/commit/d054f81))
* **panel:** open options page when clicking icon ([6e2dc5e](https://github.com/crimx/ext-saladict/commit/6e2dc5e))
* **panel:** prevent textarea input event propagation ([36285ff](https://github.com/crimx/ext-saladict/commit/36285ff))
* **popup:** qrcode panel z-index ([0234943](https://github.com/crimx/ext-saladict/commit/0234943))
* **selection:** skip extra event after instant capture ([1a01ac5](https://github.com/crimx/ext-saladict/commit/1a01ac5))
* **storybook:** add width for panel wrapper ([276139c](https://github.com/crimx/ext-saladict/commit/276139c))
* **wordpage:** context translation ([3f01b81](https://github.com/crimx/ext-saladict/commit/3f01b81))
* context menus locale name ([2617939](https://github.com/crimx/ext-saladict/commit/2617939))
* correctly made payload and meta optional ([9ac6fb3](https://github.com/crimx/ext-saladict/commit/9ac6fb3))
* css type ([de9b809](https://github.com/crimx/ext-saladict/commit/de9b809))
* firefox bugs ([efab253](https://github.com/crimx/ext-saladict/commit/efab253))
* **panel:** fix menu bar shrinking ([2e0c8fc](https://github.com/crimx/ext-saladict/commit/2e0c8fc))
* **panel:** panel opcaity transition ([673ce82](https://github.com/crimx/ext-saladict/commit/673ce82))
* **panel:** typo ([9f7626d](https://github.com/crimx/ext-saladict/commit/9f7626d))
* dom purify parse innerHTML ([6af3120](https://github.com/crimx/ext-saladict/commit/6af3120))
* getFullLink supports other protocols ([6b08d5f](https://github.com/crimx/ext-saladict/commit/6b08d5f))
* locale format ([3439005](https://github.com/crimx/ext-saladict/commit/3439005))
* nested p tags ([fb69f55](https://github.com/crimx/ext-saladict/commit/fb69f55))
* prevent dict panel being closed ([9c3fd0b](https://github.com/crimx/ext-saladict/commit/9c3fd0b))
* relative url ([2a565a6](https://github.com/crimx/ext-saladict/commit/2a565a6))
* reove style global reset ([5d89ebd](https://github.com/crimx/ext-saladict/commit/5d89ebd))
* union hack ([d0d3cdd](https://github.com/crimx/ext-saladict/commit/d0d3cdd))
* **storybook:** disable storybook shortcuts ([6da3254](https://github.com/crimx/ext-saladict/commit/6da3254))
* **storybook:** prevent full rerender ([fe996dd](https://github.com/crimx/ext-saladict/commit/fe996dd))
* **storybook:** skip wrapper components ([cd370c9](https://github.com/crimx/ext-saladict/commit/cd370c9))
* update namespace ([9f1e253](https://github.com/crimx/ext-saladict/commit/9f1e253))


### Build System

* add shadow dom css support and storybook addons ([211986a](https://github.com/crimx/ext-saladict/commit/211986a))
* add storybook ([5e1e88e](https://github.com/crimx/ext-saladict/commit/5e1e88e))
* fix mjs type ([d76f6c7](https://github.com/crimx/ext-saladict/commit/d76f6c7))
* new pack script ([78ee6aa](https://github.com/crimx/ext-saladict/commit/78ee6aa))
* remove style loader on development ([e4bd588](https://github.com/crimx/ext-saladict/commit/e4bd588))
* rename jsonp function ([5d4941c](https://github.com/crimx/ext-saladict/commit/5d4941c))
* split webpack chunks ([ad90c96](https://github.com/crimx/ext-saladict/commit/ad90c96))
* update build system to neutrino and babel-ts ([b3b05c3](https://github.com/crimx/ext-saladict/commit/b3b05c3))


### Features

* **panel:** add fancy scrollbar ([4be6ac1](https://github.com/crimx/ext-saladict/commit/4be6ac1))
* **popup:** add options for opening standalone panel [#470](https://github.com/crimx/ext-saladict/issues/470) ([2f0be7e](https://github.com/crimx/ext-saladict/commit/2f0be7e))
* **profile:** add nihongo profile ([285b08b](https://github.com/crimx/ext-saladict/commit/285b08b))
* add dark mode ([a9c9407](https://github.com/crimx/ext-saladict/commit/a9c9407))
* add shadow portal ([3d3e025](https://github.com/crimx/ext-saladict/commit/3d3e025))


### Tests

* update browser api specs ([768ce07](https://github.com/crimx/ext-saladict/commit/768ce07))
* update mocks ([cefd766](https://github.com/crimx/ext-saladict/commit/cefd766))
* **dicts:** add bing mock requests ([641d9db](https://github.com/crimx/ext-saladict/commit/641d9db))
* **dicts:** remove mock text ([3d57c20](https://github.com/crimx/ext-saladict/commit/3d57c20))
* **dicts:** udapte googledict html ([c5c6b80](https://github.com/crimx/ext-saladict/commit/c5c6b80))
* **storybook:** update stories ([780fade](https://github.com/crimx/ext-saladict/commit/780fade))
* added jest ([99484c7](https://github.com/crimx/ext-saladict/commit/99484c7))
* clean old test ([074f058](https://github.com/crimx/ext-saladict/commit/074f058))
* refactor background ([938aeea](https://github.com/crimx/ext-saladict/commit/938aeea))
* **storybook:** add dictionaries stories ([0714aed](https://github.com/crimx/ext-saladict/commit/0714aed))


### BREAKING CHANGES

* No compatible with the old build system

### [6.33.7](https://github.com/crimx/ext-saladict/compare/v6.33.6...v6.33.7) (2019-09-13)



### [6.33.6](https://github.com/crimx/ext-saladict/compare/v6.33.5...v6.33.6) (2019-09-12)


### Bug Fixes

* fit the outdated typings ([f019572](https://github.com/crimx/ext-saladict/commit/f019572))
* update dicts ([4492cd0](https://github.com/crimx/ext-saladict/commit/4492cd0))


### [6.33.5](https://github.com/crimx/ext-saladict/compare/v6.33.4...v6.33.5) (2019-08-11)


### Bug Fixes

* change the checksums of panel.css ([e2ed394](https://github.com/crimx/ext-saladict/commit/e2ed394))



### [6.33.4](https://github.com/crimx/ext-saladict/compare/v6.33.3...v6.33.4) (2019-08-09)


### Bug Fixes

* **manifest:** fix chrome 67 bug ([bca3b56](https://github.com/crimx/ext-saladict/commit/bca3b56))



### [6.33.3](https://github.com/crimx/ext-saladict/compare/v6.33.2...v6.33.3) (2019-08-08)


### Bug Fixes

* **manifest:** remvoe update url ([f83a485](https://github.com/crimx/ext-saladict/commit/f83a485))


<a name="6.33.2"></a>
## [6.33.2](https://github.com/crimx/ext-saladict/compare/v6.33.1...v6.33.2) (2019-06-27)



<a name="6.33.1"></a>
## [6.33.1](https://github.com/crimx/ext-saladict/compare/v6.33.0...v6.33.1) (2019-06-15)


### Bug Fixes

* **dicts:** https audio ([d8d569f](https://github.com/crimx/ext-saladict/commit/d8d569f))



<a name="6.33.0"></a>
# [6.33.0](https://github.com/crimx/ext-saladict/compare/v6.32.0...v6.33.0) (2019-06-12)


### Bug Fixes

* **dicts:** baidu options mixed with google ([239527e](https://github.com/crimx/ext-saladict/commit/239527e))
* **selection:** context extraction ([ec7421d](https://github.com/crimx/ext-saladict/commit/ec7421d))


### Features

* **dicts:** add weblio ejje ([5b01e1e](https://github.com/crimx/ext-saladict/commit/5b01e1e))



<a name="6.32.0"></a>
# [6.32.0](https://github.com/crimx/ext-saladict/compare/v6.31.1...v6.32.0) (2019-05-31)


### Bug Fixes

* same origin iframe ([39bacf9](https://github.com/crimx/ext-saladict/commit/39bacf9)), closes [#373](https://github.com/crimx/ext-saladict/issues/373)
* **dicts:** update zdic ([ebef2ce](https://github.com/crimx/ext-saladict/commit/ebef2ce))
* **options:** styles ([50cc464](https://github.com/crimx/ext-saladict/commit/50cc464))
* assgin timeout ticket ([23f85c5](https://github.com/crimx/ext-saladict/commit/23f85c5))
* correct popup page id ([45db00b](https://github.com/crimx/ext-saladict/commit/45db00b))
* ignore esc key on standalone panel ([1970556](https://github.com/crimx/ext-saladict/commit/1970556))


### Features

* add audio control ([6df1682](https://github.com/crimx/ext-saladict/commit/6df1682))
* add soundtouch ([ca7e7f8](https://github.com/crimx/ext-saladict/commit/ca7e7f8))



<a name="6.31.1"></a>
## [6.31.1](https://github.com/crimx/ext-saladict/compare/v6.31.0...v6.31.1) (2019-05-25)


### Bug Fixes

* **dicts:** multiline result ([b17e915](https://github.com/crimx/ext-saladict/commit/b17e915))



<a name="6.31.0"></a>
# [6.31.0](https://github.com/crimx/ext-saladict/compare/v6.30.0...v6.31.0) (2019-05-24)


### Bug Fixes

* **dicts:** caiyun options ([3efae72](https://github.com/crimx/ext-saladict/commit/3efae72))
* update typings ([a3074e0](https://github.com/crimx/ext-saladict/commit/a3074e0))
* **options:** use short title to prevent overflow ([52fb802](https://github.com/crimx/ext-saladict/commit/52fb802))


### Features

* **dicts:** add caiyun ([92ad971](https://github.com/crimx/ext-saladict/commit/92ad971))
* **dicts:** add tencent translate ([46657ea](https://github.com/crimx/ext-saladict/commit/46657ea))



<a name="6.30.0"></a>
# [6.30.0](https://github.com/crimx/ext-saladict/compare/v6.29.0...v6.30.0) (2019-05-11)


### Bug Fixes

* **sync:** replace settimeout with alarms ([05f1260](https://github.com/crimx/ext-saladict/commit/05f1260)), closes [#361](https://github.com/crimx/ext-saladict/issues/361)
* check empty word fields ([60f8066](https://github.com/crimx/ext-saladict/commit/60f8066)), closes [#363](https://github.com/crimx/ext-saladict/issues/363)
* typo ([8b0f3ff](https://github.com/crimx/ext-saladict/commit/8b0f3ff))
* **dicts:** get correct lang list on consecutive searches ([4ad4dcf](https://github.com/crimx/ext-saladict/commit/4ad4dcf)), closes [#360](https://github.com/crimx/ext-saladict/issues/360)


### Features

* **dicts:** add jukuu ([a4775fd](https://github.com/crimx/ext-saladict/commit/a4775fd))



<a name="6.29.0"></a>
# [6.29.0](https://github.com/crimx/ext-saladict/compare/v6.28.1...v6.29.0) (2019-05-02)


### Bug Fixes

* **panel:** correct history forward btn ([ee1d4f6](https://github.com/crimx/ext-saladict/commit/ee1d4f6)), closes [#349](https://github.com/crimx/ext-saladict/issues/349)
* add z-index to google page translate ([f59cc57](https://github.com/crimx/ext-saladict/commit/f59cc57))


### Features

* **dicts:** add cnki ([2743cac](https://github.com/crimx/ext-saladict/commit/2743cac)), closes [#336](https://github.com/crimx/ext-saladict/issues/336)
* add comp EntryBox ([fdd71dd](https://github.com/crimx/ext-saladict/commit/fdd71dd))



<a name="6.28.1"></a>
## [6.28.1](https://github.com/crimx/ext-saladict/compare/v6.28.0...v6.28.1) (2019-04-17)


### Bug Fixes

* add z-index to google page translate elements ([38b08e5](https://github.com/crimx/ext-saladict/commit/38b08e5))



<a name="6.28.0"></a>
# [6.28.0](https://github.com/crimx/ext-saladict/compare/v6.27.8...v6.28.0) (2019-04-17)


### Features

* add standalone sidebar layout ([6f4c5b8](https://github.com/crimx/ext-saladict/commit/6f4c5b8))



<a name="6.27.8"></a>
## [6.27.8](https://github.com/crimx/ext-saladict/compare/v6.27.7...v6.27.8) (2019-03-31)


### Bug Fixes

* **options:** correct import and export options ([cbf2921](https://github.com/crimx/ext-saladict/commit/cbf2921))



<a name="6.27.7"></a>
## [6.27.7](https://github.com/crimx/ext-saladict/compare/v6.27.6...v6.27.7) (2019-03-27)


### Bug Fixes

* **panel:** proper update dict styles ([264c731](https://github.com/crimx/ext-saladict/commit/264c731)), closes [#331](https://github.com/crimx/ext-saladict/issues/331)



<a name="6.27.6"></a>
## [6.27.6](https://github.com/crimx/ext-saladict/compare/v6.27.5...v6.27.6) (2019-03-27)


### Bug Fixes

* **panel:** correct dict style update ([81a1d08](https://github.com/crimx/ext-saladict/commit/81a1d08))



<a name="6.27.5"></a>
## [6.27.5](https://github.com/crimx/ext-saladict/compare/v6.27.4...v6.27.5) (2019-03-24)


### Bug Fixes

* **sync:** only sync on notebook changes ([90d4183](https://github.com/crimx/ext-saladict/commit/90d4183))



<a name="6.27.4"></a>
## [6.27.4](https://github.com/crimx/ext-saladict/compare/v6.27.3...v6.27.4) (2019-03-23)


### Bug Fixes

* **panel:** frame head typos ([94a055f](https://github.com/crimx/ext-saladict/commit/94a055f))
* **sync:** proper trun off shanbay ([af93ba0](https://github.com/crimx/ext-saladict/commit/af93ba0))



<a name="6.27.3"></a>
## [6.27.3](https://github.com/crimx/ext-saladict/compare/v6.27.2...v6.27.3) (2019-03-19)


### Bug Fixes

* **dicts:** update sogou token ([570dc90](https://github.com/crimx/ext-saladict/commit/570dc90))



<a name="6.27.2"></a>
## [6.27.2](https://github.com/crimx/ext-saladict/compare/v6.27.1...v6.27.2) (2019-03-18)


### Bug Fixes

* fix google translate ([d8715d1](https://github.com/crimx/ext-saladict/commit/d8715d1))
* **dicts:** disable passive wheel events on lastest Chrome ([9e8c3f0](https://github.com/crimx/ext-saladict/commit/9e8c3f0))



<a name="6.27.1"></a>
## [6.27.1](https://github.com/crimx/ext-saladict/compare/v6.27.0...v6.27.1) (2019-03-17)


### Bug Fixes

* **manifest:** firefox incognito mode ([58b946f](https://github.com/crimx/ext-saladict/commit/58b946f))



<a name="6.27.0"></a>
# [6.27.0](https://github.com/crimx/ext-saladict/compare/v6.26.0...v6.27.0) (2019-03-17)


### Bug Fixes

* compress data ([3795836](https://github.com/crimx/ext-saladict/commit/3795836))
* **dicts:** fix shanbay typing warning ([99caa99](https://github.com/crimx/ext-saladict/commit/99caa99))
* **dicts:** prevent in-panel search ([f88b960](https://github.com/crimx/ext-saladict/commit/f88b960))
* **dicts:** remove float elements ([143b258](https://github.com/crimx/ext-saladict/commit/143b258))
* **dicts:** typings ([bafe61c](https://github.com/crimx/ext-saladict/commit/bafe61c))
* **manifest:** load pdf viewer under incognito mode ([5d57b25](https://github.com/crimx/ext-saladict/commit/5d57b25))
* **menus:** prevent items being removed in incognito mode ([a380980](https://github.com/crimx/ext-saladict/commit/a380980))
* **panel:** disable fav icon on options page ([c616149](https://github.com/crimx/ext-saladict/commit/c616149))
* typings ([7f382a2](https://github.com/crimx/ext-saladict/commit/7f382a2))
* **panel:** center panel vertically when word editor shows up ([c31b5fa](https://github.com/crimx/ext-saladict/commit/c31b5fa)), closes [#315](https://github.com/crimx/ext-saladict/issues/315)
* **panel:** max z-index for dict panel ([51b60d5](https://github.com/crimx/ext-saladict/commit/51b60d5)), closes [#316](https://github.com/crimx/ext-saladict/issues/316)
* **sync:** duration ([4785a71](https://github.com/crimx/ext-saladict/commit/4785a71))


### Features

* **dicts:** add shanbay dictionary ([95ee0d5](https://github.com/crimx/ext-saladict/commit/95ee0d5))
* **panel:** add custom css ([4c58886](https://github.com/crimx/ext-saladict/commit/4c58886))
* **sync:** add shanbay ([a7389d5](https://github.com/crimx/ext-saladict/commit/a7389d5))


### Performance Improvements

* cache lang checks ([5e3034e](https://github.com/crimx/ext-saladict/commit/5e3034e))



<a name="6.26.0"></a>
# [6.26.0](https://github.com/crimx/ext-saladict/compare/v6.25.1...v6.26.0) (2019-03-09)


### Bug Fixes

* **dicts:** add mp3 playing and fixing styles ([aefd2b1](https://github.com/crimx/ext-saladict/commit/aefd2b1))
* **options:** change wording close [#314](https://github.com/crimx/ext-saladict/issues/314) ([17aa162](https://github.com/crimx/ext-saladict/commit/17aa162))
* **selection:** match frames ([c923ce8](https://github.com/crimx/ext-saladict/commit/c923ce8))


### Features

* **menus:** google page translation ([a023074](https://github.com/crimx/ext-saladict/commit/a023074))


### Performance Improvements

* **panel:** prevent flickering when switching profiles ([c0bc97f](https://github.com/crimx/ext-saladict/commit/c0bc97f))



<a name="6.25.1"></a>
## [6.25.1](https://github.com/crimx/ext-saladict/compare/v6.25.0...v6.25.1) (2019-03-04)


### Bug Fixes

* firefox style error ([8256e63](https://github.com/crimx/ext-saladict/commit/8256e63))
* **dicts:** omit cookies ([3b6d1a8](https://github.com/crimx/ext-saladict/commit/3b6d1a8)), closes [#312](https://github.com/crimx/ext-saladict/issues/312)
* correct lang selection ([86add32](https://github.com/crimx/ext-saladict/commit/86add32))



<a name="6.25.0"></a>
# [6.25.0](https://github.com/crimx/ext-saladict/compare/v6.24.4...v6.25.0) (2019-03-02)


### Bug Fixes

* type error ([75d93d9](https://github.com/crimx/ext-saladict/commit/75d93d9))
* **dicts:** update hjdict korean page ([66c7341](https://github.com/crimx/ext-saladict/commit/66c7341))
* **options:** popup options ([5701525](https://github.com/crimx/ext-saladict/commit/5701525))
* **options:** styling ([dca805f](https://github.com/crimx/ext-saladict/commit/dca805f))
* **options:** wording ([087102a](https://github.com/crimx/ext-saladict/commit/087102a))
* **panel:** prevent drag event losing ([05dbaec](https://github.com/crimx/ext-saladict/commit/05dbaec))
* better korean rendering ([e13b51e](https://github.com/crimx/ext-saladict/commit/e13b51e))


### Features

* **dicts:** add dict naver ([cef45b4](https://github.com/crimx/ext-saladict/commit/cef45b4))


### Performance Improvements

* **panel:** faster style loading ([e2757af](https://github.com/crimx/ext-saladict/commit/e2757af))
* **panel:** remove extra update for auto-pasting ([2f7182b](https://github.com/crimx/ext-saladict/commit/2f7182b))



<a name="6.24.4"></a>
## [6.24.4](https://github.com/crimx/ext-saladict/compare/v6.24.3...v6.24.4) (2019-02-17)


### Bug Fixes

* **dicts:** update sogou token ([82b18cf](https://github.com/crimx/ext-saladict/commit/82b18cf))



<a name="6.24.3"></a>
## [6.24.3](https://github.com/crimx/ext-saladict/compare/v6.24.2...v6.24.3) (2019-02-13)


### Bug Fixes

* csp ([7d8790d](https://github.com/crimx/ext-saladict/commit/7d8790d))
* fix analytics ([adebbd3](https://github.com/crimx/ext-saladict/commit/adebbd3))



<a name="6.24.2"></a>
## [6.24.2](https://github.com/crimx/ext-saladict/compare/v6.24.1...v6.24.2) (2019-02-13)


### Bug Fixes

* **panel:** fix changing page title ([1fe0acc](https://github.com/crimx/ext-saladict/commit/1fe0acc))
* **panel:** fix fav icon ([5f0433f](https://github.com/crimx/ext-saladict/commit/5f0433f))



<a name="6.24.1"></a>
## [6.24.1](https://github.com/crimx/ext-saladict/compare/v6.24.0...v6.24.1) (2019-02-13)


### Bug Fixes

* **background:** proper init ([9babdef](https://github.com/crimx/ext-saladict/commit/9babdef))



<a name="6.24.0"></a>
# [6.24.0](https://github.com/crimx/ext-saladict/compare/v6.23.1...v6.24.0) (2019-02-12)


### Bug Fixes

* **selection:** fixed [#296](https://github.com/crimx/ext-saladict/issues/296) ([1f9b6a6](https://github.com/crimx/ext-saladict/commit/1f9b6a6))
* fix typo ([129e863](https://github.com/crimx/ext-saladict/commit/129e863))
* **options:** add syncConfig ([51a9e57](https://github.com/crimx/ext-saladict/commit/51a9e57))


### Features

* **config:** add baidu to ctxTrans ([a2c1fda](https://github.com/crimx/ext-saladict/commit/a2c1fda))
* **dicts:** add baidu ([a9fecee](https://github.com/crimx/ext-saladict/commit/a9fecee))
* add analytics ([48582bd](https://github.com/crimx/ext-saladict/commit/48582bd))



<a name="6.23.1"></a>
## [6.23.1](https://github.com/crimx/ext-saladict/compare/v6.23.0...v6.23.1) (2019-01-28)


### Bug Fixes

* **options:** fix reset related errors ([55654e0](https://github.com/crimx/ext-saladict/commit/55654e0))
* **options:** wording ([8a47354](https://github.com/crimx/ext-saladict/commit/8a47354))
* **panel:** correct init selection ([b4a13eb](https://github.com/crimx/ext-saladict/commit/b4a13eb))



<a name="6.23.0"></a>
# [6.23.0](https://github.com/crimx/ext-saladict/compare/v6.22.8...v6.23.0) (2019-01-24)


### Bug Fixes

* **panel:** open notebook on right click ([0099024](https://github.com/crimx/ext-saladict/commit/0099024))
* close [#289](https://github.com/crimx/ext-saladict/issues/289) ([1615794](https://github.com/crimx/ext-saladict/commit/1615794))
* **options:** add description ([deca4cb](https://github.com/crimx/ext-saladict/commit/deca4cb))
* **options:** add valuePropName for switch ([8574a30](https://github.com/crimx/ext-saladict/commit/8574a30))
* **options:** close modal ([b241d8b](https://github.com/crimx/ext-saladict/commit/b241d8b))
* **options:** fix holding toggling ([5f7cdfe](https://github.com/crimx/ext-saladict/commit/5f7cdfe))
* **options:** get profile id list on init ([114ccf0](https://github.com/crimx/ext-saladict/commit/114ccf0))
* **options:** keep modal hide animation ([18ce805](https://github.com/crimx/ext-saladict/commit/18ce805))
* **options:** remove unused ([0c6ea6d](https://github.com/crimx/ext-saladict/commit/0c6ea6d))
* **popup:** fix popup flickering ([90b7d72](https://github.com/crimx/ext-saladict/commit/90b7d72))
* **selection:** extract sentence head ([d5649e0](https://github.com/crimx/ext-saladict/commit/d5649e0)), closes [#287](https://github.com/crimx/ext-saladict/issues/287)
* disable warning on dev ([2abc24a](https://github.com/crimx/ext-saladict/commit/2abc24a))
* fix config typing ([d164efb](https://github.com/crimx/ext-saladict/commit/d164efb))
* fix type error ([3db0b88](https://github.com/crimx/ext-saladict/commit/3db0b88))
* **options:** update active profile name on init ([83cadf3](https://github.com/crimx/ext-saladict/commit/83cadf3))
* remove activeProfileID when reset ([bbd5f01](https://github.com/crimx/ext-saladict/commit/bbd5f01))
* **options:** replace p elements with lis ([ed42ccb](https://github.com/crimx/ext-saladict/commit/ed42ccb))
* **profiles:** fix addActiveProfileListener ([2c67642](https://github.com/crimx/ext-saladict/commit/2c67642))
* langcode comparison ([4dade9b](https://github.com/crimx/ext-saladict/commit/4dade9b))


### Features

* **content:** add salad bowl clicking ([e6834af](https://github.com/crimx/ext-saladict/commit/e6834af))
* **popup:** add browser action behaviors ([6672a7a](https://github.com/crimx/ext-saladict/commit/6672a7a)), closes [#280](https://github.com/crimx/ext-saladict/issues/280)
* add context translate engines config ([52e390b](https://github.com/crimx/ext-saladict/commit/52e390b))



<a name="6.22.8"></a>
## [6.22.8](https://github.com/crimx/ext-saladict/compare/v6.22.7...v6.22.8) (2019-01-07)


### Bug Fixes

* blacklist stackedit.io ([775298d](https://github.com/crimx/ext-saladict/commit/775298d)), closes [#277](https://github.com/crimx/ext-saladict/issues/277)
* encode uri ([6098e34](https://github.com/crimx/ext-saladict/commit/6098e34))
* ignore &[#8203](https://github.com/crimx/ext-saladict/issues/8203); ([156275b](https://github.com/crimx/ext-saladict/commit/156275b)), closes [#274](https://github.com/crimx/ext-saladict/issues/274)


### Performance Improvements

* faster matching sentence head ([3fa2fb6](https://github.com/crimx/ext-saladict/commit/3fa2fb6)), closes [#274](https://github.com/crimx/ext-saladict/issues/274)



<a name="6.22.7"></a>
## [6.22.7](https://github.com/crimx/ext-saladict/compare/v6.22.6...v6.22.7) (2018-12-31)


### Bug Fixes

* better pdf context menu ([e7ada83](https://github.com/crimx/ext-saladict/commit/e7ada83))
* keep empty selected dicts ([acf3fb3](https://github.com/crimx/ext-saladict/commit/acf3fb3))



<a name="6.22.6"></a>
## [6.22.6](https://github.com/crimx/ext-saladict/compare/v6.22.5...v6.22.6) (2018-12-23)


### Bug Fixes

* fix pdf fetching ([c79fc89](https://github.com/crimx/ext-saladict/commit/c79fc89))



<a name="6.22.5"></a>
## [6.22.5](https://github.com/crimx/ext-saladict/compare/v6.22.4...v6.22.5) (2018-12-21)


### Bug Fixes

* fix google dict image src error ([682ae16](https://github.com/crimx/ext-saladict/commit/682ae16))



<a name="6.22.4"></a>
## [6.22.4](https://github.com/crimx/ext-saladict/compare/v6.22.3...v6.22.4) (2018-12-21)



<a name="6.22.3"></a>
## [6.22.3](https://github.com/crimx/ext-saladict/compare/v6.22.2...v6.22.3) (2018-12-20)


### Bug Fixes

* **dicts:** extract cambridge plurals ([2124c17](https://github.com/crimx/ext-saladict/commit/2124c17))
* **dicts:** update cambridge parser Closes [#266](https://github.com/crimx/ext-saladict/issues/266) ([b996c87](https://github.com/crimx/ext-saladict/commit/b996c87))



<a name="6.22.2"></a>
## [6.22.2](https://github.com/crimx/ext-saladict/compare/v6.22.1...v6.22.2) (2018-12-14)


### Bug Fixes

* **dicts:** update sogou api ([22f4d13](https://github.com/crimx/ext-saladict/commit/22f4d13))



<a name="6.22.1"></a>
## [6.22.1](https://github.com/crimx/ext-saladict/compare/v6.22.0...v6.22.1) (2018-12-10)


### Bug Fixes

* **dicts:** fix hjdict cookies ([b89618f](https://github.com/crimx/ext-saladict/commit/b89618f))
* **dicts:** use xhr to avoid Origin header ([36ffb4c](https://github.com/crimx/ext-saladict/commit/36ffb4c)), closes [#259](https://github.com/crimx/ext-saladict/issues/259)



<a name="6.22.0"></a>
# [6.22.0](https://github.com/crimx/ext-saladict/compare/v6.21.2...v6.22.0) (2018-12-04)


### Bug Fixes

* generate styles for all selected dicts ([1de0599](https://github.com/crimx/ext-saladict/commit/1de0599))
* highlight window and tab is exist ([840c085](https://github.com/crimx/ext-saladict/commit/840c085)), closes [#251](https://github.com/crimx/ext-saladict/issues/251)
* **dicts:** add id when searching ([246c9af](https://github.com/crimx/ext-saladict/commit/246c9af))
* inject panel to every page on install ([f108f2e](https://github.com/crimx/ext-saladict/commit/f108f2e))
* **manifest:** make dicts styles web accessible ([2bc0dff](https://github.com/crimx/ext-saladict/commit/2bc0dff))


### Features

* **dicts:** add dict Hjdict ([76b8210](https://github.com/crimx/ext-saladict/commit/76b8210)), closes [#252](https://github.com/crimx/ext-saladict/issues/252)
* **helpers:** add lang check ([5375f67](https://github.com/crimx/ext-saladict/commit/5375f67))


### Performance Improvements

* **dicts:** only load necessary styles ([e15fbdd](https://github.com/crimx/ext-saladict/commit/e15fbdd))



<a name="6.21.2"></a>
## [6.21.2](https://github.com/crimx/ext-saladict/compare/v6.21.1...v6.21.2) (2018-11-28)


### Bug Fixes

* **dicts:** encode sogou ([cd2cbc5](https://github.com/crimx/ext-saladict/commit/cd2cbc5))



<a name="6.21.1"></a>
## [6.21.1](https://github.com/crimx/ext-saladict/compare/v6.21.0...v6.21.1) (2018-11-26)


### Bug Fixes

* merge config ([791b7df](https://github.com/crimx/ext-saladict/commit/791b7df))



<a name="6.21.0"></a>
# [6.21.0](https://github.com/crimx/ext-saladict/compare/v6.20.2...v6.21.0) (2018-11-25)


### Bug Fixes

* download exported wordpage files on Firefox ([aaba271](https://github.com/crimx/ext-saladict/commit/aaba271))
* **dicts:** sogou api ([bdd0bb5](https://github.com/crimx/ext-saladict/commit/bdd0bb5))
* **helpers:** remove Chs chars from Korean matching ([1daed3c](https://github.com/crimx/ext-saladict/commit/1daed3c)), closes [#249](https://github.com/crimx/ext-saladict/issues/249)
* remove unused ([151bfb5](https://github.com/crimx/ext-saladict/commit/151bfb5))


### Features

* **dict:** add dict wikipedia ([603c558](https://github.com/crimx/ext-saladict/commit/603c558))



<a name="6.20.2"></a>
## [6.20.2](https://github.com/crimx/ext-saladict/compare/v6.20.1...v6.20.2) (2018-11-09)


### Bug Fixes

* **content:** exit after deleting word ([af34a37](https://github.com/crimx/ext-saladict/commit/af34a37)), closes [#245](https://github.com/crimx/ext-saladict/issues/245)



<a name="6.20.1"></a>
## [6.20.1](https://github.com/crimx/ext-saladict/compare/v6.20.0...v6.20.1) (2018-11-03)


### Bug Fixes

* suggests panel ([8f4e13d](https://github.com/crimx/ext-saladict/commit/8f4e13d))



<a name="6.20.0"></a>
# [6.20.0](https://github.com/crimx/ext-saladict/compare/v6.19.0...v6.20.0) (2018-11-03)


### Bug Fixes

* **content:** search context when jumping from popup to wordpage ([c1703ef](https://github.com/crimx/ext-saladict/commit/c1703ef))
* fix trans component ([0711058](https://github.com/crimx/ext-saladict/commit/0711058))
* **dicts:** remove trimming ([44f1fc4](https://github.com/crimx/ext-saladict/commit/44f1fc4))
* **panel:** fix suggests panel logic ([dff562d](https://github.com/crimx/ext-saladict/commit/dff562d))


### Features

* **dicts:** add options to remove linebreaks on PDF ([8b72b69](https://github.com/crimx/ext-saladict/commit/8b72b69))
* add search suggests ([f1f458b](https://github.com/crimx/ext-saladict/commit/f1f458b))



<a name="6.19.0"></a>
# [6.19.0](https://github.com/crimx/ext-saladict/compare/v6.18.1...v6.19.0) (2018-11-01)


### Bug Fixes

* **configs:** new value could be empty when deleting ([5a5fad5](https://github.com/crimx/ext-saladict/commit/5a5fad5))
* **dicts:** trim text ([5dac1e7](https://github.com/crimx/ext-saladict/commit/5dac1e7))
* **helpers:** ignore irrelevant events ([72aa11a](https://github.com/crimx/ext-saladict/commit/72aa11a))
* **sync:** correct interval repeat ([0c7b607](https://github.com/crimx/ext-saladict/commit/0c7b607))
* **wordpage:** reset selected rows on full fetch ([9f0f42e](https://github.com/crimx/ext-saladict/commit/9f0f42e))


### Features

* **background:** add badge text ([8477f65](https://github.com/crimx/ext-saladict/commit/8477f65))
* **helpers:** add webdav sync service ([64df7c3](https://github.com/crimx/ext-saladict/commit/64df7c3))
* **sync:** add sync options ([73e4ce6](https://github.com/crimx/ext-saladict/commit/73e4ce6))
* add shift for instant search ([20a942a](https://github.com/crimx/ext-saladict/commit/20a942a)), closes [#232](https://github.com/crimx/ext-saladict/issues/232)



<a name="6.18.1"></a>
## [6.18.1](https://github.com/crimx/ext-saladict/compare/v6.18.0...v6.18.1) (2018-10-17)



<a name="6.18.0"></a>
# [6.18.0](https://github.com/crimx/ext-saladict/compare/v6.17.1...v6.18.0) (2018-10-16)


### Bug Fixes

* **content:** fix triple ctrl switch ([d1dcdeb](https://github.com/crimx/ext-saladict/commit/d1dcdeb)), closes [#222](https://github.com/crimx/ext-saladict/issues/222)


### Features

* **content:** add more keys for holding mode ([bda8c07](https://github.com/crimx/ext-saladict/commit/bda8c07)), closes [#221](https://github.com/crimx/ext-saladict/issues/221)



<a name="6.17.1"></a>
## [6.17.1](https://github.com/crimx/ext-saladict/compare/v6.17.0...v6.17.1) (2018-10-12)


### Bug Fixes

* **panel:** fix panel not showing if animation is off ([a533f59](https://github.com/crimx/ext-saladict/commit/a533f59))
* **panel:** fix search text loading on standalone panel ([828e315](https://github.com/crimx/ext-saladict/commit/828e315))



<a name="6.17.0"></a>
# [6.17.0](https://github.com/crimx/ext-saladict/compare/v6.16.1...v6.17.0) (2018-10-11)


### Bug Fixes

* **background:** fix typing ([8cc0760](https://github.com/crimx/ext-saladict/commit/8cc0760))
* **dicts:** update google tk ([c36d15d](https://github.com/crimx/ext-saladict/commit/c36d15d)), closes [#212](https://github.com/crimx/ext-saladict/issues/212)
* **locales:** typo ([4934e7c](https://github.com/crimx/ext-saladict/commit/4934e7c))
* **panel:** only load on top frame ([c9a8bf7](https://github.com/crimx/ext-saladict/commit/c9a8bf7)), closes [#214](https://github.com/crimx/ext-saladict/issues/214)
* **panel:** prevent context menu on right click ([dd2b5ce](https://github.com/crimx/ext-saladict/commit/dd2b5ce))
* **selection:** input and textarea selection on Firefox ([dfa95f7](https://github.com/crimx/ext-saladict/commit/dfa95f7))


### Features

* **command:** add command for quick search panel ([dc34810](https://github.com/crimx/ext-saladict/commit/dc34810))
* **menu:** add google cn page translate ([f549fdc](https://github.com/crimx/ext-saladict/commit/f549fdc))
* **panel:** add quick search standalone panel ([2ff9fa2](https://github.com/crimx/ext-saladict/commit/2ff9fa2))



<a name="6.16.1"></a>
## [6.16.1](https://github.com/crimx/ext-saladict/compare/v6.16.0...v6.16.1) (2018-10-02)


### Bug Fixes

* **options:** support firefox export ([322ca3c](https://github.com/crimx/ext-saladict/commit/322ca3c)), closes [#210](https://github.com/crimx/ext-saladict/issues/210)



<a name="6.16.0"></a>
# [6.16.0](https://github.com/crimx/ext-saladict/compare/v6.15.4...v6.16.0) (2018-10-01)


### Features

* **dicts:** chs to chz ([c0cf11e](https://github.com/crimx/ext-saladict/commit/c0cf11e))



<a name="6.15.4"></a>
## [6.15.4](https://github.com/crimx/ext-saladict/compare/v6.15.3...v6.15.4) (2018-09-29)


### Bug Fixes

* **panel:** config not updating on init ([361c8ca](https://github.com/crimx/ext-saladict/commit/361c8ca)), closes [#209](https://github.com/crimx/ext-saladict/issues/209)
* **panel:** not selecting when panel is called by triple ctrl ([b34b84d](https://github.com/crimx/ext-saladict/commit/b34b84d)), closes [#193](https://github.com/crimx/ext-saladict/issues/193)



<a name="6.15.3"></a>
## [6.15.3](https://github.com/crimx/ext-saladict/compare/v6.15.2...v6.15.3) (2018-09-23)


### Bug Fixes

* **content:** fix salad bowl tomato on Firefox ([552f1ab](https://github.com/crimx/ext-saladict/commit/552f1ab))



<a name="6.15.2"></a>
## [6.15.2](https://github.com/crimx/ext-saladict/compare/v6.15.1...v6.15.2) (2018-09-23)


### Bug Fixes

* **panel:** dict info could be undefined ([388edc0](https://github.com/crimx/ext-saladict/commit/388edc0))



<a name="6.15.1"></a>
## [6.15.1](https://github.com/crimx/ext-saladict/compare/v6.15.0...v6.15.1) (2018-09-23)


### Bug Fixes

* **panel:** fix init config state mismatch ([06d7d5a](https://github.com/crimx/ext-saladict/commit/06d7d5a))
* **selection:** fix lang check for instant capture ([90aeb1b](https://github.com/crimx/ext-saladict/commit/90aeb1b))



<a name="6.15.0"></a>
# [6.15.0](https://github.com/crimx/ext-saladict/compare/v6.14.0...v6.15.0) (2018-09-16)


### Bug Fixes

* **panel:** fix line breaking in English ([4b76760](https://github.com/crimx/ext-saladict/commit/4b76760))
* **panel:** fix profile panel shows on hover ([4b96472](https://github.com/crimx/ext-saladict/commit/4b96472))
* **popup:** fix body width ([5212b6a](https://github.com/crimx/ext-saladict/commit/5212b6a))


### Features

* **dicts:** add lang selection for machine translations ([739e5ea](https://github.com/crimx/ext-saladict/commit/739e5ea))
* **panel:** enable searchText on dict result ([85ec153](https://github.com/crimx/ext-saladict/commit/85ec153))



<a name="6.14.0"></a>
# [6.14.0](https://github.com/crimx/ext-saladict/compare/v6.13.4...v6.14.0) (2018-09-11)


### Bug Fixes

* fix typings ([5678833](https://github.com/crimx/ext-saladict/commit/5678833))


### Features

* **components:** add dict weblio [#156](https://github.com/crimx/ext-saladict/issues/156) ([86bd514](https://github.com/crimx/ext-saladict/commit/86bd514))



<a name="6.13.4"></a>
## [6.13.4](https://github.com/crimx/ext-saladict/compare/v6.13.3...v6.13.4) (2018-09-06)


### Bug Fixes

* **panel:** fix focus losing on triple ctrl ([ff7a67b](https://github.com/crimx/ext-saladict/commit/ff7a67b)), closes [#193](https://github.com/crimx/ext-saladict/issues/193)



<a name="6.13.3"></a>
## [6.13.3](https://github.com/crimx/ext-saladict/compare/v6.13.2...v6.13.3) (2018-09-04)


### Bug Fixes

* **config:** fix quota bytes limit ([cfb7268](https://github.com/crimx/ext-saladict/commit/cfb7268))
* **panel:** fix mta box toggling on update ([9f9983f](https://github.com/crimx/ext-saladict/commit/9f9983f))



<a name="6.13.2"></a>
## [6.13.2](https://github.com/crimx/ext-saladict/compare/v6.13.1...v6.13.2) (2018-09-03)


### Bug Fixes

* **panel:** fix search box update on selection ([7f3a270](https://github.com/crimx/ext-saladict/commit/7f3a270)), closes [#197](https://github.com/crimx/ext-saladict/issues/197)



<a name="6.13.1"></a>
## [6.13.1](https://github.com/crimx/ext-saladict/compare/v6.13.0...v6.13.1) (2018-09-02)


### Bug Fixes

* **content:** fix popup init ([fc3cc85](https://github.com/crimx/ext-saladict/commit/fc3cc85))



<a name="6.13.0"></a>
# [6.13.0](https://github.com/crimx/ext-saladict/compare/v6.12.1...v6.13.0) (2018-09-02)


### Bug Fixes

* **config:** add met merge config ([74ae476](https://github.com/crimx/ext-saladict/commit/74ae476))
* **configs:** fix config not updating on init ([7d54aa0](https://github.com/crimx/ext-saladict/commit/7d54aa0))
* **dicts:** fix etymonline ([c5aeca2](https://github.com/crimx/ext-saladict/commit/c5aeca2))
* **helpers:** prevent profiles blow up ([a5b7d2f](https://github.com/crimx/ext-saladict/commit/a5b7d2f))
* **panel:** fix mta search box search text ([244a45c](https://github.com/crimx/ext-saladict/commit/244a45c))
* **panel:** fix typings ([f312ffe](https://github.com/crimx/ext-saladict/commit/f312ffe))
* **panel:** safety check ([23e06db](https://github.com/crimx/ext-saladict/commit/23e06db))


### Features

* **options:** add options for toggling multiline search box ([df4e241](https://github.com/crimx/ext-saladict/commit/df4e241))
* **panel:** add multiline search box ([7370fc5](https://github.com/crimx/ext-saladict/commit/7370fc5))



<a name="6.12.1"></a>
## [6.12.1](https://github.com/crimx/ext-saladict/compare/v6.12.0...v6.12.1) (2018-09-01)


### Bug Fixes

* **config:** fix quota bytes per item exceeds ([2a64195](https://github.com/crimx/ext-saladict/commit/2a64195))


### Features

* **options:** add profile adding ([22fe8e7](https://github.com/crimx/ext-saladict/commit/22fe8e7))



<a name="6.12.0"></a>
# [6.12.0](https://github.com/crimx/ext-saladict/compare/v6.11.0...v6.12.0) (2018-08-31)


### Bug Fixes

* **content:** correct config and selection listener order ([876b691](https://github.com/crimx/ext-saladict/commit/876b691))
* **content:** fix blank after new config ([ddc4953](https://github.com/crimx/ext-saladict/commit/ddc4953))
* **content:** hide config profile panel on options page ([a60ee25](https://github.com/crimx/ext-saladict/commit/a60ee25))
* **dicts:** fix camberidge audio ([f4c48b2](https://github.com/crimx/ext-saladict/commit/f4c48b2)), closes [#192](https://github.com/crimx/ext-saladict/issues/192)
* **helpers:** fix listener interface ([41133da](https://github.com/crimx/ext-saladict/commit/41133da))
* **panel:** add search box delay ([645797c](https://github.com/crimx/ext-saladict/commit/645797c))
* **panel:** fix search box selection delay ([a3ffe05](https://github.com/crimx/ext-saladict/commit/a3ffe05))
* **selection:** fix context matching line ending ([da80def](https://github.com/crimx/ext-saladict/commit/da80def))


### Features

* **config:** support multi-configs ([5d7660b](https://github.com/crimx/ext-saladict/commit/5d7660b))
* **content:** add never show button for word editor ([ef77e7c](https://github.com/crimx/ext-saladict/commit/ef77e7c))
* **content:** add UI for switching profile ([3507b45](https://github.com/crimx/ext-saladict/commit/3507b45))
* **helpers:** add config id list stream ([398e3fd](https://github.com/crimx/ext-saladict/commit/398e3fd))
* **options:** add config profile settings ([3825d74](https://github.com/crimx/ext-saladict/commit/3825d74))
* **options:** add profile operations ([c7a622c](https://github.com/crimx/ext-saladict/commit/c7a622c))



<a name="6.11.0"></a>
# [6.11.0](https://github.com/crimx/ext-saladict/compare/v6.10.2...v6.11.0) (2018-08-28)


### Bug Fixes

* **content:** fix typo ([ff6140a](https://github.com/crimx/ext-saladict/commit/ff6140a))
* **dicts:** fix typings ([2ea57d3](https://github.com/crimx/ext-saladict/commit/2ea57d3))


### Features

* **content:** auto-fill translation field ([efe95d2](https://github.com/crimx/ext-saladict/commit/efe95d2))
* **dicts:** add sogou translation ([3e11231](https://github.com/crimx/ext-saladict/commit/3e11231))
* **options:** add word of the day for options page ([251c119](https://github.com/crimx/ext-saladict/commit/251c119))



<a name="6.10.2"></a>
## [6.10.2](https://github.com/crimx/ext-saladict/compare/v6.10.1...v6.10.2) (2018-08-27)


### Bug Fixes

* **panel:** better search box focus ([fc16541](https://github.com/crimx/ext-saladict/commit/fc16541)), closes [#182](https://github.com/crimx/ext-saladict/issues/182)
* **panel:** fix typing ([4c706a7](https://github.com/crimx/ext-saladict/commit/4c706a7))
* **panel:** improve smoothness when panel shows up ([a3ee454](https://github.com/crimx/ext-saladict/commit/a3ee454))



<a name="6.10.1"></a>
## [6.10.1](https://github.com/crimx/ext-saladict/compare/v6.10.0...v6.10.1) (2018-08-27)


### Bug Fixes

* **dicts:** fix longman styles ([4dc74c4](https://github.com/crimx/ext-saladict/commit/4dc74c4))
* **locales:** typo ([f86f77e](https://github.com/crimx/ext-saladict/commit/f86f77e))



<a name="6.10.0"></a>
# [6.10.0](https://github.com/crimx/ext-saladict/compare/v6.9.0...v6.10.0) (2018-08-27)


### Features

* **background:** add pfd black and white list ([750a745](https://github.com/crimx/ext-saladict/commit/750a745))
* **dicts:** add google tl option ([489bdd9](https://github.com/crimx/ext-saladict/commit/489bdd9))
* **options:** dict options support select ([dcf6357](https://github.com/crimx/ext-saladict/commit/dcf6357))
* **panel:** add wordEditor deleteCards ([47f8f1b](https://github.com/crimx/ext-saladict/commit/47f8f1b))
* **panel:** improve fav word process ([b632a28](https://github.com/crimx/ext-saladict/commit/b632a28))
* **wordpage:** add page export/delete ([6ceb21a](https://github.com/crimx/ext-saladict/commit/6ceb21a))
* **wordpage:** add word count ([6667f53](https://github.com/crimx/ext-saladict/commit/6667f53))


### Performance Improvements

* **panel:** regression. remove search delay ([c65e53c](https://github.com/crimx/ext-saladict/commit/c65e53c))



<a name="6.9.0"></a>
# [6.9.0](https://github.com/crimx/ext-saladict/compare/v6.8.3...v6.9.0) (2018-08-04)


### Bug Fixes

* **panel:** patch internal panel css ([befe9ce](https://github.com/crimx/ext-saladict/commit/befe9ce))


### Features

* **dicts:** bing sentence highlight ([ed1b7c4](https://github.com/crimx/ext-saladict/commit/ed1b7c4))



<a name="6.8.3"></a>
## [6.8.3](https://github.com/crimx/ext-saladict/compare/v6.8.2...v6.8.3) (2018-07-27)


### Bug Fixes

* **dicts:** fix audio link ([8b7e140](https://github.com/crimx/ext-saladict/commit/8b7e140)), closes [#175](https://github.com/crimx/ext-saladict/issues/175)



<a name="6.8.2"></a>
## [6.8.2](https://github.com/crimx/ext-saladict/compare/v6.8.1...v6.8.2) (2018-07-26)


### Bug Fixes

* **panel:** triple ctrl auto search ([00a1381](https://github.com/crimx/ext-saladict/commit/00a1381)), closes [#174](https://github.com/crimx/ext-saladict/issues/174)



<a name="6.8.1"></a>
## [6.8.1](https://github.com/crimx/ext-saladict/compare/v6.8.0...v6.8.1) (2018-07-26)


### Bug Fixes

* **helpers:** remove chs chars from korean [#173](https://github.com/crimx/ext-saladict/issues/173) ([38f1dce](https://github.com/crimx/ext-saladict/commit/38f1dce))



<a name="6.8.0"></a>
# [6.8.0](https://github.com/crimx/ext-saladict/compare/v6.7.0...v6.8.0) (2018-07-26)


### Bug Fixes

* **selection:** correct word count ([6a28e3d](https://github.com/crimx/ext-saladict/commit/6a28e3d)), closes [#172](https://github.com/crimx/ext-saladict/issues/172)


### Features

* **panel:** open links in new tabs ([d40cf2a](https://github.com/crimx/ext-saladict/commit/d40cf2a))



<a name="6.7.0"></a>
# [6.7.0](https://github.com/crimx/ext-saladict/compare/v6.6.0...v6.7.0) (2018-07-26)


### Bug Fixes

* **dicts:** encode url ([0c0cd20](https://github.com/crimx/ext-saladict/commit/0c0cd20)), closes [#170](https://github.com/crimx/ext-saladict/issues/170)
* **options:** auto-search on options page ([39ed461](https://github.com/crimx/ext-saladict/commit/39ed461))
* **panel:** reset internal style ([3119084](https://github.com/crimx/ext-saladict/commit/3119084))
* **selection:** better ctrl detection ([9f0c6b6](https://github.com/crimx/ext-saladict/commit/9f0c6b6)), closes [#168](https://github.com/crimx/ext-saladict/issues/168)
* **selection:** better language detection ([c1f24e2](https://github.com/crimx/ext-saladict/commit/c1f24e2))


### Features

* **dicts:** add google tts ([5af7145](https://github.com/crimx/ext-saladict/commit/5af7145))
* **options:** add minor language options ([f269d0f](https://github.com/crimx/ext-saladict/commit/f269d0f))
* **selection:** minor lang selection ([8948f3c](https://github.com/crimx/ext-saladict/commit/8948f3c))



<a name="6.6.0"></a>
# [6.6.0](https://github.com/crimx/ext-saladict/compare/v6.5.1...v6.6.0) (2018-07-19)


### Bug Fixes

* **content:** fix new selection interface ([2bb8ada](https://github.com/crimx/ext-saladict/commit/2bb8ada))
* **selection:** ignore right click [#166](https://github.com/crimx/ext-saladict/issues/166) ([ee5b794](https://github.com/crimx/ext-saladict/commit/ee5b794))
* **selection:** ignore triple ctrl when panel is visible [#162](https://github.com/crimx/ext-saladict/issues/162) ([e0e3208](https://github.com/crimx/ext-saladict/commit/e0e3208))


### Features

* **selection:** add selection inside dict panel [#165](https://github.com/crimx/ext-saladict/issues/165) ([f8da4be](https://github.com/crimx/ext-saladict/commit/f8da4be))
* **selection:** support selection on internal pages ([226be86](https://github.com/crimx/ext-saladict/commit/226be86))


### Performance Improvements

* **dicts:** improve google translate stability ([edd5fa9](https://github.com/crimx/ext-saladict/commit/edd5fa9))



<a name="6.5.1"></a>
# [6.5.1](https://github.com/crimx/ext-saladict/compare/v6.1.0...v6.5.1) (2018-07-10)


### Bug Fixes

* **panel:** support span links ([32b4a3a](https://github.com/crimx/ext-saladict/commit/32b4a3a))



<a name="6.5.0"></a>
# [6.5.0](https://github.com/crimx/ext-saladict/compare/v6.4.1...v6.5.0) (2018-07-08)


### Bug Fixes

* **options:** missing files breaks CI build ([ae35a49](https://github.com/crimx/ext-saladict/commit/ae35a49))
* update ci ([ba3108e](https://github.com/crimx/ext-saladict/commit/ba3108e))
* update ci ([97e5201](https://github.com/crimx/ext-saladict/commit/97e5201))
* update ci ([7dd28a8](https://github.com/crimx/ext-saladict/commit/7dd28a8))
* **popup:** fix preloading selection on popup page ([5912183](https://github.com/crimx/ext-saladict/commit/5912183))


### Features

* **$browser:** longman dictionary's exmaples add speaker ([8601078](https://github.com/crimx/ext-saladict/commit/8601078))
* **$browser:** longman max level is 3 ([c9a4a80](https://github.com/crimx/ext-saladict/commit/c9a4a80))
* **context:** add context menus saladict search [#152](https://github.com/crimx/ext-saladict/issues/152) ([6125ca8](https://github.com/crimx/ext-saladict/commit/6125ca8))
* **dicts:** add google dict ([355740c](https://github.com/crimx/ext-saladict/commit/355740c)), closes [#145](https://github.com/crimx/ext-saladict/issues/145)
* **options:** add balck-white list [#155](https://github.com/crimx/ext-saladict/issues/155) ([a2c8d13](https://github.com/crimx/ext-saladict/commit/a2c8d13))
* **selection:** support Monaco editor ([edd0012](https://github.com/crimx/ext-saladict/commit/edd0012))



<a name="6.4.1"></a>
## [6.4.1](https://github.com/crimx/ext-saladict/compare/v6.4.0...v6.4.1) (2018-06-28)


### Bug Fixes

* **content:** fix dynamic document.body [#150](https://github.com/crimx/ext-saladict/issues/150) ([27f2787](https://github.com/crimx/ext-saladict/commit/27f2787))
* **manifest:** fix browser global conflict [#148](https://github.com/crimx/ext-saladict/issues/148) ([ca0d8a1](https://github.com/crimx/ext-saladict/commit/ca0d8a1))



<a name="6.4.0"></a>
# [6.4.0](https://github.com/crimx/ext-saladict/compare/v6.3.2...v6.4.0) (2018-06-17)


### Bug Fixes

* **background:** regression. mistakenly added new code ([f974c61](https://github.com/crimx/ext-saladict/commit/f974c61))
* **content:** prevent selection detection on word editor ([8cc86a8](https://github.com/crimx/ext-saladict/commit/8cc86a8))
* **content:** regression: use position ([b5d75d8](https://github.com/crimx/ext-saladict/commit/b5d75d8))
* **panel:** fix Firefox popup page delay bug ([c5a4d6d](https://github.com/crimx/ext-saladict/commit/c5a4d6d))
* **panel:** iframe occasionally flickering ([e89cd03](https://github.com/crimx/ext-saladict/commit/e89cd03))
* **selection:** range could be null ([3cc2ec2](https://github.com/crimx/ext-saladict/commit/3cc2ec2))
* **selection:** update context matching [#144](https://github.com/crimx/ext-saladict/issues/144) ([fa20ab7](https://github.com/crimx/ext-saladict/commit/fa20ab7))


### Features

* **background:** add page translations [#146](https://github.com/crimx/ext-saladict/issues/146) ([c5d6225](https://github.com/crimx/ext-saladict/commit/c5d6225))
* **background:** add shortcut for instant capture ([bc46a2f](https://github.com/crimx/ext-saladict/commit/bc46a2f))
* **content:** add query panel state ([c92a7d0](https://github.com/crimx/ext-saladict/commit/c92a7d0))
* **content:** broadcast store state ([d0a356f](https://github.com/crimx/ext-saladict/commit/d0a356f))
* **options:** add instant capture ([71955a4](https://github.com/crimx/ext-saladict/commit/71955a4))
* **popup:** add instant capture toggle ([32dcfdc](https://github.com/crimx/ext-saladict/commit/32dcfdc))
* **selection:** add cursor instant capture [#14](https://github.com/crimx/ext-saladict/issues/14) ([ef37346](https://github.com/crimx/ext-saladict/commit/ef37346))



<a name="6.3.2"></a>
## [6.3.2](https://github.com/crimx/ext-saladict/compare/v6.3.1...v6.3.2) (2018-06-13)


### Bug Fixes

* **popup:** qrcode hiding ([eec0d02](https://github.com/crimx/ext-saladict/commit/eec0d02))



<a name="6.3.1"></a>
## [6.3.1](https://github.com/crimx/ext-saladict/compare/v6.3.0...v6.3.1) (2018-06-13)


### Bug Fixes

* **config:** increase default word count ([a8d98c4](https://github.com/crimx/ext-saladict/commit/a8d98c4))
* **config:** lang code auto update ([cffa171](https://github.com/crimx/ext-saladict/commit/cffa171))
* **popup:** fix id ([830386a](https://github.com/crimx/ext-saladict/commit/830386a))



<a name="6.3.0"></a>
# [6.3.0](https://github.com/crimx/ext-saladict/compare/v6.2.2...v6.3.0) (2018-06-12)


### Bug Fixes

* **panel:** reset dict height ([f359205](https://github.com/crimx/ext-saladict/commit/f359205))


### Features

* **background:** add shortcuts [#141](https://github.com/crimx/ext-saladict/issues/141) ([76a35a2](https://github.com/crimx/ext-saladict/commit/76a35a2))
* **content:** add search history incognito mode ([8168c12](https://github.com/crimx/ext-saladict/commit/8168c12))
* **popup:** add active toggle ([3f1d115](https://github.com/crimx/ext-saladict/commit/3f1d115)), closes [#140](https://github.com/crimx/ext-saladict/issues/140)


### Performance Improvements

* **panel:** better animation ([8777470](https://github.com/crimx/ext-saladict/commit/8777470))



<a name="6.2.2"></a>
## [6.2.2](https://github.com/crimx/ext-saladict/compare/v6.2.1...v6.2.2) (2018-06-08)


### Bug Fixes

* **panel:** fix missing calculation on hiding [#135](https://github.com/crimx/ext-saladict/issues/135) ([bb5823e](https://github.com/crimx/ext-saladict/commit/bb5823e))



<a name="6.2.1"></a>
## [6.2.1](https://github.com/crimx/ext-saladict/compare/v6.2.0...v6.2.1) (2018-06-08)


### Features

* **config:** add sogou [#134](https://github.com/crimx/ext-saladict/issues/134) ([8833a69](https://github.com/crimx/ext-saladict/commit/8833a69))



<a name="6.2.0"></a>
# [6.2.0](https://github.com/crimx/ext-saladict/compare/v6.1.3...v6.2.0) (2018-06-07)


### Bug Fixes

* **content:** animation toggle on word editor ([a1c7efd](https://github.com/crimx/ext-saladict/commit/a1c7efd))
* **dicts:** hide sharing ([f1bd672](https://github.com/crimx/ext-saladict/commit/f1bd672))


### Features

* **dicts:** add google options ([9b4790d](https://github.com/crimx/ext-saladict/commit/9b4790d))
* **panel:** add double click search [#115](https://github.com/crimx/ext-saladict/issues/115) ([313ff16](https://github.com/crimx/ext-saladict/commit/313ff16))
* **panel:** selection word count [#129](https://github.com/crimx/ext-saladict/issues/129) ([a4eb1a1](https://github.com/crimx/ext-saladict/commit/a4eb1a1))


### Performance Improvements

* **content:** increase responsiveness ([b95f2ae](https://github.com/crimx/ext-saladict/commit/b95f2ae))



<a name="6.1.3"></a>
## [6.1.3](https://github.com/crimx/ext-saladict/compare/v6.1.2...v6.1.3) (2018-06-06)


### Bug Fixes

* **panel:** remove panel visibility delay [#132](https://github.com/crimx/ext-saladict/issues/132) ([305de64](https://github.com/crimx/ext-saladict/commit/305de64))



<a name="6.1.2"></a>
## [6.1.2](https://github.com/crimx/ext-saladict/compare/v6.1.1...v6.1.2) (2018-06-06)


### Bug Fixes

* **panel:** fix null pointer ([dc3a41e](https://github.com/crimx/ext-saladict/commit/dc3a41e)), closes [#130](https://github.com/crimx/ext-saladict/issues/130)



<a name="6.1.1"></a>
## [6.1.1](https://github.com/crimx/ext-saladict/compare/v6.1.0...v6.1.1) (2018-06-05)


### Bug Fixes

* **panel:** fix right click ([d06be31](https://github.com/crimx/ext-saladict/commit/d06be31))



<a name="6.1.0"></a>
# [6.1.0](https://github.com/crimx/ext-saladict/compare/v6.0.0...v6.1.0) (2018-06-05)


### Bug Fixes

* **panel:** fix auto focus [#124](https://github.com/crimx/ext-saladict/issues/124) ([4d03bda](https://github.com/crimx/ext-saladict/commit/4d03bda))
* **panel:** fix entering in options page and popup page ([298bbb1](https://github.com/crimx/ext-saladict/commit/298bbb1))
* **panel:** fix height calc ([148cd56](https://github.com/crimx/ext-saladict/commit/148cd56))
* **panel:** fix iframe flickering in Chrome [#124](https://github.com/crimx/ext-saladict/issues/124) [#113](https://github.com/crimx/ext-saladict/issues/113) [#119](https://github.com/crimx/ext-saladict/issues/119) ([922d8d4](https://github.com/crimx/ext-saladict/commit/922d8d4))
* **panel:** popup preload [#124](https://github.com/crimx/ext-saladict/issues/124) ([69aa7a8](https://github.com/crimx/ext-saladict/commit/69aa7a8))
* **panel:** remove animation ([55ef5fa](https://github.com/crimx/ext-saladict/commit/55ef5fa)), closes [#123](https://github.com/crimx/ext-saladict/issues/123)
* **selection:** always update last selection text ([c6aca15](https://github.com/crimx/ext-saladict/commit/c6aca15))
* **selection:** ctrl key detection [#124](https://github.com/crimx/ext-saladict/issues/124) [#122](https://github.com/crimx/ext-saladict/issues/122) [#114](https://github.com/crimx/ext-saladict/issues/114) ([a5893d2](https://github.com/crimx/ext-saladict/commit/a5893d2))


### Features

* **components:** explain export ([c6022c3](https://github.com/crimx/ext-saladict/commit/c6022c3))
* **config:** add toggle for word editor [#118](https://github.com/crimx/ext-saladict/issues/118) ([eb95680](https://github.com/crimx/ext-saladict/commit/eb95680))
* **content:** explain translations ([c6d9d50](https://github.com/crimx/ext-saladict/commit/c6d9d50)), closes [#117](https://github.com/crimx/ext-saladict/issues/117)



<a name="6.0.0"></a>
# [6.0.0](https://github.com/crimx/ext-saladict/compare/v5.31.7...v6.0.0) (2018-05-30)


### Bug Fixes

* **assets:** assets to static ([8dc5092](https://github.com/crimx/ext-saladict/commit/8dc5092))
* **background:** content script cannot catch rejections from bg ([29667a5](https://github.com/crimx/ext-saladict/commit/29667a5))
* **background:** context menus i18n init event ([25dbeef](https://github.com/crimx/ext-saladict/commit/25dbeef))
* **background:** fix typo ([6d7e25c](https://github.com/crimx/ext-saladict/commit/6d7e25c))
* **browser:** fix diffrenent removeListener api ([40c4721](https://github.com/crimx/ext-saladict/commit/40c4721))
* **browser:** fix webext polyfills ([ce11f10](https://github.com/crimx/ext-saladict/commit/ce11f10))
* **build:** fix fake env ([a1bf3ae](https://github.com/crimx/ext-saladict/commit/a1bf3ae))
* **components:** better keys for star rates ([6b50750](https://github.com/crimx/ext-saladict/commit/6b50750))
* **components:** fix Speaker svg dimension ([7d48654](https://github.com/crimx/ext-saladict/commit/7d48654))
* **components:** fix StarRates style ([1f65959](https://github.com/crimx/ext-saladict/commit/1f65959))
* **components:** stop setState when unmounted ([0d86b56](https://github.com/crimx/ext-saladict/commit/0d86b56))
* **config:** more test friendly ([a8e194f](https://github.com/crimx/ext-saladict/commit/a8e194f))
* **config:** replace the empty sting ([56937a9](https://github.com/crimx/ext-saladict/commit/56937a9))
* **config:** update config ([635608b](https://github.com/crimx/ext-saladict/commit/635608b))
* **content:** close on save & filter self ([e92a2f6](https://github.com/crimx/ext-saladict/commit/e92a2f6))
* **content:** delay injecting css ([a12e070](https://github.com/crimx/ext-saladict/commit/a12e070))
* **content:** fix close panel when pinned ([4771637](https://github.com/crimx/ext-saladict/commit/4771637))
* **content:** fix dict item height restore on search ([d5fbc78](https://github.com/crimx/ext-saladict/commit/d5fbc78))
* **content:** fix firefox !important bug ([73c162a](https://github.com/crimx/ext-saladict/commit/73c162a))
* **content:** fix firefox svg animation ([76f17cb](https://github.com/crimx/ext-saladict/commit/76f17cb))
* **content:** fix iframe flickering in Chrome ([9bab2af](https://github.com/crimx/ext-saladict/commit/9bab2af))
* **content:** fix init position since now use translate ([9ffb1ef](https://github.com/crimx/ext-saladict/commit/9ffb1ef))
* **content:** fix inject css ([4a82878](https://github.com/crimx/ext-saladict/commit/4a82878))
* **content:** fix long press ctrl ([e2613fc](https://github.com/crimx/ext-saladict/commit/e2613fc))
* **content:** fix mask button disabled on fold ([35769e9](https://github.com/crimx/ext-saladict/commit/35769e9))
* **content:** fix new config refresh bug ([3f44afc](https://github.com/crimx/ext-saladict/commit/3f44afc))
* **content:** get the first config before listening ([2a6fdf6](https://github.com/crimx/ext-saladict/commit/2a6fdf6))
* **database:** ignore case ([72f6abe](https://github.com/crimx/ext-saladict/commit/72f6abe))
* **dicts:** add space after basic ([8bbfb08](https://github.com/crimx/ext-saladict/commit/8bbfb08))
* **dicts:** bypass etymonline referer checking ([a105eec](https://github.com/crimx/ext-saladict/commit/a105eec))
* **dicts:** change url ([4772fa9](https://github.com/crimx/ext-saladict/commit/4772fa9))
* **dicts:** fix bing audio ([b0b641f](https://github.com/crimx/ext-saladict/commit/b0b641f))
* **dicts:** fix bing audio language detection ([ad577c3](https://github.com/crimx/ext-saladict/commit/ad577c3))
* **dicts:** fix bing phsym key ([d248a6d](https://github.com/crimx/ext-saladict/commit/d248a6d))
* **dicts:** fix cambridge link ([68b0a4d](https://github.com/crimx/ext-saladict/commit/68b0a4d))
* **dicts:** fix COBUILD page link ([7a6f45e](https://github.com/crimx/ext-saladict/commit/7a6f45e))
* **dicts:** fix img style ([130158a](https://github.com/crimx/ext-saladict/commit/130158a))
* **dicts:** fix lang code ([b6532cd](https://github.com/crimx/ext-saladict/commit/b6532cd))
* **dicts:** fix locales ([c39151e](https://github.com/crimx/ext-saladict/commit/c39151e))
* **dicts:** fix macmillan style ([64aee9b](https://github.com/crimx/ext-saladict/commit/64aee9b))
* **dicts:** fix p margin ([1561888](https://github.com/crimx/ext-saladict/commit/1561888))
* **dicts:** get correct href ([cd887e1](https://github.com/crimx/ext-saladict/commit/cd887e1))
* **dicts:** remove logging ([b19dab8](https://github.com/crimx/ext-saladict/commit/b19dab8))
* **dicts:** use innerHTML ([dee2afd](https://github.com/crimx/ext-saladict/commit/dee2afd))
* **dicts:** use lower case ([f66e99a](https://github.com/crimx/ext-saladict/commit/f66e99a))
* **helper:** rxjs6 fromEventPattern inconsistency ([7c1594d](https://github.com/crimx/ext-saladict/commit/7c1594d))
* **helpers:** always merge config ([49e01ff](https://github.com/crimx/ext-saladict/commit/49e01ff))
* **helpers:** fix wrong deletion ([a55c46d](https://github.com/crimx/ext-saladict/commit/a55c46d))
* **helpers:** get first config ([d8bb3fa](https://github.com/crimx/ext-saladict/commit/d8bb3fa))
* **helpers:** get initial config ([a221bc7](https://github.com/crimx/ext-saladict/commit/a221bc7))
* **helpers:** handle annoying msg errors from webext polyfill ([272f1eb](https://github.com/crimx/ext-saladict/commit/272f1eb))
* **helpers:** props added to window should be optional ([1f12b26](https://github.com/crimx/ext-saladict/commit/1f12b26))
* **locales:** add from Saladict ([b3b215e](https://github.com/crimx/ext-saladict/commit/b3b215e))
* **locales:** add missing locales ([fc500ab](https://github.com/crimx/ext-saladict/commit/fc500ab))
* **locales:** fix browser ui locale naming ([e57e61c](https://github.com/crimx/ext-saladict/commit/e57e61c))
* **locales:** fix wording ([2d7486e](https://github.com/crimx/ext-saladict/commit/2d7486e))
* **locales:** use standard lang code ([7a901ec](https://github.com/crimx/ext-saladict/commit/7a901ec))
* **manifest:** declare wordeditor as web accessible resources ([f9984f5](https://github.com/crimx/ext-saladict/commit/f9984f5))
* **manifest:** fix manifest ([685ded1](https://github.com/crimx/ext-saladict/commit/685ded1))
* **menus:** fix rxjs path ([07fc3a9](https://github.com/crimx/ext-saladict/commit/07fc3a9))
* **options:** add  key for v-for ([becfe1d](https://github.com/crimx/ext-saladict/commit/becfe1d))
* **options:** add max width ([45a1532](https://github.com/crimx/ext-saladict/commit/45a1532))
* **options:** fix auto search ([cd87b86](https://github.com/crimx/ext-saladict/commit/cd87b86))
* **options:** fix decimal bug ([835e1ca](https://github.com/crimx/ext-saladict/commit/835e1ca))
* **options:** fix language code ([d86b5c0](https://github.com/crimx/ext-saladict/commit/d86b5c0))
* **options:** fix modal scroll bar flickering ([9294de4](https://github.com/crimx/ext-saladict/commit/9294de4))
* **options:** fix style ([2417ec4](https://github.com/crimx/ext-saladict/commit/2417ec4))
* **options:** search text when options page is opened ([c359b70](https://github.com/crimx/ext-saladict/commit/c359b70))
* **package:** update normalize.css to version 8.0.0 ([1dbc42f](https://github.com/crimx/ext-saladict/commit/1dbc42f))
* **panel:** blur input on drag start ([1759053](https://github.com/crimx/ext-saladict/commit/1759053))
* **panel:** calculate margin height ([33d1a0a](https://github.com/crimx/ext-saladict/commit/33d1a0a))
* **panel:** can't unfold a dict when the panel fisrt popup ([41e9498](https://github.com/crimx/ext-saladict/commit/41e9498))
* **panel:** close panel and word editer on esc ([d133d6e](https://github.com/crimx/ext-saladict/commit/d133d6e))
* **panel:** debounce animation end ([0cd7e32](https://github.com/crimx/ext-saladict/commit/0cd7e32))
* **panel:** fix data inconsistency ([1b956aa](https://github.com/crimx/ext-saladict/commit/1b956aa))
* **panel:** fix firame flickering ([81aebc7](https://github.com/crimx/ext-saladict/commit/81aebc7))
* **panel:** fix icon bleeds ([9ce942a](https://github.com/crimx/ext-saladict/commit/9ce942a))
* **panel:** fix panel init height ([799cc4c](https://github.com/crimx/ext-saladict/commit/799cc4c))
* **panel:** fix panel init on options page ([be4815d](https://github.com/crimx/ext-saladict/commit/be4815d))
* **panel:** fix preload text ([79732b8](https://github.com/crimx/ext-saladict/commit/79732b8))
* **panel:** fix search box should follow history ([5cca229](https://github.com/crimx/ext-saladict/commit/5cca229))
* **panel:** fix styles ([557fdff](https://github.com/crimx/ext-saladict/commit/557fdff))
* **panel:** height recalculation on show full ([6f0077e](https://github.com/crimx/ext-saladict/commit/6f0077e))
* **panel:** hide dicts when the selection lang does not match ([b099b5f](https://github.com/crimx/ext-saladict/commit/b099b5f))
* **panel:** keep dict height unchanged when there is nothing ([47ef11b](https://github.com/crimx/ext-saladict/commit/47ef11b))
* **panel:** only set immediate to x and y when dragging ([ce0e252](https://github.com/crimx/ext-saladict/commit/ce0e252))
* **panel:** panel should listen to config on options page ([c751d44](https://github.com/crimx/ext-saladict/commit/c751d44))
* **panel:** recalc body height when expanding menus ([b6a5714](https://github.com/crimx/ext-saladict/commit/b6a5714))
* **panel:** record search text on options page ([86eec63](https://github.com/crimx/ext-saladict/commit/86eec63))
* **panel:** remove animation on popup page ([d298201](https://github.com/crimx/ext-saladict/commit/d298201))
* **panel:** replace same selection ([5270b8e](https://github.com/crimx/ext-saladict/commit/5270b8e))
* **panel:** stop following cursor when pinned ([c1d04c1](https://github.com/crimx/ext-saladict/commit/c1d04c1))
* **panel:** stop searching when selection lang doesn't match ([e506edd](https://github.com/crimx/ext-saladict/commit/e506edd))
* **panel:** try whatever I can to stop iframe flickering ([949d03e](https://github.com/crimx/ext-saladict/commit/949d03e))
* **panel:** tweak styles ([14437ef](https://github.com/crimx/ext-saladict/commit/14437ef))
* **popup:** add to notebook on popup page ([f27dc2f](https://github.com/crimx/ext-saladict/commit/f27dc2f))
* **popup:** remove white spaces ([c1f22e2](https://github.com/crimx/ext-saladict/commit/c1f22e2))
* **sass:** add global ([73aaffa](https://github.com/crimx/ext-saladict/commit/73aaffa))
* **selection:** compress whitespaces in selection ([d43eaa1](https://github.com/crimx/ext-saladict/commit/d43eaa1))
* **selection:** fix className breaking on svg elements ([f932de3](https://github.com/crimx/ext-saladict/commit/f932de3))
* **selection:** fix editor detection ([5d5c11a](https://github.com/crimx/ext-saladict/commit/5d5c11a))
* **selection:** fix ignoring same selection rule for double click ([a587c22](https://github.com/crimx/ext-saladict/commit/a587c22))
* **selection:** fix undefined detection ([2ad9269](https://github.com/crimx/ext-saladict/commit/2ad9269))
* **selection:** get target on mousedown ([248578d](https://github.com/crimx/ext-saladict/commit/248578d))
* **selection:** track same selection ([bbdbcbf](https://github.com/crimx/ext-saladict/commit/bbdbcbf))
* **static:** fix [#99](https://github.com/crimx/ext-saladict/issues/99) fanyi.youdao bypass http request ([fe84550](https://github.com/crimx/ext-saladict/commit/fe84550))
* **static:** use browser instead of chrome ([3709e3f](https://github.com/crimx/ext-saladict/commit/3709e3f))
* **types:** fix typings ([f242fd3](https://github.com/crimx/ext-saladict/commit/f242fd3))


### Features

* **background:** add auto pronounce ([20a8a33](https://github.com/crimx/ext-saladict/commit/20a8a33))
* **background:** add search result typing ([76dc07b](https://github.com/crimx/ext-saladict/commit/76dc07b))
* **background:** context menus with i18n ([9e66f55](https://github.com/crimx/ext-saladict/commit/9e66f55))
* **background:** timeout searching ([d2bd4d4](https://github.com/crimx/ext-saladict/commit/d2bd4d4))
* **build:** add devbuild flag ([a5f2af0](https://github.com/crimx/ext-saladict/commit/a5f2af0))
* **component:** add PortalFrame ([cbe2ddd](https://github.com/crimx/ext-saladict/commit/cbe2ddd))
* **components:** add word-phrase filter for WordPage ([29cf96a](https://github.com/crimx/ext-saladict/commit/29cf96a)), closes [#103](https://github.com/crimx/ext-saladict/issues/103)
* **components:** add WordPage ([0727db1](https://github.com/crimx/ext-saladict/commit/0727db1))
* **components:** add wordpage search text ([f4a61fd](https://github.com/crimx/ext-saladict/commit/f4a61fd))
* **components:** change Speaker to render nothing when no src ([5a50165](https://github.com/crimx/ext-saladict/commit/5a50165))
* **content:** add animation switch ([8c2939e](https://github.com/crimx/ext-saladict/commit/8c2939e))
* **content:** add component DictItem ([c600671](https://github.com/crimx/ext-saladict/commit/c600671))
* **content:** add component SaladBowl ([4200c19](https://github.com/crimx/ext-saladict/commit/4200c19))
* **content:** add content script entry ([a07519d](https://github.com/crimx/ext-saladict/commit/a07519d))
* **content:** add dict panel ([9a68f2c](https://github.com/crimx/ext-saladict/commit/9a68f2c))
* **content:** add i18n for menu bar ([b1a8c9e](https://github.com/crimx/ext-saladict/commit/b1a8c9e))
* **content:** add menu bar ([bf6b74f](https://github.com/crimx/ext-saladict/commit/bf6b74f))
* **content:** add menu bar search history ([5f33191](https://github.com/crimx/ext-saladict/commit/5f33191))
* **content:** add mouseevent on bowl ([44a37bd](https://github.com/crimx/ext-saladict/commit/44a37bd))
* **content:** add notebook ui logic ([dfd18ac](https://github.com/crimx/ext-saladict/commit/dfd18ac))
* **content:** add onhold ([6b0844e](https://github.com/crimx/ext-saladict/commit/6b0844e))
* **content:** add panel closing ([8a20f74](https://github.com/crimx/ext-saladict/commit/8a20f74))
* **content:** add panel dragging ([9682afc](https://github.com/crimx/ext-saladict/commit/9682afc))
* **content:** add redux store ([956d2af](https://github.com/crimx/ext-saladict/commit/956d2af))
* **content:** add related words ([25c6cf7](https://github.com/crimx/ext-saladict/commit/25c6cf7))
* **content:** add relationships between bowl and panel ([bd24060](https://github.com/crimx/ext-saladict/commit/bd24060))
* **content:** add saladbow redux container ([6699707](https://github.com/crimx/ext-saladict/commit/6699707))
* **content:** add search box text update ([2dc6bbc](https://github.com/crimx/ext-saladict/commit/2dc6bbc))
* **content:** add store dictionaries ([56ce6dc](https://github.com/crimx/ext-saladict/commit/56ce6dc))
* **content:** add store search text ([ff5c751](https://github.com/crimx/ext-saladict/commit/ff5c751))
* **content:** add triple ctrl ([69ae1c4](https://github.com/crimx/ext-saladict/commit/69ae1c4))
* **content:** add word editor ([9415cf0](https://github.com/crimx/ext-saladict/commit/9415cf0))
* **content:** connect word editor to main component ([38a566c](https://github.com/crimx/ext-saladict/commit/38a566c))
* **content:** delay mouse on bowl ([0aa1b90](https://github.com/crimx/ext-saladict/commit/0aa1b90))
* **content:** finish word editor feature ([c77978c](https://github.com/crimx/ext-saladict/commit/c77978c))
* **content:** intergrate content script into options page ([5c946f1](https://github.com/crimx/ext-saladict/commit/5c946f1))
* **content:** listen to edit word event ([9188f21](https://github.com/crimx/ext-saladict/commit/9188f21))
* **content:** move search logic together ([f7a1294](https://github.com/crimx/ext-saladict/commit/f7a1294))
* **content:** notify parents of hight changing ([1d90c45](https://github.com/crimx/ext-saladict/commit/1d90c45))
* **content:** setup files ([90c41c3](https://github.com/crimx/ext-saladict/commit/90c41c3))
* **content:** support important styling ([d150e45](https://github.com/crimx/ext-saladict/commit/d150e45))
* **content:** supprot max height ([deecdcc](https://github.com/crimx/ext-saladict/commit/deecdcc))
* **content:** sync panel height with dict item height ([a0d215a](https://github.com/crimx/ext-saladict/commit/a0d215a))
* **context-menus:** add youglish ([cd39f22](https://github.com/crimx/ext-saladict/commit/cd39f22))
* **dicts:** add %h hyphen joining ([311ae79](https://github.com/crimx/ext-saladict/commit/311ae79))
* **dicts:** add cambridge ([be329bd](https://github.com/crimx/ext-saladict/commit/be329bd))
* **dicts:** add helper ([09f929f](https://github.com/crimx/ext-saladict/commit/09f929f))
* **dicts:** add helpers ([999362c](https://github.com/crimx/ext-saladict/commit/999362c))
* **dicts:** add helpers ([428cd08](https://github.com/crimx/ext-saladict/commit/428cd08))
* **dicts:** add Longman ([90688b6](https://github.com/crimx/ext-saladict/commit/90688b6))
* **dicts:** add oald ([65b7327](https://github.com/crimx/ext-saladict/commit/65b7327))
* **dicts:** add webster learners dict ([6e0f1ee](https://github.com/crimx/ext-saladict/commit/6e0f1ee))
* **dicts:** add youdao ([57ec2b3](https://github.com/crimx/ext-saladict/commit/57ec2b3))
* **dicts:** fix longman style ([95f172e](https://github.com/crimx/ext-saladict/commit/95f172e))
* **dicts:** more robust google engine ([701d1d4](https://github.com/crimx/ext-saladict/commit/701d1d4))
* **helpers:** let openURL support ext based url ([e89eb54](https://github.com/crimx/ext-saladict/commit/e89eb54))
* **history:** add history entry ([750a51a](https://github.com/crimx/ext-saladict/commit/750a51a))
* **i18n:** loader accepts callback ([c9077b8](https://github.com/crimx/ext-saladict/commit/c9077b8))
* **locale:** add back and next ([97d7094](https://github.com/crimx/ext-saladict/commit/97d7094))
* **locales:** add locales ([10e9a2e](https://github.com/crimx/ext-saladict/commit/10e9a2e))
* **locales:** update options locales ([5fbc0d1](https://github.com/crimx/ext-saladict/commit/5fbc0d1))
* **manifest:** support dynamically generated iframes ([94ff5d4](https://github.com/crimx/ext-saladict/commit/94ff5d4)), closes [#106](https://github.com/crimx/ext-saladict/issues/106)
* **notebook:** add notebook entry ([b24c7db](https://github.com/crimx/ext-saladict/commit/b24c7db))
* **options:** add Acknowledgement ([578891a](https://github.com/crimx/ext-saladict/commit/578891a))
* **options:** add animation option ([4da7b31](https://github.com/crimx/ext-saladict/commit/4da7b31))
* **options:** add config import and export ([21d32d1](https://github.com/crimx/ext-saladict/commit/21d32d1))
* **options:** add displaying supported languages ([6bb345e](https://github.com/crimx/ext-saladict/commit/6bb345e))
* **options:** smart searching ([451860f](https://github.com/crimx/ext-saladict/commit/451860f))
* **options:** update options ([817a314](https://github.com/crimx/ext-saladict/commit/817a314))
* **options:** update options to the latest config ([6901f84](https://github.com/crimx/ext-saladict/commit/6901f84))
* **panel:** add error boundary for dict ([56e957d](https://github.com/crimx/ext-saladict/commit/56e957d))
* **panel:** add touch support ([2e856b4](https://github.com/crimx/ext-saladict/commit/2e856b4))
* **panel:** disable buttons in popup page ([2b80ea4](https://github.com/crimx/ext-saladict/commit/2b80ea4))
* **panel:** get all dict styles ([a80d0ac](https://github.com/crimx/ext-saladict/commit/a80d0ac))
* **panel:** integrate panel with popup page ([fddbc38](https://github.com/crimx/ext-saladict/commit/fddbc38))
* **panel:** open exteranl link ([9aaf70d](https://github.com/crimx/ext-saladict/commit/9aaf70d))
* **panel:** open url base on lang code ([efb5187](https://github.com/crimx/ext-saladict/commit/efb5187))
* **panel:** sticky header! pure css! ([e9490ac](https://github.com/crimx/ext-saladict/commit/e9490ac))
* **popup:** add temporary disabling dict panel ([7710e3c](https://github.com/crimx/ext-saladict/commit/7710e3c))
* **scss:** add scss globals ([af6e6df](https://github.com/crimx/ext-saladict/commit/af6e6df))
* **selection:** add double click detection ([1299bec](https://github.com/crimx/ext-saladict/commit/1299bec))
* **selection:** add get empty selection info ([9d01d9c](https://github.com/crimx/ext-saladict/commit/9d01d9c))
* **selection:** add noTypeField ([f395f8c](https://github.com/crimx/ext-saladict/commit/f395f8c))
* **selection:** detect esc key in all frames ([1e6ecc5](https://github.com/crimx/ext-saladict/commit/1e6ecc5))
* **test:** add snapshot testing ([0be395c](https://github.com/crimx/ext-saladict/commit/0be395c))
* **wordbook:** add database for words ([46c4327](https://github.com/crimx/ext-saladict/commit/46c4327))


### Performance Improvements

* **config:** refactor to get ride of cloneDeep ([d986b53](https://github.com/crimx/ext-saladict/commit/d986b53))
* **helpers:** use DOMParser which is 6 time faster ([157a929](https://github.com/crimx/ext-saladict/commit/157a929))
* **message:** change message type to typescript enum ([7682a1d](https://github.com/crimx/ext-saladict/commit/7682a1d))



# Changelog

[Unreleased]

[5.31.7] - 2017-12-18
### Added
- 使用 webRequest 拦截 PDF 请求

### Changed
- 钉住时快速查询不移动窗口
- 设置页面增加反馈链接

### Fixed
- 第二次打开浏览器右键菜单不显示
- 必应词典相关单词可点击

[5.30.0] - 2017-12-08
### Changed
- 可同时选择多个划词模式
- 工具栏“选项”按钮改为词典目录

### Fixed
- 修复词典标题点击跳转

[5.29.3] - 2017-11-29
### Added
- 单词记录同时保存上下文和来源
- 可编辑单词记录，可添加翻译和注释笔记
- 可自定义导出模板

### Changed
- 使用无限容量权限

### Fixed
- 编辑完后卡片响应
- 查词框输入后马上点添加生词出现不匹配

[5.28.1] - 2017-11-26
### Added
- 增加生词本

### Changed
- 可配置预加载内容（剪贴板或页面选中词）与自动开始查词，快捷查词可设置出现的位置

### Fixed
- 重构代码，减少耦合

[5.27.3] - 2017-11-23
### Added
- 增加有道分级网页翻译2.0（支持 HTTPS）
- 增加自动发音
- 增加查词历史记录
- 面板钉住时支持多种查词模式
- 必应词典无结果时增加相关词语
- 词带内部双击查词，点击单词链接也能直接查词
- 对抓取页面筛选节点以增强安全性
- 自身页面通信增加 page id 以解决冲突问题

### Changed
- 查看页面二维码移到地址栏旁的图标中
- Chrome 最低版本支持提升为 55 以提升性能与减少大小
- 重构代码以分散复杂度
- 二维码生成改用 vue-qriously 更轻盈

### Fixed
- 修复打开 PDF 时弹出框查词自动粘贴失效
- 修复 howjsay 相关词语获取
- 修复查词滚动错误

[5.19.1] - 2017-11-15
### Added
- 可配置双击时长

### Fixed
- 默认不显示词典以避免闪现

[5.18.5] - 2017-11-13
### Added
- 增加汉典
- 可配置词典只在某种语言下显示

### Fixed
- 修复繁体词典不能查简体字问题
- 修复默认收起的词典不能隐藏
- 更新 vuedraggable 修复拖动问题
- 延迟音频播放避免误触
- 每次查词滚动到顶端

[5.16.1] - 2017-10-28
### Added
- 添加 PDF 支持

### Fixed
- 修复通知框点击

[5.15.21] - 2017-10-26
### Changed
- 全不选时右键菜单隐藏

### Fixed
- 更新时才弹出通知
- 重构 event page，顶层只保留监听，加快加载速度
- 去掉 require.context，webpack 会自动生成路径

[5.15.19] - 2017-10-11
### Changed
- 重构事件监听
- 重构 chrome api wrap

### Fixed
- 点击发音
- 自动恢复 dom 挂载
- 更新 etymonline 词典

[5.15.14] - 2017-09-05
### Changed
- 弹出查词框时自动选中所有剪贴板内容
- 查词结构导出图片样式调整

[5.15.12] - 2017-09-02
### Fixed
- 修复 ctrl/⌘ 模式时切换窗口的问题
- 麦克米伦标题修复

### Changed
- 关闭自动查词

[5.15.9] - 2017-08-23
### Fixed
- 更新必应词典
- 修复拖动抖动问题
- 样式修补

### Changed
- 第一次安装时打开设置页面

[5.15.4] - 2017-08-10
### Fixed
- 词典样式
- 麦克米伦检测问题

[5.15.2] - 2017-08-06
### Added
- Macmillan 词典
- 海词词频分级
- 彩蛋

### Fixed
- 拖动问题
- 其它小修正

[5.12.8] - 2017-07-31
### Added
-  增加 Longman Business 词典

### Changed
- 只对剪贴板单个单词自动查词，多个单词会自动粘贴，但不开始查找，需要再按一下回车
- 使用懒加载性能大幅度优化，提取公共模块体积减少
- 更紧凑的架构设计，添加词典更简单

### Fixed
- 修复 Bing 发音问题

## [5.11.23] - 2017-07-13
### Added
- 增加两岸词典与国语辞典
- 增加点击图标弹出查词面板
- 查词结果可以导出图片，在绿色工具栏上可以看到

### Changed
- 二维码功能移到工具栏上

### Fixed
- i18n 带 fallback
- svg 属性迁就 html2canvas
- 设置页面开始连查两遍的问题
- 通过 `:root:root:root:root:root` 进一步增加元素权值
- 改为插到 body 末尾

## [5.7.20] - 2017-05-21
### Added
- 添加词源词典
- 右键添加有道词典、海词词典和金山词霸

### Security
- 增强稳定性

## [5.5.14] - 2017-05-15
### Changed
- 词典可默认不展开

## [5.5.12] - 2017-05-15
### Added
- 增加右键谷歌网页翻译
- 增加双语例句

## [5.3.9] - 2017-05-03
### Added
- 添加重置按钮
- 增加 Howjsay 发音

### Fixed
- 降低查词图标敏感度

## [5.1.6] - 2017-04-06
### Added
- 增加双击查词

### Fixed
- 减少动画加快显示
- 修复无法关闭
- 修复设置时高度不更新

## [5.0.0] - 2017-04-04
### Changed
- 全新重写，全面优化，性能大幅度提高。
- 词典可以增删排序。
- 新增多个词典。
- 右键支持更多词典搜索。
- 保留了置顶与拖动功能。
- 更好用的配置界面。
- 更多变化使用中发现吧。

## [4.1.1] - 2015-12-27
### Changed
- 在必应词典和 Urban Dictionary 基础上增加 Vocabulary.com 海词统计和 Howjsay ，释义发音更详细。
- 右键查词，选词后右键可直达牛津词典、韦氏词典、词源、谷歌翻译等等。
- 新增三种划词模式，适合各种强迫症。
- 连续按三次ctrl还可以直接查词，随时查词，无需再另开词典占内存啦。
- 词典界面可以拖动，还可以固定在网页上，看论文利器啊。
- 延迟响应时间，不容易误按，手残党福利。
- 保留了显示当前页面二维码功能（设置界面，鼠标悬停在 “Saladict”标题上）。
- 更多功能慢慢发现吧;D

## 3.0.1
### Changed
- 增加了划译开关
- 增加了 urban 词典的例子
- 增加了必应搜索图标
- 搜索图标右击可以变成翻译搜索
- 修复了几处错误并加速了结果显示

[Unreleased]: https://github.com/crimx/ext-saladict/compare/v5.31.7...HEAD
[5.31.7]: https://github.com/crimx/ext-saladict/compare/v5.30.0...v5.31.7
[5.30.0]: https://github.com/crimx/ext-saladict/compare/v5.28.3...v5.30.0
[5.29.3]: https://github.com/crimx/ext-saladict/compare/v5.28.1...v5.29.3
[5.28.1]: https://github.com/crimx/ext-saladict/compare/v5.27.3...v5.28.1
[5.27.3]: https://github.com/crimx/ext-saladict/compare/v5.19.1...v5.27.3
[5.19.1]: https://github.com/crimx/ext-saladict/compare/v5.18.5...v5.19.1
[5.18.5]: https://github.com/crimx/ext-saladict/compare/v5.16.1...v5.18.5
[5.16.1]: https://github.com/crimx/ext-saladict/compare/v5.15.21...v5.16.1
[5.15.21]: https://github.com/crimx/ext-saladict/compare/v5.15.19...v5.15.21
[5.15.19]: https://github.com/crimx/ext-saladict/compare/v5.15.14...v5.15.19
[5.15.14]: https://github.com/crimx/ext-saladict/compare/v5.15.12...v5.15.14
[5.15.12]: https://github.com/crimx/ext-saladict/compare/v5.15.9...v5.15.12
[5.15.9]: https://github.com/crimx/ext-saladict/compare/v5.15.4...v5.15.9
[5.15.4]: https://github.com/crimx/ext-saladict/compare/v5.15.2...v5.15.4
[5.15.2]: https://github.com/crimx/ext-saladict/compare/v5.12.8...v5.15.2
[5.12.8]: https://github.com/crimx/ext-saladict/compare/v5.11.23...v5.12.8
[5.11.23]: https://github.com/crimx/ext-saladict/compare/v5.7.20...v5.11.23
[5.7.20]: https://github.com/crimx/ext-saladict/compare/v5.5.14...v5.7.20
[5.5.14]: https://github.com/crimx/ext-saladict/compare/v5.5.12...v5.5.14
[5.5.12]: https://github.com/crimx/ext-saladict/compare/v5.3.9...v5.5.12
[5.3.9]: https://github.com/crimx/ext-saladict/compare/v5.1.6...v5.3.9
[5.1.6]: https://github.com/crimx/ext-saladict/compare/v5.0.0...v5.1.6
[5.0.0]: https://github.com/crimx/ext-saladict/compare/v4.1.1...v5.0.0
[4.1.1]: https://github.com/crimx/ext-saladict/tree/v4.1.1
