(() => {
  "use strict";

  // ==========================================
  // SQUISHLISH PROGRESSION SYSTEM
  // ==========================================

  const STORAGE_KEY = "squishlishProgress";

  const ALL_CATEGORIES = [
    "arcade",
    "racing",
    "puzzle",
    "action",
    "multiplayer"
  ];

  const GAME_CATEGORIES = {
    "flappy-bird": "arcade",
    "slope": "arcade",
    "crossy-road": "arcade",
    "stickman-hook": "arcade",

    "level-devil": "puzzle",
    "fireboy-and-watergirl": "puzzle",
    "the-impossible-quiz": "puzzle",

    "krunker": "action",
    "geometry-dash": "action",

    "gulper": "multiplayer",
    "paper-io": "multiplayer",

    "moto-x3m": "racing",
    "polytrack": "racing"
  };

  const GAME_ALIASES = {
    "flappybird": "flappy-bird",
    "slope-3d": "slope",
    "crossyroad": "crossy-road",
    "stickmanhook": "stickman-hook",
    "leveldevil": "level-devil",
    "fireboy-watergirl": "fireboy-and-watergirl",
    "impossible-quiz": "the-impossible-quiz",
    "krunker-io": "krunker",
    "geometrydash": "geometry-dash",
    "gulper-io": "gulper",
    "paper-io-2": "paper-io",
    "motox3m": "moto-x3m"
  };

  const ALL_GAMES = Object.keys(GAME_CATEGORIES);

  // ==========================================
  // NINE EQUIPMENT SLOTS
  // ==========================================

  const EQUIPMENT_SLOTS = [
    "hat",
    "glasses",
    "outfit",
    "accessory",
    "mask",
    "aura",
    "trail",
    "mystery",
    "special"
  ];

  // ==========================================
  // ACHIEVEMENTS
  // ==========================================

  const ACHIEVEMENTS = [
    {
      id: "welcome",
      title: "Welcome Aboard",
      description: "Visit the Squishlish homepage for the first time.",
      icon: "👋",
      rewardXP: 50,
      rewardST: 25
    },
    {
      id: "bookworm",
      title: "Bookworm",
      description: "Visit the game library for the first time.",
      icon: "📚",
      rewardXP: 50,
      rewardST: 25
    },
    {
      id: "first-game",
      title: "Let's Play!",
      description: "Open your first game page.",
      icon: "🎮",
      rewardXP: 50,
      rewardST: 25
    },
    {
      id: "explorer",
      title: "Explorer",
      description: "Visit 5 different game pages.",
      icon: "🧭",
      rewardXP: 100,
      rewardST: 50
    },
    {
      id: "game-collector",
      title: "Game Collector",
      description: "Visit 10 different game pages.",
      icon: "🏅",
      rewardXP: 200,
      rewardST: 100
    },
    {
      id: "legend",
      title: "Squishlish Legend",
      description: "Visit every game page on the website.",
      icon: "🏆",
      rewardXP: 500,
      rewardST: 250
    },
    {
      id: "category-hopper",
      title: "Category Hopper",
      description: "Visit a game category page for the first time.",
      icon: "🗂️",
      rewardXP: 50,
      rewardST: 25
    },
    {
      id: "all-rounder",
      title: "All-Rounder",
      description: "Visit all 5 game categories.",
      icon: "🌈",
      rewardXP: 150,
      rewardST: 75
    },
    {
      id: "everything",
      title: "A Bit of Everything",
      description: "Visit at least one game page in every category.",
      icon: "🎯",
      rewardXP: 200,
      rewardST: 100
    },
    {
      id: "trophy-room",
      title: "Trophy Room",
      description: "Visit the achievements page.",
      icon: "🏛️",
      rewardXP: 50,
      rewardST: 25
    },
    {
      id: "shop-visitor",
      title: "Shopaholic",
      description: "Visit the Squishlish Shop.",
      icon: "🛍️",
      rewardXP: 50,
      rewardST: 25
    },
    {
      id: "profile-visitor",
      title: "That's Me!",
      description: "Visit your player profile.",
      icon: "👤",
      rewardXP: 50,
      rewardST: 25
    },
    {
      id: "first-cosmetic",
      title: "Looking Fresh",
      description: "Purchase or unlock your first cosmetic.",
      icon: "✨",
      rewardXP: 100,
      rewardST: 50
    },
    {
      id: "style-starter",
      title: "Style Starter",
      description: "Collect 3 different cosmetics.",
      icon: "🎨",
      rewardXP: 150,
      rewardST: 75
    },
    {
      id: "wardrobe",
      title: "Walking Wardrobe",
      description: "Collect 5 different cosmetics.",
      icon: "👕",
      rewardXP: 250,
      rewardST: 125
    }
  ];

  // ==========================================
  // 200-COSMETIC CATALOGUE
  // ==========================================

  const SHOP_CATEGORIES = [
    {
      id: "hats",
      name: "Hats",
      icon: "🎩",
      slot: "hat",
      names: [
        "Blue Cap", "Red Bow", "Headphones", "Golden Crown",
        "Wizard Hat", "Galaxy Crown", "Pirate Hat", "Cowboy Hat",
        "Beanie", "Top Hat", "Bucket Hat", "Party Hat",
        "Chef Hat", "Viking Helmet", "Knight Helmet", "Flower Crown",
        "Santa Hat", "Crown of Stars", "Frog Hat", "Dino Hood",
        "Straw Hat", "Detective Hat", "Ninja Headband", "Royal Tiara",
        "Bunny Ears", "Cat Ears", "Devil Horns", "Angel Halo",
        "Space Helmet", "Golden Top Hat"
      ]
    },
    {
      id: "glasses",
      name: "Glasses",
      icon: "🕶️",
      slot: "glasses",
      names: [
        "Cool Glasses", "Golden Shades", "Pixel Glasses",
        "Round Glasses", "Star Glasses", "Heart Glasses",
        "Neon Shades", "Retro Specs", "Futuristic Visor",
        "Red Shades", "Blue Shades", "Rainbow Glasses",
        "Night Vision", "Cyber Visor", "Steampunk Goggles",
        "Monocle", "Frosted Glasses", "Flame Shades",
        "Diamond Specs", "Galaxy Visor"
      ]
    },
    {
      id: "outfits",
      name: "Outfits",
      icon: "👕",
      slot: "outfit",
      names: [
        "Classic Hoodie", "Space Suit", "Racing Suit",
        "Ninja Outfit", "Royal Robes", "Pixel Armor",
        "Golden Jacket", "Frost Suit", "Fire Suit",
        "Jungle Explorer", "Astronaut Outfit", "Knight Armor",
        "Wizard Robes", "Cyber Outfit", "Pirate Outfit",
        "Sporty Tracksuit", "Cloud Costume", "Shadow Suit",
        "Rainbow Outfit", "Dino Costume", "Detective Coat",
        "Superhero Suit", "Neon Jacket", "Winter Coat",
        "Dragon Armor", "Galaxy Robe", "Steampunk Suit",
        "Beach Outfit", "Phantom Costume", "Diamond Armor"
      ]
    },
    {
      id: "auras",
      name: "Auras & Effects",
      icon: "✨",
      slot: "aura",
      names: [
        "Diamond Aura", "Lightning Aura", "Dragon Wings",
        "Fire Aura", "Ice Aura", "Shadow Aura",
        "Rainbow Aura", "Golden Glow", "Neon Pulse",
        "Star Sparkles", "Galaxy Burst", "Poison Mist",
        "Electric Storm", "Frost Ring", "Solar Flare",
        "Moonlight Glow", "Pixel Glitch", "Magic Swirl",
        "Cosmic Energy", "Bubble Aura", "Crystal Shine",
        "Phantom Flames", "Thunder Cloud", "Emerald Glow",
        "Prismatic Aura"
      ]
    },
    {
      id: "accessories",
      name: "Accessories",
      icon: "🎒",
      slot: "accessory",
      names: [
        "Mini Backpack", "Golden Backpack", "Jetpack",
        "Shoulder Parrot", "Tiny Dragon", "Floating Star",
        "Magic Wand", "Golden Sword", "Pixel Shield",
        "Lucky Clover", "Music Notes", "Mini Robot",
        "Pet Slime", "Floating Heart", "Crystal Pendant",
        "Wristband", "Treasure Key", "Mini Trophy",
        "Butterfly Friend", "Pocket Watch", "Rocket Pack",
        "Tiny UFO", "Golden Bell", "Rainbow Badge",
        "Mystery Companion"
      ]
    },
    {
      id: "masks",
      name: "Masks",
      icon: "🎭",
      slot: "mask",
      names: [
        "Ninja Mask", "Fox Mask", "Cat Mask",
        "Skull Mask", "Robot Mask", "Dragon Mask",
        "Phantom Mask", "Plague Mask", "Tiger Mask",
        "Frog Mask", "Demon Mask", "Samurai Mask",
        "Cyber Mask", "Golden Mask", "Ice Mask",
        "Fire Mask", "Pixel Mask", "Alien Mask",
        "Shadow Mask", "Crystal Mask"
      ]
    },
    {
      id: "trails",
      name: "Trails",
      icon: "💫",
      slot: "trail",
      names: [
        "Rainbow Trail", "Fire Trail", "Ice Trail",
        "Star Trail", "Pixel Trail", "Lightning Trail",
        "Bubble Trail", "Smoke Trail", "Golden Trail",
        "Galaxy Trail", "Neon Trail", "Flower Trail",
        "Shadow Trail", "Crystal Trail", "Confetti Trail",
        "Comet Trail", "Frost Trail", "Emerald Trail",
        "Glitch Trail", "Prism Trail"
      ]
    },
    {
      id: "mystery",
      name: "Mystery Items",
      icon: "❔",
      slot: "mystery",
      names: [
        "Mystery Orb", "Enchanted Cube", "Unknown Relic",
        "Hidden Treasure", "Ancient Rune", "Lucky Charm",
        "Phantom Token", "Secret Portal", "Magic Compass",
        "Cosmic Egg", "Time Crystal", "Lost Artifact",
        "Mystery Spark", "Shadow Relic", "Golden Mystery"
      ]
    },
    {
      id: "special",
      name: "Special & Legendary",
      icon: "👑",
      slot: "special",
      names: [
        "Royal Galaxy Crown", "Celestial Halo",
        "Infinite Crown", "Dragon King's Wings",
        "Eternal Flame", "Golden Phoenix", "Void Emperor",
        "Cosmic Overlord", "Diamond Monarch",
        "Legendary Champion", "Starlight Sovereign",
        "Ancient Guardian", "Supreme Wizard",
        "Mythic Dragon Crown", "Squishlish Legend"
      ]
    }
  ];

  const RARITIES = [
    "Common",
    "Uncommon",
    "Rare",
    "Epic",
    "Legendary"
  ];

  const RARITY_PATTERN = [
    "Common", "Common", "Common", "Common",
    "Common", "Common", "Common", "Common",
    "Uncommon", "Uncommon", "Uncommon", "Uncommon",
    "Uncommon",
    "Rare", "Rare", "Rare", "Rare",
    "Epic", "Epic",
    "Legendary"
  ];

  const RARITY_PRICES = {
    Common: 100,
    Uncommon: 200,
    Rare: 400,
    Epic: 700,
    Legendary: 1100
  };

  const CATEGORY_ICONS = {
    hats: ["🎩", "🧢", "🎀", "👑", "🧙", "🤠", "🪖", "🌸"],
    glasses: ["🕶️", "🤓", "🥽", "😎", "👓", "✨"],
    outfits: ["👕", "🥋", "🦸", "🧥", "🤖", "🛡️"],
    auras: ["✨", "⚡", "💎", "🔥", "❄️", "🌈"],
    accessories: ["🎒", "🪄", "🗡️", "🛡️", "🐉", "⭐"],
    masks: ["🎭", "👺", "🤖", "🦊", "🐱", "💀"],
    trails: ["💫", "🌈", "🔥", "❄️", "⚡", "⭐"],
    mystery: ["❔", "🔮", "🗝️", "💠", "🪄"],
    special: ["👑", "🐉", "🌌", "🏆", "💫", "🔱"]
  };

  // Preserve the original cosmetic IDs so existing inventories
  // and shop references continue to work.

  const LEGACY_IDS = {
    "Blue Cap": "blue-cap",
    "Cool Glasses": "cool-glasses",
    "Red Bow": "red-bow",
    "Headphones": "headphones",
    "Golden Shades": "golden-shades",
    "Golden Crown": "golden-crown",
    "Wizard Hat": "wizard-hat",
    "Diamond Aura": "diamond-aura",
    "Lightning Aura": "lightning-aura",
    "Dragon Wings": "dragon-wings",
    "Galaxy Crown": "galaxy-crown"
  };

  const LEGACY_ICONS = {
    "blue-cap": "🧢",
    "cool-glasses": "🕶️",
    "red-bow": "🎀",
    "headphones": "🎧",
    "golden-shades": "😎",
    "golden-crown": "👑",
    "wizard-hat": "🧙",
    "diamond-aura": "💎",
    "lightning-aura": "⚡",
    "dragon-wings": "🐉",
    "galaxy-crown": "🌌"
  };

  function slugify(value) {
    return value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  const COSMETICS = [];

  SHOP_CATEGORIES.forEach((category, categoryIndex) => {
    category.names.forEach((name, itemIndex) => {
      const patternIndex =
        (itemIndex + categoryIndex * 3) % RARITY_PATTERN.length;

      let rarity = RARITY_PATTERN[patternIndex];

      if (category.id === "special") {
        rarity = [
          "Rare",
          "Rare",
          "Epic",
          "Epic",
          "Legendary"
        ][itemIndex % 5];
      }

      const icons = CATEGORY_ICONS[category.id];

      const cosmetic = {
        id: LEGACY_IDS[name] || `${category.id}-${slugify(name)}`,
        name,
        icon: icons[itemIndex % icons.length],
        rarity,
        slot: category.slot,
        category: category.id,
        categoryName: category.name,
        description:
          `${name} — a ${rarity.toLowerCase()} Squishlish cosmetic.`
      };

      if (LEGACY_ICONS[cosmetic.id]) {
        cosmetic.icon = LEGACY_ICONS[cosmetic.id];
      }

      COSMETICS.push(cosmetic);
    });
  });

  if (COSMETICS.length !== 200) {
    console.error(
      "Squishlish catalogue should contain 200 items. Found:",
      COSMETICS.length
    );
  }

  // ==========================================
  // COSMETIC PRICES
  // ==========================================

  const COSMETIC_PRICES = {};

  COSMETICS.forEach((item, index) => {
    COSMETIC_PRICES[item.id] =
      RARITY_PRICES[item.rarity] + (index % 5) * 10;
  });

  // Keep the original prices for the original 11 cosmetics.

  Object.assign(COSMETIC_PRICES, {
    "blue-cap": 100,
    "cool-glasses": 125,
    "red-bow": 125,
    "headphones": 200,
    "golden-shades": 225,
    "golden-crown": 400,
    "wizard-hat": 400,
    "diamond-aura": 600,
    "lightning-aura": 650,
    "dragon-wings": 1000,
    "galaxy-crown": 1200
  });

  // ==========================================
  // BOOSTER PACKS
  // ==========================================

  const PACKS = {
    basic: {
      id: "basic",
      name: "Basic Pack",
      price: 150,
      minRarity: 0,
      maxRarity: 1
    },
    rare: {
      id: "rare",
      name: "Rare Pack",
      price: 350,
      minRarity: 2,
      maxRarity: 4
    },
    legendary: {
      id: "legendary",
      name: "Legendary Pack",
      price: 750,
      minRarity: 3,
      maxRarity: 4
    }
  };

  // ==========================================
  // PLAYTIME REWARDS
  // ==========================================

  const PLAYTIME_SETTINGS = {
    xpInterval: 10 * 60,
    xpReward: 25,

    tokenInterval: 15 * 60,
    tokenReward: 25,

    saveInterval: 5
  };

  // ==========================================
  // PLAYER DATA
  // ==========================================

  const DEFAULT_PROGRESS = {
    xp: 0,
    level: 1,
    tokens: 0,

    achievements: [],
    visitedGames: [],
    visitedCategories: [],

    cosmetics: [],

    equipped: {
      hat: null,
      glasses: null,
      outfit: null,
      accessory: null,
      mask: null,
      aura: null,
      trail: null,
      mystery: null,
      special: null
    },

    playtimeSeconds: 0,
    playtimeXPClaimed: 0,
    playtimeSTClaimed: 0
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
  }

  function loadProgress() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) {
        return cloneDefault();
      }

      const parsed = JSON.parse(saved);

      if (
        !parsed ||
        typeof parsed !== "object" ||
        Array.isArray(parsed)
      ) {
        return cloneDefault();
      }

      const data = {
        ...cloneDefault(),
        ...parsed
      };

      data.achievements = Array.isArray(parsed.achievements)
        ? [...new Set(parsed.achievements)]
        : Array.isArray(parsed.unlockedAchievements)
          ? [...new Set(parsed.unlockedAchievements)]
          : [];

      data.visitedGames = Array.isArray(parsed.visitedGames)
        ? [...new Set(parsed.visitedGames)]
        : [];

      data.visitedCategories = Array.isArray(parsed.visitedCategories)
        ? [...new Set(parsed.visitedCategories)]
        : [];

      data.cosmetics = Array.isArray(parsed.cosmetics)
        ? [...new Set(parsed.cosmetics)]
        : [];

      // Start with all nine current equipment slots.
      data.equipped = {
        ...DEFAULT_PROGRESS.equipped,
        ...(parsed.equipped || {})
      };

      // Migrate items from the old three-slot system.
      // Old accessory items could have been stored in "hat".
      // Old masks could have been stored in "glasses".
      // Outfits, auras, trails and mystery items could have
      // been stored in the old shared "effect" slot.

      const oldEquipped = parsed.equipped || {};

      ["hat", "glasses", "effect"].forEach(oldSlot => {
        const id = oldEquipped[oldSlot];

        if (!id) return;

        const cosmetic = COSMETICS.find(item => item.id === id);

        if (cosmetic) {
          data.equipped[cosmetic.slot] = id;
        }
      });

      // The old shared slot is no longer used.
      delete data.equipped.effect;

      // Make sure every slot exists.
      EQUIPMENT_SLOTS.forEach(slot => {
        if (!(slot in data.equipped)) {
          data.equipped[slot] = null;
        }
      });

      data.xp = Math.max(0, Number(data.xp) || 0);
      data.level = Math.max(1, Number(data.level) || 1);
      data.tokens = Math.max(0, Number(data.tokens) || 0);

      data.playtimeSeconds =
        Math.max(0, Number(data.playtimeSeconds) || 0);

      data.playtimeXPClaimed =
        Math.max(0, Number(data.playtimeXPClaimed) || 0);

      data.playtimeSTClaimed =
        Math.max(0, Number(data.playtimeSTClaimed) || 0);

      // Normalize older game page names.
      data.visitedGames = [
        ...new Set(
          data.visitedGames.map(game => GAME_ALIASES[game] || game)
        )
      ];

      return data;

    } catch (error) {
      console.error("Could not load Squishlish progress:", error);
      return cloneDefault();
    }
  }

  let progress = loadProgress();

  // ==========================================
  // SAVING
  // ==========================================

  function save(notify = true) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.error("Could not save Squishlish progress:", error);
    }

    if (notify) {
      window.dispatchEvent(
        new CustomEvent("squishlish:update")
      );
    }
  }

  // Synchronize other open Squishlish tabs.
  window.addEventListener("storage", event => {
    if (event.key === STORAGE_KEY && event.newValue) {
      progress = loadProgress();

      window.dispatchEvent(
        new CustomEvent("squishlish:update")
      );
    }
  });

  // ==========================================
  // IN-PAGE NOTIFICATIONS
  // ==========================================

  function setupNotifications() {
    if (
      document.getElementById("squishlish-notifications")
    ) {
      return;
    }

    const style = document.createElement("style");

    style.textContent = `
      #squishlish-notifications {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 99999;
        display: flex;
        flex-direction: column;
        gap: 12px;
        width: min(360px, calc(100vw - 40px));
        pointer-events: none;
      }

      .squishlish-toast {
        display: flex;
        align-items: center;
        gap: 13px;
        padding: 16px;
        background: #242440;
        border: 1px solid #a78bfa;
        border-radius: 14px;
        color: white;
        box-shadow: 0 8px 30px rgba(0,0,0,.4);
        font-family: Arial, sans-serif;
        pointer-events: auto;
        animation: squish-toast-in .3s ease;
      }

      .squishlish-toast.removing {
        animation: squish-toast-out .25s ease forwards;
      }

      .squishlish-toast-icon {
        font-size: 32px;
      }

      .squishlish-toast-content {
        flex: 1;
      }

      .squishlish-toast-heading {
        color: #a78bfa;
        font-size: 11px;
        font-weight: bold;
        letter-spacing: 1px;
        margin-bottom: 5px;
      }

      .squishlish-toast-title {
        font-size: 16px;
        font-weight: bold;
        margin-bottom: 4px;
      }

      .squishlish-toast-rewards {
        color: #c4c1d9;
        font-size: 12px;
      }

      .squishlish-toast-close {
        background: none;
        border: 0;
        color: #aaa8bf;
        font-size: 21px;
        cursor: pointer;
      }

      @keyframes squish-toast-in {
        from {
          opacity: 0;
          transform: translateX(25px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes squish-toast-out {
        to {
          opacity: 0;
          transform: translateX(25px);
        }
      }

      @media(max-width:480px) {
        #squishlish-notifications {
          top: 12px;
          right: 12px;
          width: calc(100vw - 24px);
        }
      }
    `;

    document.head.appendChild(style);

    const container = document.createElement("div");

    container.id = "squishlish-notifications";
    container.setAttribute("aria-live", "polite");

    document.body.appendChild(container);
  }

  function showNotification(icon, heading, title, rewards) {
    const container = document.getElementById(
      "squishlish-notifications"
    );

    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "squishlish-toast";

    const iconElement = document.createElement("div");
    iconElement.className = "squishlish-toast-icon";
    iconElement.textContent = icon || "✨";

    const content = document.createElement("div");
    content.className = "squishlish-toast-content";

    const headingElement = document.createElement("div");
    headingElement.className = "squishlish-toast-heading";
    headingElement.textContent = heading;

    const titleElement = document.createElement("div");
    titleElement.className = "squishlish-toast-title";
    titleElement.textContent = title;

    const rewardsElement = document.createElement("div");
    rewardsElement.className = "squishlish-toast-rewards";
    rewardsElement.textContent = rewards;

    const close = document.createElement("button");
    close.className = "squishlish-toast-close";
    close.textContent = "×";
    close.setAttribute("aria-label", "Close notification");

    content.append(
      headingElement,
      titleElement,
      rewardsElement
    );

    toast.append(iconElement, content, close);
    container.appendChild(toast);

    let removed = false;

    function remove() {
      if (removed) return;

      removed = true;
      toast.classList.add("removing");

      setTimeout(() => toast.remove(), 260);
    }

    close.addEventListener("click", remove);
    setTimeout(remove, 5000);
  }

  setupNotifications();

  window.addEventListener("squishlish:achievement", event => {
    const item = event.detail;

    showNotification(
      item.icon,
      "🏆 ACHIEVEMENT UNLOCKED!",
      item.title,
      `+${item.rewardXP} XP · +${item.rewardST} SquishTokens`
    );
  });

  window.addEventListener("squishlish:levelup", event => {
    showNotification(
      "⬆️",
      "LEVEL UP!",
      `You reached Level ${event.detail.level}!`,
      "+50 SquishTokens"
    );
  });

  window.addEventListener("squishlish:cosmetic", event => {
    showNotification(
      event.detail.icon,
      "✨ NEW COSMETIC!",
      event.detail.name,
      `${event.detail.rarity} cosmetic unlocked`
    );
  });

  window.addEventListener("squishlish:playtime", event => {
    const reward = event.detail;

    if (reward.type === "xp") {
      showNotification(
        "⭐",
        "PLAYTIME REWARD!",
        `+${reward.amount} XP earned!`,
        "Thanks for playing Squishlish!"
      );
    }

    if (reward.type === "tokens") {
      showNotification(
        "🪙",
        "PLAYTIME REWARD!",
        `+${reward.amount} SquishTokens!`,
        "Your playtime is paying off!"
      );
    }
  });

  // ==========================================
  // XP AND LEVELS
  // ==========================================

  function nextLevelXP(level) {
    return 100 + (level - 1) * 25;
  }

  function awardXP(amount) {
    amount = Number(amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      return;
    }

    progress.xp += amount;

    while (progress.xp >= nextLevelXP(progress.level)) {
      progress.xp -= nextLevelXP(progress.level);
      progress.level++;
      progress.tokens += 50;

      window.dispatchEvent(
        new CustomEvent("squishlish:levelup", {
          detail: {
            level: progress.level
          }
        })
      );

      // Every fifth level awards one random unowned cosmetic.
      if (progress.level % 5 === 0) {
        const available = COSMETICS.filter(
          item => !progress.cosmetics.includes(item.id)
        );

        if (available.length) {
          const reward = available[
            Math.floor(Math.random() * available.length)
          ];

          progress.cosmetics.push(reward.id);

          window.dispatchEvent(
            new CustomEvent("squishlish:cosmetic", {
              detail: reward
            })
          );
        }
      }
    }

    save();
    checkAchievements();
  }

  // ==========================================
  // ACHIEVEMENTS
  // ==========================================

  function unlockAchievement(id) {
    const item = ACHIEVEMENTS.find(
      achievement => achievement.id === id
    );

    if (
      !item ||
      progress.achievements.includes(id)
    ) {
      return false;
    }

    progress.achievements.push(id);
    progress.tokens += item.rewardST;

    save();

    window.dispatchEvent(
      new CustomEvent("squishlish:achievement", {
        detail: item
      })
    );

    awardXP(item.rewardXP);
    save();

    return true;
  }

  function checkAchievements() {
    const gameCount = progress.visitedGames.length;
    const categoryCount = progress.visitedCategories.length;
    const cosmeticCount = progress.cosmetics.length;

    const visitedGameCategories = new Set(
      progress.visitedGames
        .map(game => GAME_CATEGORIES[game])
        .filter(Boolean)
    );

    if (gameCount >= 1) {
      unlockAchievement("first-game");
    }

    if (gameCount >= 5) {
      unlockAchievement("explorer");
    }

    if (gameCount >= 10) {
      unlockAchievement("game-collector");
    }

    if (gameCount >= ALL_GAMES.length) {
      unlockAchievement("legend");
    }

    if (categoryCount >= 1) {
      unlockAchievement("category-hopper");
    }

    if (categoryCount >= ALL_CATEGORIES.length) {
      unlockAchievement("all-rounder");
    }

    if (
      ALL_CATEGORIES.every(category =>
        visitedGameCategories.has(category)
      )
    ) {
      unlockAchievement("everything");
    }

    if (cosmeticCount >= 1) {
      unlockAchievement("first-cosmetic");
    }

    if (cosmeticCount >= 3) {
      unlockAchievement("style-starter");
    }

    if (cosmeticCount >= 5) {
      unlockAchievement("wardrobe");
    }
  }

  // ==========================================
  // PLAYTIME TRACKING
  // ==========================================

  let lastPlaytimeTick = Date.now();

  let wasPlaytimeActive =
    document.visibilityState === "visible" &&
    document.hasFocus();

  let lastPlaytimeSave = Math.floor(
    progress.playtimeSeconds /
    PLAYTIME_SETTINGS.saveInterval
  );

  function isPlaytimeActive() {
    return (
      document.visibilityState === "visible" &&
      document.hasFocus()
    );
  }

  function processPlaytimeRewards() {
    const xpIntervals = Math.floor(
      progress.playtimeSeconds /
      PLAYTIME_SETTINGS.xpInterval
    );

    while (progress.playtimeXPClaimed < xpIntervals) {
      progress.playtimeXPClaimed++;

      awardXP(PLAYTIME_SETTINGS.xpReward);

      window.dispatchEvent(
        new CustomEvent("squishlish:playtime", {
          detail: {
            type: "xp",
            amount: PLAYTIME_SETTINGS.xpReward
          }
        })
      );
    }

    const tokenIntervals = Math.floor(
      progress.playtimeSeconds /
      PLAYTIME_SETTINGS.tokenInterval
    );

    while (progress.playtimeSTClaimed < tokenIntervals) {
      progress.playtimeSTClaimed++;
      progress.tokens += PLAYTIME_SETTINGS.tokenReward;

      save();

      window.dispatchEvent(
        new CustomEvent("squishlish:playtime", {
          detail: {
            type: "tokens",
            amount: PLAYTIME_SETTINGS.tokenReward
          }
        })
      );
    }
  }

  function recordPlaytime() {
    const now = Date.now();
    const activeNow = isPlaytimeActive();

    if (wasPlaytimeActive && activeNow) {
      const elapsed = Math.max(
        0,
        Math.min((now - lastPlaytimeTick) / 1000, 2)
      );

      if (elapsed > 0) {
        progress.playtimeSeconds += elapsed;

        processPlaytimeRewards();

        const currentSaveBucket = Math.floor(
          progress.playtimeSeconds /
          PLAYTIME_SETTINGS.saveInterval
        );

        if (currentSaveBucket > lastPlaytimeSave) {
          lastPlaytimeSave = currentSaveBucket;
          save(false);
        }
      }
    }

    wasPlaytimeActive = activeNow;
    lastPlaytimeTick = now;
  }

  setInterval(recordPlaytime, 1000);

  document.addEventListener("visibilitychange", () => {
    recordPlaytime();

    wasPlaytimeActive = isPlaytimeActive();
    lastPlaytimeTick = Date.now();

    if (document.visibilityState === "hidden") {
      save(false);
    }
  });

  window.addEventListener("blur", () => {
    recordPlaytime();

    wasPlaytimeActive = false;
    lastPlaytimeTick = Date.now();

    save(false);
  });

  window.addEventListener("focus", () => {
    lastPlaytimeTick = Date.now();
    wasPlaytimeActive = isPlaytimeActive();
  });

  window.addEventListener("pagehide", () => {
    recordPlaytime();
    save(false);
  });

  window.addEventListener("beforeunload", () => {
    recordPlaytime();
    save(false);
  });

  // ==========================================
  // PAGE TRACKING
  // ==========================================

  function trackCurrentPage() {
    const filename = window.location.pathname
      .split("/")
      .pop()
      .toLowerCase();

    const page = filename.replace(/\.html$/, "");

    if (filename === "" || page === "index") {
      unlockAchievement("welcome");
    }

    if (page === "library") {
      unlockAchievement("bookworm");
    }

    if (page === "achievements") {
      unlockAchievement("trophy-room");
    }

    if (page === "shop") {
      unlockAchievement("shop-visitor");
    }

    if (page === "profile") {
      unlockAchievement("profile-visitor");
    }

    if (ALL_CATEGORIES.includes(page)) {
      if (!progress.visitedCategories.includes(page)) {
        progress.visitedCategories.push(page);
      }
    }

    const canonicalGame = GAME_ALIASES[page] || page;

    if (GAME_CATEGORIES[canonicalGame]) {
      if (!progress.visitedGames.includes(canonicalGame)) {
        progress.visitedGames.push(canonicalGame);
      }
    }

    save();
    checkAchievements();
  }

  // ==========================================
  // COSMETIC HELPERS
  // ==========================================

  function getCosmetic(id) {
    return COSMETICS.find(item => item.id === id) || null;
  }

  function getOwnedCosmetics() {
    return progress.cosmetics
      .map(getCosmetic)
      .filter(Boolean);
  }

  function ownsCosmetic(id) {
    return progress.cosmetics.includes(id);
  }

  function getCosmeticPrices() {
    return { ...COSMETIC_PRICES };
  }

  // ==========================================
  // BUYING COSMETICS
  // ==========================================

  function buyCosmetic(id) {
    const cosmetic = getCosmetic(id);

    if (!cosmetic) {
      return {
        success: false,
        message: "Cosmetic not found."
      };
    }

    if (ownsCosmetic(id)) {
      return {
        success: false,
        message: "You already own this cosmetic!"
      };
    }

    const price = COSMETIC_PRICES[id];

    if (progress.tokens < price) {
      return {
        success: false,
        message: "Not enough SquishTokens!"
      };
    }

    progress.tokens -= price;
    progress.cosmetics.push(id);

    save();
    checkAchievements();

    window.dispatchEvent(
      new CustomEvent("squishlish:cosmetic", {
        detail: cosmetic
      })
    );

    return {
      success: true,
      message: `${cosmetic.name} purchased!`,
      cosmetic,
      balance: progress.tokens
    };
  }

  // ==========================================
  // BOOSTER PACKS
  // ==========================================

  function openPack(packId) {
    const pack = PACKS[packId];

    if (!pack) {
      return {
        success: false,
        message: "Booster pack not found."
      };
    }

    if (progress.tokens < pack.price) {
      return {
        success: false,
        message: "Not enough SquishTokens!"
      };
    }

    const available = COSMETICS.filter(item => {
      const rarityIndex = RARITIES.indexOf(item.rarity);

      return (
        !ownsCosmetic(item.id) &&
        rarityIndex >= pack.minRarity &&
        rarityIndex <= pack.maxRarity
      );
    });

    if (!available.length) {
      return {
        success: false,
        message: "You already own all cosmetics available in this pack!"
      };
    }

    const reward = available[
      Math.floor(Math.random() * available.length)
    ];

    progress.tokens -= pack.price;
    progress.cosmetics.push(reward.id);

    save();
    checkAchievements();

    window.dispatchEvent(
      new CustomEvent("squishlish:cosmetic", {
        detail: reward
      })
    );

    return {
      success: true,
      message: `You got ${reward.name}!`,
      cosmetic: reward,
      balance: progress.tokens
    };
  }

  // ==========================================
  // EQUIPPING COSMETICS
  // ==========================================

  function equipCosmetic(id) {
    const cosmetic = getCosmetic(id);

    if (!cosmetic) {
      return {
        success: false,
        message: "Cosmetic not found."
      };
    }

    if (!ownsCosmetic(id)) {
      return {
        success: false,
        message: "You do not own this cosmetic!"
      };
    }

    if (!EQUIPMENT_SLOTS.includes(cosmetic.slot)) {
      return {
        success: false,
        message: "This cosmetic has an invalid equipment slot."
      };
    }

    progress.equipped[cosmetic.slot] = id;

    save();

    return {
      success: true,
      message: `${cosmetic.name} equipped!`,
      cosmetic
    };
  }

  function unequipCosmetic(slot) {
    if (!EQUIPMENT_SLOTS.includes(slot)) {
      return {
        success: false,
        message: "Invalid cosmetic slot."
      };
    }

    progress.equipped[slot] = null;

    save();

    return {
      success: true,
      message: "Cosmetic unequipped!"
    };
  }

  // ==========================================
  // DEVELOPER TOOLS
  // ==========================================

  function devAdjustTokens(amount) {
    amount = Number(amount);

    if (!Number.isSafeInteger(amount)) {
      return {
        success: false,
        message: "Enter a valid whole number."
      };
    }

    progress.tokens = Math.max(
      0,
      progress.tokens + amount
    );

    save();

    return {
      success: true,
      balance: progress.tokens,
      message: "SquishToken balance updated!"
    };
  }

  function devSetTokens(amount) {
    amount = Number(amount);

    if (
      !Number.isSafeInteger(amount) ||
      amount < 0
    ) {
      return {
        success: false,
        message: "Enter a valid token balance."
      };
    }

    progress.tokens = amount;

    save();

    return {
      success: true,
      balance: progress.tokens,
      message: "SquishToken balance set!"
    };
  }

  function devUnlockCosmetic(id) {
    const cosmetic = getCosmetic(id);

    if (!cosmetic) {
      return {
        success: false,
        message: "Cosmetic not found."
      };
    }

    if (ownsCosmetic(id)) {
      return {
        success: false,
        message: "You already own this cosmetic."
      };
    }

    progress.cosmetics.push(id);

    save();

    return {
      success: true,
      message: `${cosmetic.name} unlocked!`
    };
  }

  function devRemoveCosmetic(id) {
    const cosmetic = getCosmetic(id);

    if (!cosmetic || !ownsCosmetic(id)) {
      return {
        success: false,
        message: "This cosmetic is not in your inventory."
      };
    }

    progress.cosmetics = progress.cosmetics.filter(
      item => item !== id
    );

    for (const slot of Object.keys(progress.equipped)) {
      if (progress.equipped[slot] === id) {
        progress.equipped[slot] = null;
      }
    }

    save();

    return {
      success: true,
      message: `${cosmetic.name} removed from your inventory.`
    };
  }

  function devSetAchievement(id, unlocked) {
    const achievement = ACHIEVEMENTS.find(
      item => item.id === id
    );

    if (!achievement) {
      return {
        success: false,
        message: "Achievement not found."
      };
    }

    if (unlocked) {
      if (progress.achievements.includes(id)) {
        return {
          success: false,
          message: "This achievement is already unlocked."
        };
      }

      progress.achievements.push(id);

    } else {
      if (!progress.achievements.includes(id)) {
        return {
          success: false,
          message: "This achievement is not unlocked."
        };
      }

      progress.achievements =
        progress.achievements.filter(
          item => item !== id
        );
    }

    // Manual developer changes do not award normal rewards.
    save();

    return {
      success: true,
      message: unlocked
        ? "Achievement unlocked!"
        : "Achievement removed!"
    };
  }

  function devResetProgress() {
    progress = cloneDefault();

    save();

    return {
      success: true,
      message: "Squishlish progress reset!"
    };
  }

  // ==========================================
  // PUBLIC API
  // ==========================================

  window.Squishlish = {
    // Player data
    getProgress: () => progress,

    // Achievements
    getAchievements: () => ACHIEVEMENTS,
    achievements: ACHIEVEMENTS,

    get unlockedAchievements() {
      return progress.achievements;
    },

    unlockAchievement,
    checkAchievements,

    // XP and levels
    awardXP,
    nextLevelXP,

    // Page tracking
    trackCurrentPage,

    // Cosmetics
    getCosmetics: () => COSMETICS,
    getCosmetic,
    getOwnedCosmetics,
    getCosmeticPrices,
    ownsCosmetic,

    // Equipment
    getEquipmentSlots: () => [...EQUIPMENT_SLOTS],
    equipCosmetic,
    unequipCosmetic,

    // Shop
    buyCosmetic,
    getPacks: () => PACKS,
    openPack,
    getShopCategories: () => SHOP_CATEGORIES,

    // Playtime
    getPlaytime: () => ({
      totalSeconds: progress.playtimeSeconds,

      totalMinutes: Math.floor(
        progress.playtimeSeconds / 60
      ),

      xpClaimed: progress.playtimeXPClaimed,
      tokensClaimed: progress.playtimeSTClaimed,

      nextXPReward:
        PLAYTIME_SETTINGS.xpInterval -
        (
          progress.playtimeSeconds %
          PLAYTIME_SETTINGS.xpInterval
        ),

      nextTokenReward:
        PLAYTIME_SETTINGS.tokenInterval -
        (
          progress.playtimeSeconds %
          PLAYTIME_SETTINGS.tokenInterval
        )
    }),

    // Developer tools
    devTools: {
      adjustTokens: devAdjustTokens,
      setTokens: devSetTokens,
      unlockCosmetic: devUnlockCosmetic,
      removeCosmetic: devRemoveCosmetic,
      setAchievement: devSetAchievement,
      resetProgress: devResetProgress
    },

    // Game information
    allGames: ALL_GAMES,
    allCategories: ALL_CATEGORIES
  };

  // ==========================================
  // START THE SYSTEM
  // ==========================================

  // Run only after notifications and the public API
  // have been initialized.
  trackCurrentPage();

})();
