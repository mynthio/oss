# Changelog

## [0.0.37](https://github.com/mynthio/oss/compare/tan-ai-v0.0.36...tan-ai-v0.0.37) (2026-12-29)


### Features

* **tan-ai:** magic prompt creativity levels (beta), plus beta notes ([#164](https://github.com/mynthio/oss/issues/164)) ([21e42b9](https://github.com/mynthio/oss/commit/21e42b95f93c018d8cd6152ce9013b9c4f8c8ebb))
* **tan-ai:** sync image model catalog with Mynth ([#176](https://github.com/mynthio/oss/issues/176)) ([9820a6f](https://github.com/mynthio/oss/commit/9820a6f62b8df7d25b60d535da00b60a923098a9))

## [0.0.36](https://github.com/mynthio/oss/compare/tan-ai-v0.0.35...tan-ai-v0.0.36) (2026-10-21)


### Features

* **tanstack-ai-adapter:** add FLUX.3 Klein model ([ed907df](https://github.com/mynthio/oss/commit/ed907df34b82ad13ff65e3728d0a80d57c016f20))

## [0.0.35](https://github.com/mynthio/oss/compare/tan-ai-v0.0.34...tan-ai-v0.0.35) (2026-10-13)


### ⚠ BREAKING CHANGES

* **tan-ai:** errors from @mynthio/sdk (MynthAPIError, TaskAsync*Error) are replaced by the adapter's own error classes, exported from the package. A failed task now throws MynthTaskFailedError with the task's errors.

### Features

* **tan-ai:** call the Mynth API directly instead of the SDK ([d633ff3](https://github.com/mynthio/oss/commit/d633ff3453314edf934c9c1f8198a14478dcade8))

## [0.0.34](https://github.com/mynthio/oss/compare/tan-ai-v0.0.33...tan-ai-v0.0.34) (2026-10-05)


### ⚠ BREAKING CHANGES

* **tan-ai:** modelOptions.access is replaced by modelOptions.generatePublicAccessToken, and size objects take aspect_ratio instead of aspectRatio.

### Features

* **tan-ai:** support SDK 0.0.50 and the stable API ([b81c489](https://github.com/mynthio/oss/commit/b81c489f7cb090383ef13215a0ac2ca1f8ae9115))

## [0.0.33](https://github.com/mynthio/oss/compare/tan-ai-v0.0.32...tan-ai-v0.0.33) (2026-10-04)


### Bug Fixes

* **tan-ai:** support SDK 0.0.49 plain task results ([#131](https://github.com/mynthio/oss/issues/131)) ([47028a2](https://github.com/mynthio/oss/commit/47028a2bf78a776925bd87e5880b48c9821477bf))

## [0.0.32](https://github.com/mynthio/oss/compare/tan-ai-v0.0.31...tan-ai-v0.0.32) (2026-10-02)


### Features

* **tan-ai:** sync FLUX.3 and Ideogram 4.5 models with SDK 0.0.48 ([abacbe1](https://github.com/mynthio/oss/commit/abacbe1b61a51876a48f0102303a16fb8f4a7e43))

## [0.0.31](https://github.com/mynthio/oss/compare/tan-ai-v0.0.30...tan-ai-v0.0.31) (2026-09-25)


### Features

* **sdk:** add Seedream 5.0 Flash ([#117](https://github.com/mynthio/oss/issues/117)) ([1bb67f0](https://github.com/mynthio/oss/commit/1bb67f00ab4d4e326b964da2e8d69f56024d5c6d))


### Bug Fixes

* **cli:** map 402 to the insufficient-credits exit code ([#118](https://github.com/mynthio/oss/issues/118)) ([876ea1a](https://github.com/mynthio/oss/commit/876ea1a5be16823dab88cafef671085298e98858))
* **tan-ai:** keep the image model list in sync with the SDK ([80cae8e](https://github.com/mynthio/oss/commit/80cae8e457aa539669535b2bb6691bd6edbbabd8))
* **tan-ai:** omit Seedream 5.0 Flash until SDK release ([981f19c](https://github.com/mynthio/oss/commit/981f19c10e067d3b6c06349c7130c6557b9c406d))
* **tan-ai:** sync models and types with SDK 0.0.43 ([9c37d85](https://github.com/mynthio/oss/commit/9c37d857e0b7efbdcc6be0a373b3a3b76d4cbf49))

## [0.0.30](https://github.com/mynthio/oss/compare/tan-ai-v0.0.29...tan-ai-v0.0.30) (2026-09-25)


### ⚠ BREAKING CHANGES

* **tan-ai:** promptStructured and contentRating are removed. Options a model cannot use are now type errors. The peer dependency is @tanstack/ai >=0.61.0.

### Features

* **tan-ai:** add files and BYOK adapters and type options per model ([d373edd](https://github.com/mynthio/oss/commit/d373edd9ef91a0eab8f3132f3a916779a44f5682))

## [0.0.29](https://github.com/mynthio/oss/compare/tan-ai-v0.0.28...tan-ai-v0.0.29) (2026-09-24)


### Bug Fixes

* **tan-ai:** bump @mynthio/sdk dependency to 0.0.41 ([1c8ac2a](https://github.com/mynthio/oss/commit/1c8ac2ac1f8f744968047c7a01940a1f8f5e6c4f))
* **tan-ai:** publish a single ESM build with bundled types ([688b0cf](https://github.com/mynthio/oss/commit/688b0cf97895065cb23d5113d72b95781f5822df))

## [0.0.28](https://github.com/mynthio/oss/compare/tan-ai-v0.0.27...tan-ai-v0.0.28) (2026-09-18)


### Bug Fixes

* **tan-ai:** bump @mynthio/sdk dependency to 0.0.40 ([80a4adb](https://github.com/mynthio/oss/commit/80a4adba2ec905b0ad3dcd3497198477b552c126))
* **tan-ai:** drop try-on and background removal models ([0b7df68](https://github.com/mynthio/oss/commit/0b7df682244b13de7bc688d8a314c110d094956f))

## [0.0.27](https://github.com/mynthio/oss/compare/tan-ai-v0.0.26...tan-ai-v0.0.27) (2026-09-14)


### Features

* **tanstack-ai-adapter:** sync models with latest SDK ([40d7658](https://github.com/mynthio/oss/commit/40d7658cc6ea555f9f67b428a6fa53df45da8751))


### Bug Fixes

* **tan-ai:** bump @mynthio/sdk dependency to 0.0.39 ([dab3f49](https://github.com/mynthio/oss/commit/dab3f492b206185c9dacf567d77fbd3b71af91b7))

## [0.0.26](https://github.com/mynthio/oss/compare/tan-ai-v0.0.25...tan-ai-v0.0.26) (2026-09-09)


### Features

* **tanstack-ai-adapter:** sync models with latest SDK ([3338f28](https://github.com/mynthio/oss/commit/3338f28a1ea491de337f380010e9c66b758d533a))


### Bug Fixes

* **tan-ai:** bump @mynthio/sdk dependency to 0.0.38 ([8f9aef5](https://github.com/mynthio/oss/commit/8f9aef51047158f831d0f4caf6e9934705a618c5))

## [0.0.25](https://github.com/mynthio/oss/compare/tan-ai-v0.0.24...tan-ai-v0.0.25) (2026-08-05)


### Features

* **tanstack-ai-adapter:** sync models with latest SDK ([66dae41](https://github.com/mynthio/oss/commit/66dae410ea83cede56af78de25c06052f5a238a0))


### Bug Fixes

* **tan-ai:** bump @mynthio/sdk dependency to 0.0.35 ([dfd134c](https://github.com/mynthio/oss/commit/dfd134c98bd1c69d397bceefc46eb4670b85e12a))

## [0.0.24](https://github.com/mynthio/oss/compare/tan-ai-v0.0.23...tan-ai-v0.0.24) (2026-07-18)


### Features

* **tanstack-ai-adapter:** sync models with latest SDK ([7a6c766](https://github.com/mynthio/oss/commit/7a6c766088b3258b97dedc1e7758bb9896733467))


### Bug Fixes

* **tan-ai:** bump @mynthio/sdk dependency to 0.0.33 ([b03f485](https://github.com/mynthio/oss/commit/b03f485646aadd18327e2da150f431e4a66d8d3a))

## [0.0.23](https://github.com/mynthio/oss/compare/tan-ai-v0.0.22...tan-ai-v0.0.23) (2026-07-18)


### Features

* **tanstack-ai-adapter:** sync models with latest SDK ([51f88b7](https://github.com/mynthio/oss/commit/51f88b7bcede25abde578d11b997578251562acb))


### Bug Fixes

* **tan-ai:** bump @mynthio/sdk dependency to 0.0.32 ([e3b2457](https://github.com/mynthio/oss/commit/e3b2457084dad88f4d30ef3d03fb177b05124332))

## [0.0.22](https://github.com/mynthio/oss/compare/tan-ai-v0.0.21...tan-ai-v0.0.22) (2026-07-09)


### Features

* **tanstack-ai-adapter:** sync models with latest SDK ([780455d](https://github.com/mynthio/oss/commit/780455dbd7b777f75be59024344f94058d20b82d))


### Bug Fixes

* **tan-ai:** bump @mynthio/sdk dependency to 0.0.30 ([9c284c0](https://github.com/mynthio/oss/commit/9c284c0b9873c122a859383ee990c365ded38292))

## [0.0.21](https://github.com/mynthio/oss/compare/tan-ai-v0.0.20...tan-ai-v0.0.21) (2026-07-07)


### Bug Fixes

* **tan-ai:** bump @mynthio/sdk dependency to 0.0.28 ([b36668d](https://github.com/mynthio/oss/commit/b36668d6f1a916f679ac0107a2189cfd141eb615))

## [0.0.20](https://github.com/mynthio/oss/compare/tan-ai-v0.0.19...tan-ai-v0.0.20) (2026-07-01)


### Features

* **tanstack-ai-adapter:** add Kling IMAGE 3.0, Kling IMAGE O3, Gemini Flash Lite, and ImagineArt 2.0 models ([828f460](https://github.com/mynthio/oss/commit/828f4609546338802d6e11a4beed7411aaa92c19))


### Bug Fixes

* **tanstack-ai-adapter:** sync SDK dependency to 0.0.25 ([c15f7be](https://github.com/mynthio/oss/commit/c15f7be8eb744ccabb9de029e8ef7dc5a59e3d74))

## [0.0.19](https://github.com/mynthio/oss/compare/tan-ai-v0.0.18...tan-ai-v0.0.19) (2026-06-30)


### Features

* **tanstack-ai-adapter:** add Z Image and Wan 2.7 models ([23d6503](https://github.com/mynthio/oss/commit/23d6503d55c132cc33d6a58e1dc873939b821a8a))

## [0.0.18](https://github.com/mynthio/oss/compare/tan-ai-v0.0.17...tan-ai-v0.0.18) (2026-06-30)


### Bug Fixes

* **tanstack-ai-adapter:** sync SDK dependency to 0.0.23 ([b6668cc](https://github.com/mynthio/oss/commit/b6668cc74e4ec7e1fbd7f315a600b25a8110cb95))

## [0.0.17](https://github.com/mynthio/oss/compare/tan-ai-v0.0.16...tan-ai-v0.0.17) (2026-06-26)


### Features

* **tanstack-ai-adapter:** add Luma UNI input model support ([2547ad4](https://github.com/mynthio/oss/commit/2547ad42454d754b2b688f1327ead3b1b1482799))

## [0.0.16](https://github.com/mynthio/oss/compare/tan-ai-v0.0.15...tan-ai-v0.0.16) (2026-06-25)


### Features

* **tanstack-ai-adapter:** add Grok Imagine quality model ([3b28a93](https://github.com/mynthio/oss/commit/3b28a93c8b3b5bb0f19a40723b8093de8984502e))

## [0.0.15](https://github.com/mynthio/oss/compare/tan-ai-v0.0.14...tan-ai-v0.0.15) (2026-06-24)


### ⚠ BREAKING CHANGES

* **tanstack-ai-adapter:** require @tanstack/ai 0.34 or newer.

### Features

* **tanstack-ai-adapter:** support image input prompts ([7231906](https://github.com/mynthio/oss/commit/72319069d860007c6cec9ec8ebbff03ce306485d))

## [0.0.14](https://github.com/mynthio/oss/compare/tan-ai-v0.0.13...tan-ai-v0.0.14) (2026-06-16)


### Features

* **tanstack-ai-adapter:** support latest sdk models ([8f0277e](https://github.com/mynthio/oss/commit/8f0277e30492c83f127f41d3c1f6b888aee10cf7))

## [0.0.13](https://github.com/mynthio/oss/compare/tan-ai-v0.0.12...tan-ai-v0.0.13) (2026-05-13)


### Features

* **tanstack-ai-adapter:** support current Mynth options ([3b53639](https://github.com/mynthio/oss/commit/3b5363971c4839618e8e8ee4a500064f416ba14c))

## [0.0.12](https://github.com/mynthio/oss/compare/tan-ai-v0.0.11...tan-ai-v0.0.12) (2026-04-27)


### Features

* **tanstack-ai-adapter:** add GPT Image 2 model ([b15d688](https://github.com/mynthio/oss/commit/b15d688000228ae3258f072af67a8526979da6df))

## [0.0.11](https://github.com/mynthio/oss/compare/tan-ai-v0.0.10...tan-ai-v0.0.11) (2026-04-21)


### Bug Fixes

* **tanstack-ai-adapter:** point types at declarations ([9b18839](https://github.com/mynthio/oss/commit/9b188396945535454798262d26b0edc5d0326442))

## [0.0.10](https://github.com/mynthio/oss/compare/tan-ai-v0.0.9...tan-ai-v0.0.10) (2026-04-21)


### Features

* **tanstack-ai-adapter:** add destination support ([779cf1a](https://github.com/mynthio/oss/commit/779cf1a84d33f9bcc9198105d2091d0f8f923f50))

## [0.0.9](https://github.com/mynthio/oss/compare/tan-ai-v0.0.8...tan-ai-v0.0.9) (2026-04-12)


### Features

* **tanstack-ai-adapter:** add ImagineArt 1.5 Pro model ([93f9eeb](https://github.com/mynthio/oss/commit/93f9eeb1c5bf7ceb916364e1800f7a6db22cc8df))

## [0.0.8](https://github.com/mynthio/oss/compare/tan-ai-v0.0.7...tan-ai-v0.0.8) (2026-04-09)


### Bug Fixes

* **tanstack-ai-adapter:** support the MynthImage SDK client ([2b7856d](https://github.com/mynthio/oss/commit/2b7856d6453ee01c7912ef585fde6437fbed76e0))

## [0.0.7](https://github.com/mynthio/oss/compare/tan-ai-v0.0.6...tan-ai-v0.0.7) (2026-04-01)


### Features

* **tanstack-ai-adapter:** add FLUX.2 Pro, Flex, and Max models ([e9d9526](https://github.com/mynthio/oss/commit/e9d9526b2609cb36051e991deace8bceef61349d))

## [0.0.6](https://github.com/mynthio/oss/compare/tan-ai-v0.0.5...tan-ai-v0.0.6) (2026-03-30)


### Features

* **examples:** update tanstack-start-ai-mynth-adapter with new UI components and dependencies ([32cf225](https://github.com/mynthio/oss/commit/32cf225e77c252db9a32d488c2138eac295860ca))
* **models:** add Recraft v4 image models ([efb61d6](https://github.com/mynthio/oss/commit/efb61d6e630c696249ce7f30740924dacd2a9a7e))
* **tan-ai:** add pony model and update sdk dependency ([9080a7f](https://github.com/mynthio/oss/commit/9080a7f64a9068732c3b6f6f399620515d2e1a52))
* **tanstack-ai-adapter:** support PAT access and size overrides ([e885949](https://github.com/mynthio/oss/commit/e885949d89bad55fde28bb1eac78a1a3b48a1dde))
* **tanstack:** add image adapter package and demo app ([9e62288](https://github.com/mynthio/oss/commit/9e62288708cc2e7aba7f525af71ad21dc9decf13))
* **tanstack:** expose model-bound image provider ([03751fd](https://github.com/mynthio/oss/commit/03751fd5c571d9f2def7d646fc32e17c314aa40f))


### Bug Fixes

* **tanstack-ai-adapter:** bump sdk dependency to 0.0.6 ([fffc8ac](https://github.com/mynthio/oss/commit/fffc8accef6e0c44f5059be52a17d932976164a7))
* **tanstack-ai-adapter:** update package dependencies ([7c372f7](https://github.com/mynthio/oss/commit/7c372f7bb5de7321ea19d4bb4526adb9e19c9569))

## [0.0.5](https://github.com/mynthio/oss/compare/tan-ai-v0.0.4...tan-ai-v0.0.5) (2026-03-30)


### Features

* **tan-ai:** add pony model and update sdk dependency ([9080a7f](https://github.com/mynthio/oss/commit/9080a7f64a9068732c3b6f6f399620515d2e1a52))

## [0.0.4](https://github.com/mynthio/oss/compare/tan-ai-v0.0.3...tan-ai-v0.0.4) (2026-03-27)


### Features

* **examples:** update tanstack-start-ai-mynth-adapter with new UI components and dependencies ([32cf225](https://github.com/mynthio/oss/commit/32cf225e77c252db9a32d488c2138eac295860ca))
* **tanstack-ai-adapter:** support PAT access and size overrides ([e885949](https://github.com/mynthio/oss/commit/e885949d89bad55fde28bb1eac78a1a3b48a1dde))

## [0.0.3](https://github.com/mynthio/oss/compare/tan-ai-v0.0.2...tan-ai-v0.0.3) (2026-03-16)


### Bug Fixes

* **tanstack-ai-adapter:** bump sdk dependency to 0.0.6 ([fffc8ac](https://github.com/mynthio/oss/commit/fffc8accef6e0c44f5059be52a17d932976164a7))

## [0.0.2](https://github.com/mynthio/oss/compare/tan-ai-v0.0.1...tan-ai-v0.0.2) (2026-03-16)


### Features

* **models:** add Recraft v4 image models ([efb61d6](https://github.com/mynthio/oss/commit/efb61d6e630c696249ce7f30740924dacd2a9a7e))

## 0.0.1 (2026-03-16)


### Features

* **tanstack:** add image adapter package and demo app ([9e62288](https://github.com/mynthio/oss/commit/9e62288708cc2e7aba7f525af71ad21dc9decf13))
* **tanstack:** expose model-bound image provider ([03751fd](https://github.com/mynthio/oss/commit/03751fd5c571d9f2def7d646fc32e17c314aa40f))
