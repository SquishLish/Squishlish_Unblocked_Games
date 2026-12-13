
(() => {
    "use strict";

    // ============================================
    // SQUISHLISH GLOBAL LEADERBOARDS
    // ============================================

    // REPLACE THESE TWO VALUES WITH YOUR OWN.
    const SUPABASE_URL = "https://khhbhifvhzopjyogvfvw.supabase.co/rest/v1/";
    const SUPABASE_KEY = "sb_publishable_toNcb4qQkHRzUd0xJtx-MA_YmkkHd-B";

    const TABLE = "leaderboard_players";
    const STORAGE_KEY = "squishlishProgress";

    // ============================================
    // INITIAL SETUP
    // ============================================

    const $ = id => document.getElementById(id);

    if (
        !window.supabase ||
        !window.supabase.createClient
    ) {
        showError("The Supabase library did not load. Check your internet connection.");
        return;
    }

    if (
        SUPABASE_URL.includes("YOUR_") ||
        SUPABASE_KEY.includes("YOUR_")
    ) {
        showError("Add your Supabase project URL and publishable key to leaderboard.js.");
        return;
    }

    const db = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY,
        {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: false
            }
        }
    );

    let currentUser = null;
    let currentUsername = "";
    let currentCategory = "level";
    let profileReady = false;
    let syncing = false;
    let syncTimer = null;

    const CATEGORIES = {
        level: {
            column: "level",
            label: "Level",
            heading: "Level",
            format: value => "Level " + number(value)
        },

        xp: {
            column: "xp_total",
            label: "Total XP",
            heading: "Total XP",
            format: value => number(value).toLocaleString() + " XP"
        },

        achievements: {
            column: "achievements_count",
            label: "Achievements",
            heading: "Achievements",
            format: value => number(value).toLocaleString()
        },

        cosmetics: {
            column: "cosmetics_count",
            label: "Cosmetics",
            heading: "Cosmetics",
            format: value => number(value).toLocaleString()
        },

        games: {
            column: "games_played",
            label: "Games visited",
            heading: "Games",
            format: value => number(value).toLocaleString()
        },

        playtime: {
            column: "playtime_seconds",
            label: "Playtime",
            heading: "Playtime",
            format: value => formatTime(value)
        }
    };

    // ============================================
    // HELPERS
    // ============================================

    function number(value, fallback = 0) {
        const result = Number(value);

        return Number.isFinite(result)
            ? result
            : fallback;
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    function formatTime(seconds) {
        seconds = Math.max(0, number(seconds));

        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);

        if (hours > 0) {
            return hours + "h " + minutes + "m";
        }

        if (minutes > 0) {
            return minutes + "m";
        }

        return Math.floor(seconds) + "s";
    }

    function showMessage(message, type = "") {
        const element = $("accountMessage");

        if (!element) return;

        element.textContent = message;
        element.className = "message " + type;
    }

    function showError(message) {
        console.error("[Squishlish Leaderboard]", message);

        const status = $("connectionStatus");
        const leaderboardStatus = $("leaderboardStatus");

        if (status) status.textContent = "Error";

        if (leaderboardStatus) {
            leaderboardStatus.textContent = "Connection error";
        }

        showMessage(message, "error");

        const body = $("leaderboardBody");

        if (body) {
            body.innerHTML = `
                <tr>
                    <td colspan="5">
                        <div class="empty-state">
                            ${escapeHTML(message)}
                        </div>
                    </td>
                </tr>
            `;
        }
    }

    // ============================================
    // READ LOCAL SQUISHLISH PROGRESS
    // ============================================

    function readLocalProgress() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) return {};

            const parsed = JSON.parse(saved);

            if (
                !parsed ||
                typeof parsed !== "object" ||
                Array.isArray(parsed)
            ) {
                return {};
            }

            return parsed;

        } catch (error) {
            console.error("Could not read local progress:", error);
            return {};
        }
    }

    function calculateTotalXP(level, currentXP) {
        level = Math.max(1, Math.floor(number(level, 1)));
        currentXP = Math.max(0, number(currentXP));

        // XP needed for each previous level:
        // Level 1 = 100
        // Level 2 = 125
        // Level 3 = 150
        // etc.

        const previousLevels = level - 1;

        const previousXP =
            previousLevels * 100 +
            25 * previousLevels * (previousLevels - 1) / 2;

        return Math.floor(previousXP + currentXP);
    }

    function getLocalStats() {
        const progress = readLocalProgress();

        const level = Math.max(
            1,
            Math.floor(number(progress.level, 1))
        );

        const xp = Math.max(0, number(progress.xp));

        const achievements = Array.isArray(progress.achievements)
            ? [...new Set(progress.achievements)]
            : [];

        const cosmetics = Array.isArray(progress.cosmetics)
            ? [...new Set(progress.cosmetics)]
            : [];

        const games = Array.isArray(progress.visitedGames)
            ? [...new Set(progress.visitedGames)]
            : [];

        return {
            level,
            xp_total: calculateTotalXP(level, xp),
            achievements_count: achievements.length,
            cosmetics_count: cosmetics.length,
            games_played: games.length,
            playtime_seconds: Math.max(
                0,
                Math.floor(number(progress.playtimeSeconds))
            )
        };
    }

    // ============================================
    // AUTHENTICATION
    // ============================================

    async function connectPlayer() {
        showMessage("Connecting to the global leaderboard...");

        const sessionResult = await db.auth.getSession();

        if (sessionResult.error) {
            throw sessionResult.error;
        }

        let session = sessionResult.data.session;

        // Create an anonymous player if this browser
        // does not already have a saved session.

        if (!session) {
            const result = await db.auth.signInAnonymously();

            if (result.error) {
                throw result.error;
            }

            session = result.data.session;
        }

        if (!session || !session.user) {
            throw new Error("Could not create a player session.");
        }

        currentUser = session.user;

        $("connectionStatus").textContent = "Connected";

        return currentUser;
    }

    // ============================================
    // LOAD THE PLAYER'S DATABASE PROFILE
    // ============================================

    async function loadOwnProfile() {
        const { data, error } = await db
            .from(TABLE)
            .select("*")
            .eq("user_id", currentUser.id)
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            profileReady = false;
            currentUsername = "";

            $("usernameInput").value = "";
            showMessage("Choose a username to join the global rankings.");

            return null;
        }

        profileReady = true;
        currentUsername = data.username;

        $("usernameInput").value = data.username;

        showMessage(
            "You're registered as " + data.username + ".",
            "success"
        );

        updatePersonalStats(data);

        return data;
    }

    // ============================================
    // SAVE / CHANGE USERNAME
    // ============================================

    async function saveUsername(event) {
        event.preventDefault();

        if (!currentUser) {
            showMessage("You are not connected yet.", "error");
            return;
        }

        const input = $("usernameInput");
        const button = $("usernameButton");

        const username = input.value.trim();

        const valid = /^[A-Za-z0-9_]{3,16}$/.test(username);

        if (!valid) {
            showMessage(
                "Use 3–16 characters: letters, numbers and underscores only.",
                "error"
            );
            return;
        }

        button.disabled = true;
        button.textContent = "Saving...";

        try {
            const localStats = getLocalStats();

            const { error } = await db
                .from(TABLE)
                .upsert(
                    {
                        user_id: currentUser.id,
                        username,
                        ...localStats
                    },
                    {
                        onConflict: "user_id"
                    }
                );

            if (error) throw error;

            currentUsername = username;
            profileReady = true;

            showMessage(
                "Username saved! Welcome to the global rankings.",
                "success"
            );

            $("connectionStatus").textContent = "Connected";

            await syncMyStats();
            await loadLeaderboard();

        } catch (error) {
            console.error(error);

            if (error.code === "23505") {
                showMessage(
                    "That username is already taken. Try another one.",
                    "error"
                );
            } else {
                showMessage(
                    error.message || "Could not save your username.",
                    "error"
                );
            }

        } finally {
            button.disabled = false;
            button.textContent = "Save Username";
        }
    }

    // ============================================
    // KEEP SCORES FROM DROPPING ON A LOCAL RESET
    // ============================================

    function mergeStats(localStats, remoteProfile) {
        if (!remoteProfile) return localStats;

        return {
            level: Math.max(
                number(localStats.level),
                number(remoteProfile.level, 1)
            ),

            xp_total: Math.max(
                number(localStats.xp_total),
                number(remoteProfile.xp_total)
            ),

            achievements_count: Math.max(
                number(localStats.achievements_count),
                number(remoteProfile.achievements_count)
            ),

            cosmetics_count: Math.max(
                number(localStats.cosmetics_count),
                number(remoteProfile.cosmetics_count)
            ),

            games_played: Math.max(
                number(localStats.games_played),
                number(remoteProfile.games_played)
            ),

            playtime_seconds: Math.max(
                number(localStats.playtime_seconds),
                number(remoteProfile.playtime_seconds)
            )
        };
    }

    // ============================================
    // SYNCHRONIZE PLAYER STATISTICS
    // ============================================

    async function syncMyStats() {
        if (!currentUser || !profileReady || syncing) {
            return;
        }

        syncing = true;

        try {
            const { data: existing, error: readError } = await db
                .from(TABLE)
                .select("*")
                .eq("user_id", currentUser.id)
                .maybeSingle();

            if (readError) throw readError;

            if (!existing) {
                profileReady = false;
                showMessage("Your player entry was not found. Save your username again.", "error");
                return;
            }

            const localStats = getLocalStats();
            const mergedStats = mergeStats(localStats, existing);

            const { data, error } = await db
                .from(TABLE)
                .update(mergedStats)
                .eq("user_id", currentUser.id)
                .select()
                .single();

            if (error) throw error;

            updatePersonalStats(data);

            $("syncStatus").textContent =
                new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                });

            $("connectionStatus").textContent = "Connected";

        } catch (error) {
            console.error("Leaderboard sync failed:", error);

            $("connectionStatus").textContent = "Sync error";

            showMessage(
                "Could not synchronize your progress. " +
                (error.message || ""),
                "error"
            );

        } finally {
            syncing = false;
        }
    }

    function scheduleSync() {
        if (!profileReady) return;

        clearTimeout(syncTimer);

        syncTimer = setTimeout(() => {
            syncMyStats();
        }, 1500);
    }

    // ============================================
    // PERSONAL STATISTICS DISPLAY
    // ============================================

    function updatePersonalStats(data) {
        if (!data) return;

        $("myLevel").textContent =
            number(data.level, 1).toLocaleString();

        $("myXP").textContent =
            number(data.xp_total).toLocaleString();

        $("myAchievements").textContent =
            number(data.achievements_count).toLocaleString();

        $("myCosmetics").textContent =
            number(data.cosmetics_count).toLocaleString();
    }

    // ============================================
    // LEADERBOARD QUERY
    // ============================================

    async function loadLeaderboard() {
        const config = CATEGORIES[currentCategory];

        if (!config) return;

        $("leaderboardStatus").textContent = "Loading rankings...";
        $("scoreHeading").textContent = config.heading;

        const body = $("leaderboardBody");

        body.innerHTML = `
            <tr>
                <td colspan="5">
                    <div class="empty-state">Loading players...</div>
                </td>
            </tr>
        `;

        try {
            let query = db
                .from(TABLE)
                .select(
                    "user_id, username, level, xp_total, achievements_count, cosmetics_count, games_played, playtime_seconds"
                )
                .order(config.column, {
                    ascending: false
                })
                .limit(100);

            // Add a useful tie-breaker.
            if (currentCategory !== "xp") {
                query = query.order("xp_total", {
                    ascending: false
                });
            }

            const { data, error } = await query;

            if (error) throw error;

            renderLeaderboard(data || [], config);

            $("leaderboardStatus").textContent =
                (data || []).length + " players shown";

        } catch (error) {
            console.error("Could not load leaderboard:", error);

            $("leaderboardStatus").textContent = "Could not load rankings";

            body.innerHTML = `
                <tr>
                    <td colspan="5">
                        <div class="empty-state">
                            Could not load the rankings.
                            Check your Supabase setup and database policies.
                        </div>
                    </td>
                </tr>
            `;
        }
    }

    // ============================================
    // RENDER RANKINGS
    // ============================================

    function renderLeaderboard(players, config) {
        const body = $("leaderboardBody");

        body.innerHTML = "";

        if (!players.length) {
            body.innerHTML = `
                <tr>
                    <td colspan="5">
                        <div class="empty-state">
                            No players yet. Be the first to join!
                        </div>
                    </td>
                </tr>
            `;

            $("playerRank").textContent = "—";
            return;
        }

        let ownRank = null;

        players.forEach((player, index) => {
            const rank = index + 1;
            const isMe = player.user_id === currentUser?.id;

            if (isMe) ownRank = rank;

            let rankLabel = "#" + rank;

            if (rank === 1) rankLabel = "🥇";
            if (rank === 2) rankLabel = "🥈";
            if (rank === 3) rankLabel = "🥉";

            const row = document.createElement("tr");

            if (isMe) row.classList.add("my-row");

            const score = config.format(player[config.column]);

            row.innerHTML = `
                <td class="rank">${rankLabel}</td>

                <td>
                    <div class="player-cell">
                        <div class="player-avatar">🎮</div>

                        <span>
                            ${escapeHTML(player.username)}
                            ${isMe ? '<span class="you-tag">YOU</span>' : ""}
                        </span>
                    </div>
                </td>

                <td class="score">${escapeHTML(score)}</td>

                <td>⭐ ${number(player.level, 1).toLocaleString()}</td>

                <td>🎮 ${number(player.games_played).toLocaleString()}</td>
            `;

            body.appendChild(row);
        });

        $("playerRank").textContent = ownRank
            ? "#" + ownRank
            : "Top 100 not reached";
    }

    // ============================================
    // CATEGORY TABS
    // ============================================

    function selectCategory(category) {
        if (!CATEGORIES[category]) return;

        currentCategory = category;

        document.querySelectorAll(".tab").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.type === category
            );
        });

        loadLeaderboard();
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    async function initialize() {
        try {
            await connectPlayer();

            await loadOwnProfile();

            if (profileReady) {
                await syncMyStats();
                await loadLeaderboard();
            } else {
                $("leaderboardStatus").textContent =
                    "Choose a username to join.";

                $("leaderboardBody").innerHTML = `
                    <tr>
                        <td colspan="5">
                            <div class="empty-state">
                                Choose your player username above
                                to appear in the global rankings.
                            </div>
                        </td>
                    </tr>
                `;
            }

        } catch (error) {
            console.error(error);

            showError(
                error.message ||
                "Could not connect. Check your Supabase settings."
            );
        }
    }

    // ============================================
    // EVENT LISTENERS
    // ============================================

    $("usernameForm").addEventListener(
        "submit",
        saveUsername
    );

    $("refreshButton").addEventListener("click", async () => {
        if (!profileReady) {
            showMessage("Save a username before refreshing rankings.");
            return;
        }

        $("refreshButton").disabled = true;
        $("refreshButton").textContent = "Refreshing...";

        await syncMyStats();
        await loadLeaderboard();

        $("refreshButton").disabled = false;
        $("refreshButton").textContent = "↻ Refresh";
    });

    $("leaderboardTabs").addEventListener("click", event => {
        const button = event.target.closest("[data-type]");

        if (!button) return;

        selectCategory(button.dataset.type);
    });

    // Synchronize after the progression system updates.
    window.addEventListener("squishlish:update", scheduleSync);

    // Synchronize after another tab changes local progress.
    window.addEventListener("storage", event => {
        if (!event.key || event.key === STORAGE_KEY) {
            scheduleSync();
        }
    });

    // Refresh when the player returns to the page.
    window.addEventListener("pageshow", () => {
        if (profileReady) {
            syncMyStats();
            loadLeaderboard();
        }
    });

    // Occasional backup synchronization.
    setInterval(() => {
        if (profileReady && document.visibilityState === "visible") {
            syncMyStats();
        }
    }, 60000);

    initialize();

})();
