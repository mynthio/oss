/** Base URL for the Mynth API */
export const API_URL = "https://api.mynth.io";

/** Environment variable name for the API key */
export const API_KEY_ENV_VAR = "MYNTH_API_KEY";

/** Environment variable name for the default destination (by name/slug) */
export const DESTINATION_ENV_VAR = "MYNTH_DESTINATION";

export const GENERATE_IMAGE_PATH = "/image/generate";
export const UPLOAD_IMAGE_PATH = "/image/upload";
export const RATE_IMAGE_PATH = "/image/rate";
export const ALT_IMAGE_PATH = "/image/alt";
export const REVIEW_IMAGE_PATH = "/image/review";
export const REMOVE_BACKGROUND_IMAGE_PATH = "/image/remove-background";
export const UPSCALE_IMAGE_PATH = "/image/upscale";
export const GENERATE_VIDEO_PATH = "/video/generate";
export const ESTIMATE_VIDEO_PATH = "/video/generate/estimate";
export const MODELS_PATH = "/models";
export const TASK_PATH = "/tasks";
export const TASK_DETAILS_PATH = (id: string) => `${TASK_PATH}/${id}`;
export const TASK_RESULT_PATH = (id: string) => `${TASK_PATH}/${id}/result`;
export const TASK_STATUS_PATH = (id: string) => `${TASK_PATH}/${id}/status`;

/**
 * Model capabilities that affect available generation options.
 * - `negative_prompt`: Supports structured negative prompts
 * - `inputs`: Supports input images
 * - `4k`: Supports 4k resolution output
 */
export type ModelCapability = "inputs" | "negative_prompt" | "4k";

/**
 * Information about an available image generation model.
 */
export type AvailableModel = {
  /** Unique model identifier used in API requests */
  id: string;
  /** Human-readable display name */
  label: string;
  /** List of supported capabilities */
  capabilities: readonly ModelCapability[];
};

/**
 * List of all available image generation models with their capabilities.
 * Use this to build model selectors or validate model IDs.
 */
export const AVAILABLE_MODELS: readonly AvailableModel[] = [
  {
    id: "auto",
    label: "Auto",
    capabilities: [],
  },
  {
    id: "alibaba/qwen-image-2.0",
    label: "Qwen Image 2.0",
    capabilities: ["inputs"],
  },
  {
    id: "alibaba/qwen-image-2.0-pro",
    label: "Qwen Image 2.0 Pro",
    capabilities: ["inputs"],
  },
  {
    id: "alibaba/qwen-image-2.1-pro",
    label: "Qwen Image 2.1 Pro",
    capabilities: ["inputs"],
  },
  {
    id: "alibaba/qwen-image-2.1-turbo",
    label: "Qwen Image 2.1 Turbo",
    capabilities: ["inputs"],
  },
  {
    id: "alibaba/qwen-image-3.0",
    label: "Qwen Image 3.0",
    capabilities: ["inputs"],
  },
  {
    id: "alibaba/qwen-image-3.0-pro",
    label: "Qwen Image 3.0 Pro",
    capabilities: ["inputs"],
  },
  {
    id: "bytedance/seedream-5.0-lite",
    label: "Seedream 5.0 Lite",
    capabilities: ["inputs"],
  },
  {
    id: "bytedance/seedream-pro",
    label: "Seedream Pro",
    capabilities: ["inputs"],
  },
  {
    id: "bytedance/seedream-v5-flash",
    label: "Seedream 5.0 Flash",
    capabilities: ["inputs"],
  },
  {
    id: "bytedance/seedream-5.5",
    label: "Seedream 5.5",
    capabilities: ["inputs"],
  },
  {
    id: "bytedance/seedream",
    label: "Seedream",
    capabilities: ["inputs"],
  },
  {
    id: "black-forest-labs/flux.1-dev",
    label: "FLUX.1 Dev",
    capabilities: [],
  },
  {
    id: "black-forest-labs/flux-1-schnell",
    label: "FLUX.1 Schnell",
    capabilities: [],
  },
  {
    id: "tongyi-mai/z-image",
    label: "Z Image",
    capabilities: ["inputs"],
  },
  {
    id: "tongyi-mai/z-image-turbo",
    label: "Z Image Turbo",
    capabilities: [],
  },
  {
    id: "black-forest-labs/flux.2-dev",
    label: "FLUX.2 Dev",
    capabilities: ["inputs"],
  },
  {
    id: "black-forest-labs/flux.2-pro",
    label: "FLUX.2 Pro",
    capabilities: ["inputs"],
  },
  {
    id: "black-forest-labs/flux.2-flex",
    label: "FLUX.2 Flex",
    capabilities: ["inputs"],
  },
  {
    id: "black-forest-labs/flux.2-max",
    label: "FLUX.2 Max",
    capabilities: ["inputs"],
  },
  {
    id: "black-forest-labs/flux.2-klein-4b",
    label: "FLUX.2 Klein 4B",
    capabilities: ["inputs"],
  },
  {
    id: "black-forest-labs/flux-3",
    label: "FLUX.3",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "black-forest-labs/flux-3.1",
    label: "FLUX 3.1",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "black-forest-labs/flux-3.1-fast",
    label: "FLUX 3.1 Fast",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "black-forest-labs/flux-3-klein",
    label: "FLUX.3 Klein",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "bria/fibo-edit-1.5",
    label: "FIBO Edit 1.5",
    capabilities: ["inputs"],
  },
  {
    id: "bria/fibo-generate-1.5",
    label: "FIBO Generate 1.5",
    capabilities: [],
  },
  {
    id: "bria/fibo-edit-2.0",
    label: "FIBO Edit 2.0",
    capabilities: ["inputs"],
  },
  {
    id: "bria/fibo-edit",
    label: "FIBO Edit",
    capabilities: ["inputs"],
  },
  {
    id: "bria/fibo-generate-2.0",
    label: "FIBO Generate 2.0",
    capabilities: [],
  },
  {
    id: "bria/fibo-generate",
    label: "FIBO Generate",
    capabilities: [],
  },
  {
    id: "circlestone-labs/anima",
    label: "Anima",
    capabilities: ["inputs"],
  },
  {
    id: "goofy-ai/prefect-pony-xl-lora",
    label: "Prefect Pony XL LoRA",
    capabilities: [],
  },
  {
    id: "john6666/bismuth-illustrious-mix",
    label: "Bismuth Illustrious Mix",
    capabilities: ["negative_prompt"],
  },
  {
    id: "maxfeifei8/one-obsession",
    label: "One obsession",
    capabilities: ["negative_prompt"],
  },
  {
    id: "klingai/kling-image-3.0",
    label: "Kling IMAGE 3.0",
    capabilities: ["inputs"],
  },
  {
    id: "klingai/kling-image-o3",
    label: "Kling IMAGE O3",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "klingai/kling-image-4.0",
    label: "Kling IMAGE 4.0",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "klingai/kling-image",
    label: "Kling IMAGE",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "krea/krea-2-turbo",
    label: "Krea 2 Turbo",
    capabilities: ["inputs"],
  },
  {
    id: "krea/krea-2-medium",
    label: "Krea 2 Medium",
    capabilities: ["inputs"],
  },
  {
    id: "krea/krea-2-large",
    label: "Krea 2 Large",
    capabilities: ["inputs"],
  },
  {
    id: "krea/krea-3",
    label: "Krea 3",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "krea/krea",
    label: "Krea",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "luma/uni-1",
    label: "Luma UNI-1",
    capabilities: ["inputs"],
  },
  {
    id: "luma/uni-1-max",
    label: "Luma UNI-1 Max",
    capabilities: ["inputs"],
  },
  {
    id: "meta/muse-image",
    label: "Muse Image",
    capabilities: ["inputs"],
  },
  {
    id: "meta/muse-image-2",
    label: "Muse Image 2",
    capabilities: ["inputs"],
  },
  {
    id: "microsoft/mai-image-2.6",
    label: "MAI Image 2.6",
    capabilities: ["inputs"],
  },
  {
    id: "microsoft/mai-image-2.6-flash",
    label: "MAI Image 2.6 Flash",
    capabilities: ["inputs"],
  },
  {
    id: "microsoft/mai-image-2.7",
    label: "MAI Image 2.7",
    capabilities: ["inputs"],
  },
  {
    id: "microsoft/mai-image-2.7-flash",
    label: "MAI Image 2.7 Flash",
    capabilities: ["inputs"],
  },
  {
    id: "minimax/h3",
    label: "MiniMax H3",
    capabilities: ["inputs"],
  },
  {
    id: "minimax/h3-image",
    label: "MiniMax H3 Image",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "minimax/h3-image-highspeed",
    label: "MiniMax H3 Image Highspeed",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "openmoss-team/moss-image",
    label: "MOSS-Image",
    capabilities: [],
  },
  {
    id: "purplesmartai/pony-diffusion-v6-xl",
    label: "Pony Diffusion V6 XL",
    capabilities: ["negative_prompt"],
  },
  {
    id: "pruna-ai/p-image-2",
    label: "P-Image-2",
    capabilities: ["inputs"],
  },
  {
    id: "pruna-ai/p-image-2-fast",
    label: "P-Image-2 Fast",
    capabilities: ["inputs"],
  },
  {
    id: "recraft/recraft-v4",
    label: "Recraft V4",
    capabilities: [],
  },
  {
    id: "recraft/recraft-v4.1-flash",
    label: "Recraft V4.1 Flash",
    capabilities: [],
  },
  {
    id: "recraft/recraft-v4-pro",
    label: "Recraft V4 Pro",
    capabilities: [],
  },
  {
    id: "reve/reve",
    label: "Reve",
    capabilities: ["inputs"],
  },
  {
    id: "reve/reve-remix",
    label: "Reve Remix",
    capabilities: ["inputs"],
  },
  {
    id: "sourceful/riverflow-2.0-pro",
    label: "Riverflow 2.0 Pro",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "tencent/hy-image-3.5",
    label: "Hy Image 3.5",
    capabilities: ["inputs"],
  },
  {
    id: "google/gemini-3.1-flash-lite-image",
    label: "Nano Banana 2 Lite",
    capabilities: ["inputs"],
  },
  {
    id: "google/gemini-3.1-flash-image",
    label: "Nano Banana 2",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "google/gemini-3-pro-image-preview",
    label: "Nano Banana Pro",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "google/gemini-nano-banana-2.1",
    label: "Gemini Nano Banana 2.1",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "google/gemini-nano-banana-3",
    label: "Gemini Nano Banana 3",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "imagineart/imagineart-1.5-pro",
    label: "ImagineArt 1.5 Pro",
    capabilities: ["4k"],
  },
  {
    id: "imagineart/imagineart-2.0",
    label: "ImagineArt 2.0",
    capabilities: ["inputs"],
  },
  {
    id: "ideogram/ideogram-4.5",
    label: "Ideogram 4.5",
    capabilities: ["inputs"],
  },
  {
    id: "ideogram/ideogram-4.6",
    label: "Ideogram 4.6",
    capabilities: ["inputs"],
  },
  {
    id: "ideogram/ideogram",
    label: "Ideogram",
    capabilities: ["inputs"],
  },
  {
    id: "openai/gpt-image-2",
    label: "GPT Image 2",
    capabilities: ["inputs"],
  },
  {
    id: "openai/gpt-image-2.5-flare",
    label: "GPT Image 2.5 Flare",
    capabilities: ["inputs"],
  },
  {
    id: "openai/gpt-image-2.5-sunburst",
    label: "GPT Image 2.5 Sunburst",
    capabilities: ["inputs"],
  },
  {
    id: "openai/gpt-image-2.6-flare",
    label: "GPT Image 2.6 Flare",
    capabilities: ["inputs"],
  },
  {
    id: "openai/gpt-image-2.6-sunburst",
    label: "GPT Image 2.6 Sunburst",
    capabilities: ["inputs"],
  },
  {
    id: "openai/gpt-image-flare",
    label: "GPT Image Flare",
    capabilities: ["inputs"],
  },
  {
    id: "openai/gpt-image-sunburst",
    label: "GPT Image Sunburst",
    capabilities: ["inputs"],
  },
  {
    id: "wan/wan2.6-image",
    label: "Wan 2.6 Image",
    capabilities: [],
  },
  {
    id: "wan/wan2.7-image",
    label: "Wan 2.7 Image",
    capabilities: ["inputs"],
  },
  {
    id: "wan/wan2.7-image-pro",
    label: "Wan 2.7 Image Pro",
    capabilities: ["inputs", "4k"],
  },
  {
    id: "xai/grok-imagine-image",
    label: "Grok Imagine Image",
    capabilities: ["inputs"],
  },
  {
    id: "xai/grok-imagine-image-2.0",
    label: "Grok Imagine Image 2.0",
    capabilities: ["inputs"],
  },
  {
    id: "xai/grok-imagine-image-quality",
    label: "Grok Imagine Image Quality",
    capabilities: ["inputs"],
  },
];

/**
 * Polling profile for video tasks.
 *
 * Video generation runs for minutes rather than seconds, so there is no fast
 * opening phase to spend requests on, the steady interval is longer, and the
 * wait budget is an hour instead of the 30 minutes image tasks get.
 */
export const VIDEO_POLLING = {
  timeoutMs: 3_600_000, // 1 hour
  fastDurationMs: 0,
  intervalMs: 10_000,
} as const;

/**
 * Information about an available video generation model.
 *
 * Video models reject requests outside their declared resolution, duration and
 * audio support, so this metadata is what you validate a request against (or
 * build a model picker from) before spending a round trip.
 */
export type AvailableVideoModel = {
  /** Unique model identifier used in API requests */
  id: string;
  /** Human-readable display name */
  label: string;
  /** Resolution tiers the model accepts */
  resolutions: readonly VideoResolutionTier[];
  /** Tier used when the request omits `resolution` */
  defaultResolution: VideoResolutionTier;
  /**
   * Accepted duration range in whole seconds, and the default. `values` is
   * present when the model takes only those lengths within the range.
   */
  duration: { default: number; min: number; max: number; values?: readonly number[] };
  /** Whether the model can generate native audio */
  audio: boolean;
  /**
   * Input roles accepted for image-to-video.
   * Empty when the model is text-to-video only.
   */
  inputs: readonly VideoInputRole[];
  /** Maximum number of input images */
  maxInputs: number;
};

export type VideoResolutionTier = "480p" | "720p" | "1080p" | "2k" | "4k";

export type VideoInputRole = "first_frame" | "last_frame" | "reference";

/**
 * List of all available video generation models with their capabilities.
 * Unlike images, video generation has no `auto` model: pick one explicitly.
 */
export const AVAILABLE_VIDEO_MODELS: readonly AvailableVideoModel[] = [
  {
    id: "alibaba/happywan",
    label: "HappyWan",
    resolutions: ["480p", "720p", "1080p"],
    defaultResolution: "720p",
    duration: { default: 5, min: 2, max: 15 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "alibaba/happywan-prime",
    label: "HappyWan Prime",
    resolutions: ["480p", "720p", "1080p"],
    defaultResolution: "720p",
    duration: { default: 5, min: 2, max: 15 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "black-forest-labs/flux-3.1-video",
    label: "FLUX 3.1 Video",
    resolutions: ["720p", "1080p", "2k", "4k"],
    defaultResolution: "720p",
    duration: { default: 5, min: 5, max: 20 },
    audio: true,
    inputs: ["first_frame"],
    maxInputs: 1,
  },
  {
    id: "black-forest-labs/flux-3.1-video-fast",
    label: "FLUX 3.1 Video Fast",
    resolutions: ["720p", "1080p", "2k", "4k"],
    defaultResolution: "720p",
    duration: { default: 5, min: 5, max: 20 },
    audio: true,
    inputs: ["first_frame"],
    maxInputs: 1,
  },
  {
    id: "bytedance/seedance-2.0-mini",
    label: "Seedance 2.0 Mini",
    resolutions: ["480p", "720p"],
    defaultResolution: "720p",
    duration: { default: 5, min: 4, max: 15 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "bytedance/seedance-2.5-flash",
    label: "Seedance 2.5 Flash",
    resolutions: ["480p", "720p"],
    defaultResolution: "720p",
    duration: { default: 5, min: 4, max: 30 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "bytedance/seedance-flash",
    label: "Seedance Flash",
    resolutions: ["480p", "720p"],
    defaultResolution: "720p",
    duration: { default: 5, min: 4, max: 30 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "bytedance/seedance-mini",
    label: "Seedance Mini",
    resolutions: ["480p", "720p"],
    defaultResolution: "720p",
    duration: { default: 5, min: 4, max: 15 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "google/gemini-omni-flash",
    label: "Gemini Omni Flash",
    resolutions: ["720p", "1080p", "4k"],
    defaultResolution: "720p",
    duration: { default: 6, min: 3, max: 10 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "google/gemini-omni-flash-1.1",
    label: "Gemini Omni Flash 1.1",
    resolutions: ["720p", "1080p", "4k"],
    defaultResolution: "720p",
    duration: { default: 8, min: 3, max: 10 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "google/gemini-omni-flash-1.2",
    label: "Gemini Omni Flash 1.2",
    resolutions: ["720p", "1080p", "4k"],
    defaultResolution: "720p",
    duration: { default: 6, min: 3, max: 10 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "klingai/kling-video-4.5-preview",
    label: "Kling 4.5 Preview",
    resolutions: ["1080p"],
    defaultResolution: "1080p",
    duration: { default: 5, min: 3, max: 15 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "lightricks/ltx-2.3-pro",
    label: "LTX-2.3 Pro",
    resolutions: ["720p", "1080p", "2k", "4k"],
    defaultResolution: "1080p",
    duration: { default: 6, min: 6, max: 10, values: [6, 8, 10] },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "pixverse/pixverse-v6-max",
    label: "PixVerse V6 Max",
    resolutions: ["720p", "1080p"],
    defaultResolution: "720p",
    duration: { default: 5, min: 1, max: 15 },
    audio: true,
    inputs: ["first_frame"],
    maxInputs: 1,
  },
  {
    id: "pixverse/pixverse-v7",
    label: "PixVerse V7",
    resolutions: ["480p", "720p", "1080p", "2k"],
    defaultResolution: "720p",
    duration: { default: 5, min: 3, max: 60 },
    audio: true,
    inputs: ["first_frame"],
    maxInputs: 1,
  },
  {
    id: "prunaai/p-video",
    label: "P-Video",
    resolutions: ["720p", "1080p"],
    defaultResolution: "720p",
    duration: { default: 5, min: 1, max: 10 },
    audio: true,
    inputs: ["first_frame"],
    maxInputs: 1,
  },
  {
    id: "sandai/magi",
    label: "MAGI",
    resolutions: ["1080p"],
    defaultResolution: "1080p",
    duration: { default: 5, min: 4, max: 30 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "sandai/magi-2",
    label: "MAGI-2",
    resolutions: ["1080p"],
    defaultResolution: "1080p",
    duration: { default: 5, min: 4, max: 30 },
    audio: true,
    inputs: ["first_frame", "last_frame"],
    maxInputs: 2,
  },
  {
    id: "xai/grok-imagine-video-1.5",
    label: "Grok Imagine Video 1.5",
    resolutions: ["480p", "720p", "1080p"],
    defaultResolution: "480p",
    duration: { default: 8, min: 1, max: 15 },
    audio: true,
    inputs: ["first_frame"],
    maxInputs: 1,
  },
  {
    id: "xai/grok-imagine-video-1.5-lite",
    label: "Grok Imagine Video 1.5 Lite",
    resolutions: ["480p", "720p", "1080p"],
    defaultResolution: "480p",
    duration: { default: 6, min: 1, max: 15 },
    audio: true,
    inputs: ["first_frame"],
    maxInputs: 1,
  },
];
