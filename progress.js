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
    "fireboy-and-watergirl": "fireboy-and-watergirl",
    "impossible-quiz": "the-impossible-quiz",
    "krunker-io": "krunker",
    "geometrydash": "geometry-dash",
    "gulper-io": "gulper",
    "paper-io-2": "paper-io",
    "motox3m": "moto-x3m"
  };

  const ALL_GAMES = Object.keys(GAME_CATEGORIES);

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
  // COSMETICS
  // ==========================================

  const COSMETICS = [
    { id: "blue-cap", name: "Blue Cap", icon: "🧢", rarity: "Common", slot: "hat" },
    { id: "cool-glasses", name: "Cool Glasses", icon: "🕶️", rarity: "Common", slot: "glasses" },
    { id: "red-bow", name: "Red Bow", icon: "🎀", rarity: "Common", slot: "hat" },
    { id: "headphones", name: "Headphones", icon: "🎧", rarity: "Uncommon", slot: "hat" },
    { id: "golden-shades", name: "Golden Shades", icon: "😎", rarity: "Uncommon", slot: "glasses" },
    { id: "golden-crown", name: "Golden Crown", icon: "👑", rarity: "Rare", slot: "hat" },
    { id: "wizard-hat", name: "Wizard Hat", icon: "🧙", rarity: "Rare", slot: "hat" },
    { id: "diamond-aura", name: "Diamond Aura", icon: "💎", rarity: "Epic", slot: "effect" },
    { id: "lightning-aura", name: "Lightning Aura", icon: "⚡", rarity: "Epic", slot: "effect" },
    { id: "dragon-wings", name: "Dragon Wings", icon: "🐉", rarity: "Legendary", slot: "effect" },
    { id: "galaxy-crown", name: "Galaxy Crown", icon: "🌌", rarity: "Legendary", slot: "hat" }
  ];

  const COSMETIC_PRICES = {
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
  };

  const RARITIES = [
    "Common",
    "Uncommon",
    "Rare",
    "Epic",
    "Legendary"
  ];

  const PACKS = {
    basic: {
      name: "Basic Pack",
      price: 150,
      minRarity: 0,
      maxRarity: 1
    },
    rare: {
      name: "Rare Pack",
      price: 350,
      minRarity: 2,
      maxRarity: 4
    },
    legendary: {
      name: "Legendary Pack",
      price: 750,
      minRarity: 3,
      maxRarity: 4
    }
  };

  // ==========================================
  // PLAYTIME REWARD SETTINGS
  // ==========================================

  const PLAYTIME_SETTINGS = {
    xpInterval: 10 * 60,       // 10 minutes
    xpReward: 25,

    tokenInterval: 15 * 60,    // 15 minutes
    tokenReward: 25,

    saveInterval: 5            // Save every 5 seconds
  };

  // ==========================================
  // DEFAULT PLAYER DATA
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
      effect: null
    },

    // Playtime tracking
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

      if (!saved) return cloneDefault();

      const parsed = JSON.parse(saved);

      const data = {
        ...cloneDefault(),
        ...parsed
      };

      data.achievements = Array.isArray(parsed.achievements)
        ? parsed.achievements
        : Array.isArray(parsed.unlockedAchievements)
          ? parsed.unlockedAchievements
          : [];

      data.visitedGames = Array.isArray(parsed.visitedGames)
        ? parsed.visitedGames
        : [];

      data.visitedCategories = Array.isArray(parsed.visitedCategories)
        ? parsed.visitedCategories
        : [];

      data.cosmetics = Array.isArray(parsed.cosmetics)
        ? parsed.cosmetics
        : [];

      data.equipped = {
        ...DEFAULT_PROGRESS.equipped,
        ...(parsed.equipped || {})
      };

      data.xp = Number(data.xp) || 0;
      data.level = Math.max(1, Number(data.level) || 1);
      data.tokens = Math.max(0, Number(data.tokens) || 0);

      data.playtimeSeconds = Math.max(
        0,
        Number(data.playtimeSeconds) || 0
      );

      data.playtimeXPClaimed = Math.max(
        0,
        Number(data.playtimeXPClaimed) || 0
      );

      data.playtimeSTClaimed = Math.max(
        0,
        Number(data.playtimeSTClaimed) || 0
      );

      // Convert old game aliases to canonical IDs.
      data.visitedGames = [...new Set(
        data.visitedGames.map(game => GAME_ALIASES[game] || game)
      )];

      return data;

    } catch (error) {
      console.error("Could not load Squishlish progress:", error);
      return cloneDefault();
    }
  }

  let progress = loadProgress();

  // notify=false saves without triggering page refresh listeners.
  function save(notify = true) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error("Could not save Squishlish progress:", error);
    }

    if (notify) {
      window.dispatchEvent(new CustomEvent("squishlish:update"));
    }
  }

  // ==========================================
  // NOTIFICATIONS
  // ==========================================

  function setupNotifications() {
    if (document.getElementById("squishlish-notifications")) return;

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
    const container = document.getElementById("squishlish-notifications");

    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "squishlish-toast";

    const iconElement = document.createElement("div");
    iconElement.className = "squishlish-toast-icon";
    iconElement.textContent = icon;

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

  // Achievement notification
  window.addEventListener("squishlish:achievement", event => {
    const item = event.detail;

    showNotification(
      item.icon,
      "🏆 ACHIEVEMENT UNLOCKED!",
      item.title,
      `+${item.rewardXP} XP  ·  +${item.rewardST} SquishTokens`
    );
  });

  // Level-up notification
  window.addEventListener("squishlish:levelup", event => {
    showNotification(
      "⬆️",
      "LEVEL UP!",
      `You reached Level ${event.detail.level}!`,
      "+50 SquishTokens"
    );
  });

  // Cosmetic notification
  window.addEventListener("squishlish:cosmetic", event => {
    showNotification(
      event.detail.icon,
      "✨ NEW COSMETIC!",
      event.detail.name,
      `${event.detail.rarity} cosmetic unlocked`
    );
  });

  // Playtime notification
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

    if (!Number.isFinite(amount) || amount <= 0) return;

    progress.xp += amount;

    while (progress.xp >= nextLevelXP(progress.level)) {
      progress.xp -= nextLevelXP(progress.level);
      progress.level += 1;

      progress.tokens += 50;

      window.dispatchEvent(new CustomEvent("squishlish:levelup", {
        detail: {
          level: progress.level
        }
      }));

      // Every fifth level awards one unowned cosmetic.
      if (progress.level % 5 === 0) {
        const available = COSMETICS.filter(
          item => !progress.cosmetics.includes(item.id)
        );

        if (available.length) {
          const reward = available[
            Math.floor(Math.random() * available.length)
          ];

          progress.cosmetics.push(reward.id);

          window.dispatchEvent(new CustomEvent("squishlish:cosmetic", {
            detail: reward
          }));
        }
      }
    }

    save();
    checkAchievements();
  }

  // ==========================================
  // ACHIEVEMENT UNLOCKING
  // ==========================================

  function unlockAchievement(id) {
    const item = ACHIEVEMENTS.find(
      achievement => achievement.id === id
    );

    if (!item || progress.achievements.includes(id)) {
      return false;
    }

    // Save the achievement before awarding XP.
    progress.achievements.push(id);
    progress.tokens += item.rewardST;

    save();

    window.dispatchEvent(new CustomEvent("squishlish:achievement", {
      detail: item
    }));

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

    if (gameCount >= 1) unlockAchievement("first-game");
    if (gameCount >= 5) unlockAchievement("explorer");
    if (gameCount >= 10) unlockAchievement("game-collector");
    if (gameCount >= ALL_GAMES.length) unlockAchievement("legend");

    if (categoryCount >= 1) unlockAchievement("category-hopper");
    if (categoryCount >= ALL_CATEGORIES.length) {
      unlockAchievement("all-rounder");
    }

    if (ALL_CATEGORIES.every(category =>
      visitedGameCategories.has(category)
    )) {
      unlockAchievement("everything");
    }

    if (cosmeticCount >= 1) unlockAchievement("first-cosmetic");
    if (cosmeticCount >= 3) unlockAchievement("style-starter");
    if (cosmeticCount >= 5) unlockAchievement("wardrobe");
  }

  // ==========================================
  // PLAYTIME TRACKING
  // ==========================================

  let lastPlaytimeTick = Date.now();

  let wasPlaytimeActive =
    document.visibilityState === "visible" &&
    document.hasFocus();

  let lastPlaytimeSave = Math.floor(
    progress.playtimeSeconds / PLAYTIME_SETTINGS.saveInterval
  );

  function isPlaytimeActive() {
    return (
      document.visibilityState === "visible" &&
      document.hasFocus()
    );
  }

  // Award rewards based on accumulated active playtime.
  function processPlaytimeRewards() {

    // XP: every 10 minutes.
    const xpIntervals = Math.floor(
      progress.playtimeSeconds / PLAYTIME_SETTINGS.xpInterval
    );

    while (progress.playtimeXPClaimed < xpIntervals) {
      progress.playtimeXPClaimed++;

      awardXP(PLAYTIME_SETTINGS.xpReward);

      window.dispatchEvent(new CustomEvent("squishlish:playtime", {
        detail: {
          type: "xp",
          amount: PLAYTIME_SETTINGS.xpReward
        }
      }));
    }

    // SquishTokens: every 15 minutes.
    const tokenIntervals = Math.floor(
      progress.playtimeSeconds / PLAYTIME_SETTINGS.tokenInterval
    );

    while (progress.playtimeSTClaimed < tokenIntervals) {
      progress.playtimeSTClaimed++;

      progress.tokens += PLAYTIME_SETTINGS.tokenReward;

      save();

      window.dispatchEvent(new CustomEvent("squishlish:playtime", {
        detail: {
          type: "tokens",
          amount: PLAYTIME_SETTINGS.tokenReward
        }
      }));
    }
  }

  // Record the time since the previous tick.
  function recordPlaytime() {
    const now = Date.now();
    const activeNow = isPlaytimeActive();

    if (wasPlaytimeActive && activeNow) {
      // Cap the elapsed time to avoid counting long browser pauses.
      const elapsed = Math.max(
        0,
        Math.min((now - lastPlaytimeTick) / 1000, 2)
      );

      if (elapsed > 0) {
        progress.playtimeSeconds += elapsed;

        processPlaytimeRewards();

        // Save playtime periodically without refreshing page UI.
        const currentSaveBucket = Math.floor(
          progress.playtimeSeconds / PLAYTIME_SETTINGS.saveInterval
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

  // Run the playtime clock.
  setInterval(recordPlaytime, 1000);

  // Pause/resume cleanly when the tab or browser loses focus.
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

  // Save the final playtime when leaving or refreshing a page.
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

    return {
      success: true,
      message: `${cosmetic.name} purchased!`,
      cosmetic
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

    window.dispatchEvent(new CustomEvent("squishlish:cosmetic", {
      detail: reward
    }));

    return {
      success: true,
      message: `You got ${reward.name}!`,
      cosmetic: reward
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

    progress.equipped[cosmetic.slot] = id;

    save();

    return {
      success: true,
      message: `${cosmetic.name} equipped!`,
      cosmetic
    };
  }

  function unequipCosmetic(slot) {
    if (!Object.prototype.hasOwnProperty.call(progress.equipped, slot)) {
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
  // PUBLIC API
  // ==========================================

  window.Squishlish = {

    // Player data
    getProgress: () => progress,

    // Achievement definitions
    getAchievements: () => ACHIEVEMENTS,
    achievements: ACHIEVEMENTS,

    get unlockedAchievements() {
      return progress.achievements;
    },

    // XP and level information
    nextLevelXP,

    // Progress actions
    awardXP,
    unlockAchievement,
    checkAchievements,
    trackCurrentPage,

    // Cosmetic information
    getCosmetics: () => COSMETICS,
    getCosmetic,
    getOwnedCosmetics,
    getCosmeticPrices: () => COSMETIC_PRICES,
    ownsCosmetic,

    // Cosmetic actions
    buyCosmetic,
    equipCosmetic,
    unequipCosmetic,

    // Booster packs
    getPacks: () => PACKS,
    openPack,

    // Playtime information
    getPlaytime: () => ({
      totalSeconds: progress.playtimeSeconds,
      totalMinutes: Math.floor(progress.playtimeSeconds / 60),
      xpClaimed: progress.playtimeXPClaimed,
      tokensClaimed: progress.playtimeSTClaimed,
      nextXPReward:
        PLAYTIME_SETTINGS.xpInterval -
        (progress.playtimeSeconds % PLAYTIME_SETTINGS.xpInterval),
      nextTokenReward:
        PLAYTIME_SETTINGS.tokenInterval -
        (progress.playtimeSeconds % PLAYTIME_SETTINGS.tokenInterval)
    }),

    // Useful constants
    allGames: ALL_GAMES,
    allCategories: ALL_CATEGORIES
  };

  // Track the current page only after all listeners are ready.
  trackCurrentPage();

})();
