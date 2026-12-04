
(() => {
  "use strict";

  // ==========================================
  // SQUISHLISH PROGRESSION SYSTEM
  // Achievements, XP, levels, SquishTokens,
  // cosmetics, booster packs and notifications
  // ==========================================

  const STORAGE_KEY = "squishlishProgress";

  // ------------------------------------------
  // ACHIEVEMENTS
  // ------------------------------------------

  const ACHIEVEMENTS = [
    {
      id: "welcome",
      title: "Welcome Aboard",
      description: "Visit the Squishlish homepage for the first time.",
      icon: "👋",
      xp: 50,
      tokens: 25
    },
    {
      id: "bookworm",
      title: "Bookworm",
      description: "Visit the game library for the first time.",
      icon: "📚",
      xp: 50,
      tokens: 25
    },
    {
      id: "first-game",
      title: "Let's Play!",
      description: "Open your first game page.",
      icon: "🎮",
      xp: 50,
      tokens: 25
    },
    {
      id: "explorer",
      title: "Explorer",
      description: "Visit 5 different game pages.",
      icon: "🧭",
      xp: 100,
      tokens: 50
    },
    {
      id: "game-collector",
      title: "Game Collector",
      description: "Visit 10 different game pages.",
      icon: "🏅",
      xp: 200,
      tokens: 100
    },
    {
      id: "legend",
      title: "Squishlish Legend",
      description: "Visit every game page on the website.",
      icon: "🏆",
      xp: 500,
      tokens: 250
    },
    {
      id: "category-hopper",
      title: "Category Hopper",
      description: "Visit a game category page for the first time.",
      icon: "🗂️",
      xp: 50,
      tokens: 25
    },
    {
      id: "all-rounder",
      title: "All-Rounder",
      description: "Visit all 5 game categories.",
      icon: "🌈",
      xp: 150,
      tokens: 75
    },
    {
      id: "everything",
      title: "A Bit of Everything",
      description: "Visit at least one game page in every category.",
      icon: "🎯",
      xp: 200,
      tokens: 100
    }
  ];

  // ------------------------------------------
  // GAME AND CATEGORY TRACKING
  // ------------------------------------------

  // These are the game's page filenames without .html.
  // Aliases are included to support common filename variations.

  const GAME_CATEGORIES = {
    "flappy-bird": "arcade",
    "flappybird": "arcade",

    "slope": "arcade",
    "slope-3d": "arcade",

    "crossy-road": "arcade",
    "crossyroad": "arcade",

    "stickman-hook": "arcade",
    "stickmanhook": "arcade",

    "level-devil": "puzzle",
    "leveldevil": "puzzle",

    "fireboy-and-watergirl": "puzzle",
    "fireboy-watergirl": "puzzle",

    "the-impossible-quiz": "puzzle",
    "impossible-quiz": "puzzle",

    "krunker": "action",
    "krunker-io": "action",

    "geometry-dash": "action",
    "geometrydash": "action",

    "gulper": "multiplayer",
    "gulper-io": "multiplayer",

    "paper-io": "multiplayer",
    "paper-io-2": "multiplayer",

    "moto-x3m": "racing",
    "motox3m": "racing",

    "polytrack": "racing"
  };

  const ALL_CATEGORIES = [
    "arcade",
    "racing",
    "puzzle",
    "action",
    "multiplayer"
  ];

  const ALL_GAMES = [
    "flappy-bird",
    "slope",
    "crossy-road",
    "stickman-hook",
    "level-devil",
    "fireboy-and-watergirl",
    "the-impossible-quiz",
    "krunker",
    "geometry-dash",
    "gulper",
    "paper-io",
    "moto-x3m",
    "polytrack"
  ];

  // ------------------------------------------
  // COSMETICS
  // ------------------------------------------

  const COSMETICS = [
    {
      id: "blue-cap",
      name: "Blue Cap",
      icon: "🧢",
      rarity: "Common",
      slot: "hat"
    },
    {
      id: "cool-glasses",
      name: "Cool Glasses",
      icon: "🕶️",
      rarity: "Common",
      slot: "glasses"
    },
    {
      id: "red-bow",
      name: "Red Bow",
      icon: "🎀",
      rarity: "Common",
      slot: "hat"
    },
    {
      id: "headphones",
      name: "Headphones",
      icon: "🎧",
      rarity: "Uncommon",
      slot: "hat"
    },
    {
      id: "golden-shades",
      name: "Golden Shades",
      icon: "😎",
      rarity: "Uncommon",
      slot: "glasses"
    },
    {
      id: "golden-crown",
      name: "Golden Crown",
      icon: "👑",
      rarity: "Rare",
      slot: "hat"
    },
    {
      id: "wizard-hat",
      name: "Wizard Hat",
      icon: "🧙",
      rarity: "Rare",
      slot: "hat"
    },
    {
      id: "diamond-aura",
      name: "Diamond Aura",
      icon: "💎",
      rarity: "Epic",
      slot: "effect"
    },
    {
      id: "lightning-aura",
      name: "Lightning Aura",
      icon: "⚡",
      rarity: "Epic",
      slot: "effect"
    },
    {
      id: "dragon-wings",
      name: "Dragon Wings",
      icon: "🐉",
      rarity: "Legendary",
      slot: "effect"
    },
    {
      id: "galaxy-crown",
      name: "Galaxy Crown",
      icon: "🌌",
      rarity: "Legendary",
      slot: "hat"
    }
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

  // ------------------------------------------
  // BOOSTER PACKS
  // ------------------------------------------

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

  const RARITIES = [
    "Common",
    "Uncommon",
    "Rare",
    "Epic",
    "Legendary"
  ];

  // ------------------------------------------
  // DEFAULT PLAYER DATA
  // ------------------------------------------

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
    }
  };

  // ------------------------------------------
  // LOAD AND SAVE PROGRESS
  // ------------------------------------------

  function loadProgress() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) {
        return structuredClone(DEFAULT_PROGRESS);
      }

      const parsed = JSON.parse(saved);

      return {
        ...structuredClone(DEFAULT_PROGRESS),
        ...parsed,

        achievements: Array.isArray(parsed.achievements)
          ? parsed.achievements
          : [],

        visitedGames: Array.isArray(parsed.visitedGames)
          ? parsed.visitedGames
          : [],

        visitedCategories: Array.isArray(parsed.visitedCategories)
          ? parsed.visitedCategories
          : [],

        cosmetics: Array.isArray(parsed.cosmetics)
          ? parsed.cosmetics
          : [],

        equipped: {
          ...DEFAULT_PROGRESS.equipped,
          ...(parsed.equipped || {})
        }
      };
    } catch (error) {
      console.error("Could not load Squishlish progress:", error);
      return structuredClone(DEFAULT_PROGRESS);
    }
  }

  let progress = loadProgress();

  function save() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.error("Could not save Squishlish progress:", error);
    }
  }

  // ------------------------------------------
  // NOTIFICATION SYSTEM
  // ------------------------------------------

  function setupNotifications() {
    if (document.getElementById("squishlish-notifications")) {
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
        gap: 14px;
        padding: 16px;
        background: #242440;
        border: 1px solid #a78bfa;
        border-radius: 14px;
        color: #ffffff;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
        font-family: Arial, sans-serif;
        pointer-events: auto;
        animation: squishlish-slide-in 0.35s ease forwards;
      }

      .squishlish-toast.removing {
        animation: squishlish-slide-out 0.3s ease forwards;
      }

      .squishlish-toast-icon {
        font-size: 32px;
        flex-shrink: 0;
      }

      .squishlish-toast-content {
        flex: 1;
        min-width: 0;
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
        background: transparent;
        border: none;
        color: #aaa8bf;
        font-size: 20px;
        cursor: pointer;
        padding: 4px;
        align-self: flex-start;
      }

      .squishlish-toast-close:hover {
        color: #ffffff;
      }

      @keyframes squishlish-slide-in {
        from {
          opacity: 0;
          transform: translateX(30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes squishlish-slide-out {
        from {
          opacity: 1;
          transform: translateX(0);
        }
        to {
          opacity: 0;
          transform: translateX(30px);
        }
      }

      @media (max-width: 480px) {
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

  function showNotification({
    icon = "🎮",
    heading = "SQUISHLISH",
    title = "",
    rewards = ""
  }) {
    const container = document.getElementById(
      "squishlish-notifications"
    );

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

    const closeButton = document.createElement("button");
    closeButton.className = "squishlish-toast-close";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Close notification");

    content.appendChild(headingElement);
    content.appendChild(titleElement);
    content.appendChild(rewardsElement);

    toast.appendChild(iconElement);
    toast.appendChild(content);
    toast.appendChild(closeButton);

    container.appendChild(toast);

    let removed = false;

    function removeToast() {
      if (removed) return;
      removed = true;

      toast.classList.add("removing");

      setTimeout(() => {
        toast.remove();
      }, 300);
    }

    closeButton.addEventListener("click", removeToast);

    setTimeout(removeToast, 5000);
  }

  function showAchievementNotification(achievement) {
    showNotification({
      icon: achievement.icon,
      heading: "🏆 ACHIEVEMENT UNLOCKED!",
      title: achievement.title,
      rewards: `+${achievement.xp} XP  ·  +${achievement.tokens} SquishTokens`
    });
  }

  function showLevelNotification(level) {
    showNotification({
      icon: "⬆️",
      heading: "LEVEL UP!",
      title: `You reached Level ${level}!`,
      rewards: "+50 SquishTokens"
    });
  }

  function showCosmeticNotification(cosmetic) {
    showNotification({
      icon: cosmetic.icon,
      heading: "✨ NEW COSMETIC!",
      title: cosmetic.name,
      rewards: `${cosmetic.rarity} cosmetic unlocked`
    });
  }

  // Set up notifications BEFORE tracking the current page.
  setupNotifications();

  window.addEventListener(
    "squishlish:achievement",
    event => showAchievementNotification(event.detail)
  );

  window.addEventListener(
    "squishlish:levelup",
    event => showLevelNotification(event.detail.level)
  );

  window.addEventListener(
    "squishlish:cosmetic",
    event => showCosmeticNotification(event.detail)
  );

  // ------------------------------------------
  // XP AND LEVEL SYSTEM
  // ------------------------------------------

  function xpRequiredForLevel(level) {
    return 100 + (level - 1) * 25;
  }

  function awardXP(amount) {
    amount = Number(amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      return;
    }

    progress.xp += amount;

    while (progress.xp >= xpRequiredForLevel(progress.level)) {
      progress.xp -= xpRequiredForLevel(progress.level);

      progress.level += 1;
      progress.tokens += 50;

      window.dispatchEvent(
        new CustomEvent("squishlish:levelup", {
          detail: {
            level: progress.level
          }
        })
      );

      // Every 5 levels, award a free cosmetic.
      if (progress.level % 5 === 0) {
        const available = COSMETICS.filter(
          item => !progress.cosmetics.includes(item.id)
        );

        if (available.length > 0) {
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
  }

  // ------------------------------------------
  // ACHIEVEMENT UNLOCKING
  // ------------------------------------------

  function unlockAchievement(id) {
    const achievement = ACHIEVEMENTS.find(
      item => item.id === id
    );

    if (!achievement) return false;

    if (progress.achievements.includes(id)) {
      return false;
    }

    progress.achievements.push(id);

    progress.tokens += achievement.tokens;

    awardXP(achievement.xp);

    window.dispatchEvent(
      new CustomEvent("squishlish:achievement", {
        detail: achievement
      })
    );

    save();

    return true;
  }

  function checkAchievements() {
    const gameCount = progress.visitedGames.length;
    const categoryCount = progress.visitedCategories.length;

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

    const visitedGameCategories = new Set(
      progress.visitedGames
        .map(game => GAME_CATEGORIES[game])
        .filter(Boolean)
    );

    if (
      ALL_CATEGORIES.every(category =>
        visitedGameCategories.has(category)
      )
    ) {
      unlockAchievement("everything");
    }
  }

  // ------------------------------------------
  // CURRENT PAGE TRACKING
  // ------------------------------------------

  function trackCurrentPage() {
    const filename = window.location.pathname
      .split("/")
      .pop()
      .toLowerCase();

    const page = filename.replace(/\.html$/, "");

    // Homepage
    if (
      filename === "" ||
      page === "index"
    ) {
      unlockAchievement("welcome");
    }

    // Game library
    if (page === "library") {
      unlockAchievement("bookworm");
    }

    // Category pages
    if (ALL_CATEGORIES.includes(page)) {
      if (!progress.visitedCategories.includes(page)) {
        progress.visitedCategories.push(page);
      }
    }

    // Game pages
    if (GAME_CATEGORIES[page]) {
      if (!progress.visitedGames.includes(page)) {
        progress.visitedGames.push(page);
      }
    }

    save();
    checkAchievements();
    save();
  }

  // ------------------------------------------
  // COSMETIC HELPERS
  // ------------------------------------------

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

  // ------------------------------------------
  // BUYING COSMETICS
  // ------------------------------------------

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

    if (typeof price !== "number") {
      return {
        success: false,
        message: "This cosmetic is not available for purchase."
      };
    }

    if (progress.tokens < price) {
      return {
        success: false,
        message: "Not enough SquishTokens!"
      };
    }

    progress.tokens -= price;
    progress.cosmetics.push(id);

    save();

    return {
      success: true,
      message: `${cosmetic.name} purchased!`,
      cosmetic
    };
  }

  // ------------------------------------------
  // BOOSTER PACKS
  // ------------------------------------------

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

    if (available.length === 0) {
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

    window.dispatchEvent(
      new CustomEvent("squishlish:cosmetic", {
        detail: reward
      })
    );

    return {
      success: true,
      message: `You got ${reward.name}!`,
      cosmetic: reward
    };
  }

  // ------------------------------------------
  // EQUIPPING COSMETICS
  // ------------------------------------------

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
    if (!Object.prototype.hasOwnProperty.call(
      progress.equipped,
      slot
    )) {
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

  // ------------------------------------------
  // PUBLIC API
  // ------------------------------------------

  window.Squishlish = {
    // Player data
    getProgress: () => progress,
    getAchievements: () => ACHIEVEMENTS,
    getCosmetics: () => COSMETICS,
    getPacks: () => PACKS,
    getCosmeticPrices: () => COSMETIC_PRICES,

    // XP and achievements
    awardXP,
    unlockAchievement,
    checkAchievements,

    // Cosmetics
    getCosmetic,
    getOwnedCosmetics,
    ownsCosmetic,
    buyCosmetic,
    equipCosmetic,
    unequipCosmetic,

    // Booster packs
    openPack,

    // Tracking
    trackCurrentPage,

    // Useful constants
    allGames: ALL_GAMES,
    allCategories: ALL_CATEGORIES
  };

  // ------------------------------------------
  // START TRACKING
  // ------------------------------------------

  trackCurrentPage();

})();
