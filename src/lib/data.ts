export type ProjectStatus = "live" | "coming-soon" | "testnet";

export interface Project {
  name: string;
  tagline: string;
  description: string;
  url: string;
  status: ProjectStatus;
  category: string;
  features?: string[];
  highlight?: string;
  icon?: string;
  iconClassName?: string;
  appStoreUrl?: string;
}

export const featuredProjects: Project[] = [
  {
    name: "Preplo",
    tagline: "AI-powered cooking companion",
    description:
      "Converts cooking videos from YouTube, TikTok, and Instagram into structured recipes with AI customization, hands-free cook mode, and smart shopping lists. Built solo, end to end — React Native, NestJS, AI pipeline.",
    url: "https://preplo.app",
    status: "live",
    category: "Mobile App / AI",
    icon: "/preplo.jpg",
    appStoreUrl:
      "https://apps.apple.com/us/app/preplo-recipes-from-videos/id6758678654",
    highlight: "RevenueCat Shipyard 2026 Winner",
    features: [
      "Video-to-recipe extraction from any platform",
      "AI recipe customization and adaptation",
      "Hands-free cook mode with step-by-step guidance",
      "Smart shopping lists with ingredient grouping",
    ],
  },
  {
    name: "Just Add",
    tagline: "Make any meal more filling, without counting a thing",
    description:
      "Say what you're eating and get a whole plate back — your own food, plus one or two things that make it hold you. No calorie counting, nothing to log.",
    url: "https://justadd.app",
    status: "live",
    category: "Mobile App / AI",
    icon: "/justadd.png",
    appStoreUrl:
      "https://apps.apple.com/us/app/just-add-round-out-your-plate/id6804743234",
    highlight: "RevenueCat Shipaton 2026 Winner",
    features: [
      "Describe a meal in plain words, get a balanced plate back",
      "Suggestions that add to your food instead of replacing it",
      "Shopping list built from what you actually plan to eat",
      "No calorie counting, no logging, no scores",
    ],
  },
  {
    name: "Duskwatch",
    tagline: "Know what broke, and whether it can wait",
    description:
      "An iPhone app for on-call engineers running on DigitalOcean. When an alert fires, it shows what failed, when, and the likely cause in about 30 seconds, so you can act from your phone instead of a control panel.",
    url: "https://duskwatch.app",
    status: "coming-soon",
    category: "Mobile App / DevOps",
    icon: "/duskwatch.svg",
    features: [
      "18 alert types across droplets, databases, Kubernetes and billing",
      "Face ID-guarded actions: reboot, power cycle, rollback, restart",
      "Live Activities on the Lock Screen and Dynamic Island",
      "Live log tailing for App Platform",
    ],
  },
  {
    name: "Perqly",
    tagline: "Every startup perk, one search away",
    description:
      "A searchable directory of 200+ verified startup credits, discounts, and programs — AWS, Google Cloud, OpenAI, Stripe and more — in one place.",
    url: "https://perqly.xyz",
    status: "live",
    category: "SaaS / Startup Tools",
    icon: "/perqly.svg",
    features: [
      "200+ verified startup perks in one directory",
      "Search across AWS, Google Cloud, OpenAI, Stripe and more",
      "One subscription unlocks thousands in credits and discounts",
    ],
  },
];

export const otherProjects: Project[] = [
  {
    name: "Inkray",
    tagline: "Decentralized publishing platform",
    description:
      "A publishing platform giving creators true digital ownership through on-chain Vaults and decentralized storage.",
    url: "https://inkray.xyz",
    status: "live",
    category: "Web3 / Publishing",
    icon: "/inkray.png",
    iconClassName: "h-auto w-24 object-contain lg:w-32",
  },
  {
    name: "CoinDrip",
    tagline: "Real-time token streaming protocol",
    description:
      "DeFi protocol for continuous token streaming — payroll, vesting, airdrops, and subscriptions.",
    url: "https://coindrip.finance",
    status: "live",
    category: "Web3 / DeFi",
  },
  {
    name: "CoinFever",
    tagline: "Multiplayer crypto prediction game",
    description:
      "Predict crypto prices in solo, 1v1, or Master's Arena modes.",
    url: "https://coinfever.app",
    status: "live",
    category: "Web3 / Gaming",
  },
];

export interface Award {
  event: string;
  organizer: string;
  date: string;
  track: string;
  /** size of the competing field, as reported by the organizer */
  field: string;
  announcementUrl: string;
  project: {
    name: string;
    tagline: string;
    description: string;
    url: string;
    icon: string;
    /** background of the logo tile, tuned per logo */
    iconBg: string;
    /** defaults to filling the tile, for full-bleed app icons */
    iconClassName?: string;
  };
}

/** First-place hackathon wins, newest first. */
export const awards: Award[] = [
  {
    event: "Shipaton 2026",
    organizer: "RevenueCat",
    date: "Oct 2026",
    track: "Influencer Award · Nutrition & Healthy Eating",
    field: "3,985 projects",
    announcementUrl:
      "https://www.revenuecat.com/blog/company/shipaton-2026-winners",
    project: {
      name: "Just Add",
      tagline: "Make any meal more filling, without counting a thing",
      description:
        "Describe what you're eating and get one or two additions that round out the plate. Judges singled out the dinner-host mode, which plans around everyone's preferences and allergies.",
      url: "https://justadd.app",
      icon: "/justadd.png",
      iconBg: "bg-white",
    },
  },
  {
    event: "Sui Overflow 2026",
    organizer: "Sui",
    date: "Aug 2026",
    track: "Walrus Track",
    field: "747 projects · 58 countries",
    announcementUrl: "https://www.sui.io/blog/sui-overflow-2026-winners",
    project: {
      name: "Kraterion",
      tagline: "A runtime for agents you can audit",
      description:
        "Records every agent run as a replayable, tamper-evident trail on S3-compatible storage you own. Built on Walrus, Seal and Sui.",
      url: "https://kraterion.com",
      icon: "/kraterion.svg",
      iconBg: "bg-[#f7f3ea]",
      iconClassName: "h-8 w-8",
    },
  },
  {
    event: "Shipyard Creator Contest 2026",
    organizer: "RevenueCat",
    date: "Mar 2026",
    track: "Eitan Bernath's Brief",
    field: "900+ builders",
    announcementUrl:
      "https://www.revenuecat.com/blog/company/shipyard-2026-winners",
    project: {
      name: "Preplo",
      tagline: "Turn cooking videos into real recipes",
      description:
        "Paste a YouTube, TikTok or Instagram link and get a structured recipe with quantities, timestamped steps, cost estimates and nutrition.",
      url: "https://preplo.app",
      icon: "/preplo.jpg",
      iconBg: "bg-white",
    },
  },
  {
    event: "Haulout Hackathon",
    organizer: "Walrus",
    date: "Dec 2025",
    track: "Data Economy & Marketplaces",
    field: "Hundreds of entries · 27 countries",
    announcementUrl: "https://walrus.xyz/blog/haulout-hackathon-winners-2025/",
    project: {
      name: "Storewave",
      tagline: "Turn wasted storage capacity into instant savings",
      description:
        "A marketplace for unused Walrus storage. It finds the cheapest capacity for the size and duration you need, and lets anyone buy and sell storage allocations.",
      url: "https://storewave.xyz",
      icon: "/storewave.png",
      iconBg: "bg-[#0b1d2a]",
      iconClassName: "h-7 w-7",
    },
  },
];

export interface StackTool {
  name: string;
  role: string;
  url: string;
  /** simple-icons style single-path glyph, 24x24 viewBox */
  path: string;
  /** brand color used on hover */
  color: string;
}

/** The AI-native tools I reach for every day. */
export const primaryStack: StackTool[] = [
  {
    name: "Claude",
    role: "Thinking partner",
    url: "https://claude.ai",
    color: "#D97757",
    path: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z",
  },
  {
    name: "Claude Code",
    role: "Pair programmer",
    url: "https://claude.com/claude-code",
    color: "#D97757",
    path: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114ZCODE",
  },
  {
    name: "OpenAI API",
    role: "In-product AI",
    url: "https://platform.openai.com",
    color: "#10A37F",
    path: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",
  },
  {
    name: "Clerk",
    role: "Auth & users",
    url: "https://clerk.com",
    color: "#6C47FF",
    path: "m21.47 20.829-2.881-2.881a.572.572 0 0 0-.7-.084 6.854 6.854 0 0 1-7.081 0 .576.576 0 0 0-.7.084l-2.881 2.881a.576.576 0 0 0-.103.69.57.57 0 0 0 .166.186 12 12 0 0 0 14.113 0 .58.58 0 0 0 .239-.423.576.576 0 0 0-.172-.453Zm.002-17.668-2.88 2.88a.569.569 0 0 1-.701.084A6.857 6.857 0 0 0 8.724 8.08a6.862 6.862 0 0 0-1.222 3.692 6.86 6.86 0 0 0 .978 3.764.573.573 0 0 1-.083.699l-2.881 2.88a.567.567 0 0 1-.864-.063A11.993 11.993 0 0 1 6.771 2.7a11.99 11.99 0 0 1 14.637-.405.566.566 0 0 1 .232.418.57.57 0 0 1-.168.448Zm-7.118 12.261a3.427 3.427 0 1 0 0-6.854 3.427 3.427 0 0 0 0 6.854Z",
  },
  {
    name: "DigitalOcean",
    role: "Infra & hosting",
    url: "https://www.digitalocean.com",
    color: "#0080FF",
    path: "M12.04 0C5.408-.02.005 5.37.005 11.992h4.638c0-4.923 4.882-8.731 10.064-6.855a6.95 6.95 0 014.147 4.148c1.889 5.177-1.924 10.055-6.84 10.064v-4.61H7.391v4.623h4.61V24c7.86 0 13.967-7.588 11.397-15.83-1.115-3.59-3.985-6.446-7.575-7.575A12.8 12.8 0 0012.039 0zM7.39 19.362H3.828v3.564H7.39zm-3.563 0v-2.978H.85v2.978z",
  },
  {
    name: "Sentry",
    role: "Error monitoring",
    url: "https://sentry.io",
    color: "#B18CD9",
    path: "M13.91 2.505c-.873-1.448-2.972-1.448-3.844 0L6.904 7.92a15.478 15.478 0 0 1 8.53 12.811h-2.221A13.301 13.301 0 0 0 5.784 9.814l-2.926 5.06a7.65 7.65 0 0 1 4.435 5.848H2.194a.365.365 0 0 1-.298-.534l1.413-2.402a5.16 5.16 0 0 0-1.614-.913L.296 19.275a2.182 2.182 0 0 0 .812 2.999 2.24 2.24 0 0 0 1.086.288h6.983a9.322 9.322 0 0 0-3.845-8.318l1.11-1.922a11.47 11.47 0 0 1 4.95 10.24h5.915a17.242 17.242 0 0 0-7.885-15.28l2.244-3.845a.37.37 0 0 1 .504-.13c.255.14 9.75 16.708 9.928 16.9a.365.365 0 0 1-.327.543h-2.287c.029.612.029 1.223 0 1.831h2.297a2.206 2.206 0 0 0 1.922-3.31z",
  },
  {
    name: "PostHog",
    role: "Product analytics",
    url: "https://posthog.com",
    color: "#F9BD2B",
    path: "M9.854 14.5 5 9.647.854 5.5A.5.5 0 0 0 0 5.854V8.44a.5.5 0 0 0 .146.353L5 13.647l.147.146L9.854 18.5l.146.147v-.049c.065.03.134.049.207.049h2.586a.5.5 0 0 0 .353-.854L9.854 14.5zm0-5-4-4a.487.487 0 0 0-.409-.144.515.515 0 0 0-.356.21.493.493 0 0 0-.089.288V8.44a.5.5 0 0 0 .147.353l9 9a.5.5 0 0 0 .853-.354v-2.585a.5.5 0 0 0-.146-.354l-5-5zm1-4a.5.5 0 0 0-.854.354V8.44a.5.5 0 0 0 .147.353l4 4a.5.5 0 0 0 .853-.354V9.854a.5.5 0 0 0-.146-.354l-4-4zm12.647 11.515a3.863 3.863 0 0 1-2.232-1.1l-4.708-4.707a.5.5 0 0 0-.854.354v6.585a.5.5 0 0 0 .5.5H23.5a.5.5 0 0 0 .5-.5v-.6c0-.276-.225-.497-.499-.532zm-5.394.032a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6zM.854 15.5a.5.5 0 0 0-.854.354v2.293a.5.5 0 0 0 .5.5h2.293c.222 0 .39-.135.462-.309a.493.493 0 0 0-.109-.545L.854 15.501zM5 14.647.854 10.5a.5.5 0 0 0-.854.353v2.586a.5.5 0 0 0 .146.353L4.854 18.5l.146.147h2.793a.5.5 0 0 0 .353-.854L5 14.647z",
  },
  {
    name: "Plausible",
    role: "Web analytics",
    url: "https://plausible.io",
    color: "#7B75F2",
    path: "M12.1835.0017c-.6378-.0097-1.2884.022-1.7246.0996C8.601.424 7.035 1.2116 5.7384 2.4782 4.406 3.7806 3.582 5.299 3.1818 7.1929l-.1387.6445c-.0118 5.3872-.0233 10.7744-.035 16.1617.2914.0081.591-.0392.8416-.0606 2.348-.2868 4.3442-1.7083 5.4315-3.8651.2749-.5497.472-1.182.6094-1.9707.1135-.6691.1195-.8915.1016-4.3807l-.0176-3.6737.1425-.3574c.1972-.49.7425-1.0352 1.2324-1.2324l.3574-.1426 3.3457-.0058c1.8401 0 3.4545-.025 3.58-.0489.5854-.1135 1.2118-.6027 1.4628-1.1464.0717-.1494.1671-.4415.209-.6387.0657-.3286.0604-.4186-.0352-.789-.2987-1.0993-1.3503-2.6234-2.4257-3.5136C16.6247 1.1638 15.2798.4887 13.828.1482c-.3824-.0866-1.0067-.1368-1.6445-.1465zm8.5369 6.8006c-.0506.1798-.098.3662-.172.5215-.3358.7278-1.0382 1.2776-1.8221 1.4296-3.6737.0566-2.5392.0561-3.6737.0566l-3.248.0059-.2695.1074c-.3135.1262-.827.6397-.9531.9531l-.1074.2676.0175 3.576c.0149 2.8888.007 3.5821-.0605 4.125a8.9918 8.9918 0 0 0 1.5683.1386c4.9662.0001 8.992-4.0258 8.992-8.992a8.9918 8.9918 0 0 0-.2715-2.1893Z",
  },
];

/** Everything underneath — the boring, load-bearing parts. */
export const techStack = [
  "React",
  "React Native",
  "Node.js",
  "TypeScript",
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "Redis",
  "AWS",
  "Docker",
  "Tailwind CSS",
  "n8n",
];

export const socials = {
  twitter: "https://x.com/StatescuRazvan",
  linkedin: "https://www.linkedin.com/in/razvanstatescu/",
  email: "razvan@statescu.net",
};
