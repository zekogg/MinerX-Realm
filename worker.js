// Config
const WEBAPP_URL = "https://minerxrealm.zekobusiness0.workers.dev/";

// Welcome message config
const WELCOME_PHOTO_URL = "https://raw.githubusercontent.com/zekogg/MinerX-Realm/refs/heads/main/frontend/MinerX%20Welcome%20.webp";
// one picture for each possible Daily Combo order, named after it (duck-penguin-polar_bear.jpg)
const COMBO_PHOTO_BASE_URL = "https://raw.githubusercontent.com/zekogg/MinerX-Realm/refs/heads/main/frontend/combo/";
const PAYOUTS_CHANNEL_URL = "https://t.me/MinerXRealmWithdrawals";
const SUPPORT_USERNAME = "MinerXRealm_SupportBot";

// Start Mining config
const MINING_CYCLE_SECONDS = 10 * 60;
const MINING_REWARD_COINS = 40;
const MINING_DAILY_LIMIT = 5;

// Daily Streak config
const STREAK_REWARDS = [25, 30, 40, 50, 60, 80, 250];

// Spin config
const SPIN_SEGMENTS = [
  { type: "coins", amount: 100,    weight: 200  },
  { type: "gram",  amount: 0.0025, weight: 70   },
  { type: "coins", amount: 500,    weight: 25   },
  { type: "gram",  amount: 0.005,  weight: 25   },
  { type: "coins", amount: 150,    weight: 200  },
  { type: "gram",  amount: 0.001,  weight: 70   },
  { type: "coins", amount: 50,     weight: 9400 },
  { type: "gram",  amount: 0.01,   weight: 10   }
];

// Lucky Dice config: one roll a day after an ad (like the Chest). The dice shows 1-6 (all equally likely) and the prize
// is, at even odds, the dots x DICE_COINS_PER_DOT Coins or the dots x DICE_GRAM_PER_DOT Gram
const DICE_COINS_PER_DOT = 10;
const DICE_GRAM_PER_DOT = 0.0001;

// Exchange config
const EXCHANGE_RATE_COIN_TO_GRAM = 0.00001;
const EXCHANGE_MIN_COINS = 1000;

// Deposit config
const DEPOSIT_GRAM_TO_COINS_RATE = 1 / EXCHANGE_RATE_COIN_TO_GRAM;
const DEPOSIT_MIN_GRAM = 1;
const DEPOSIT_CHECK_TIMEOUT_MS = 120_000;
const DEPOSIT_CHECK_MAX_ATTEMPTS = 8;
const DEPOSIT_CHECK_FIRST_DELAY_MS = 5_000;
const DEPOSIT_CHECK_RETRY_DELAY_MS = 15_000;
// Deposit bonus: started and stopped from the admin panel (one row in deposit_bonus); a deposit gets it when its
// transaction was sent between the start and the end
const DEPOSIT_BONUS_MIN_PERCENT = 5;
const DEPOSIT_BONUS_MAX_PERCENT = 200;
const DEPOSIT_BONUS_MAX_DAYS = 30;
const DEPOSIT_BONUS_MEMO_MS = 60_000;

// Withdraw config
const WITHDRAW_MIN_GRAM = 0.1;
// to withdraw: this many ads watched today (every ad, the gates included; the day starts at 00:00 UTC) and this many
// active referrals at any time (once reached, it stays reached)
const WITHDRAW_DAILY_ADS = 20;
const WITHDRAW_ACTIVE_REFERRALS = 1;
// Today's ad count rides on the same write as the lifetime count: it restarts by itself on the first ad of a new
// UTC day (date('now') is the UTC date, like todayUTC()), so nothing has to reset it at midnight
const ADS_TODAY_PLUS_ONE = "ads_today = CASE WHEN ads_today_date = date('now') THEN ads_today + 1 ELSE 1 END, ads_today_date = date('now')";
const WITHDRAW_FEE_RATE = 0.05;
const WITHDRAW_COOLDOWN_MS = 24 * 60 * 60 * 1000;
// A withdrawal's amount and payout are cut (never rounded up) to 2 decimals, as the app shows them; the fee is the
// rest. Worked out in whole units (hundredths of a Gram), so no float remainder (0.26030000000000003) reaches D1 or
// a message
function gramUnits(value, decimals) {
  const n = Number(value) || 0;
  const scale = 10 ** decimals;
  let units = Math.floor(Math.round(n * 1e9) / (1e9 / scale));
  if (units / scale > n) units--;
  return units;
}
// A withdrawal amount with 2 decimals; requests made when amounts had 3 keep their third one
function formatWithdrawGram(value) {
  const units = gramUnits(value, 3);
  return (units / 1000).toFixed(units % 10 ? 3 : 2);
}
const ADMIN_TELEGRAM_ID = 1018495986;
const DEVICE_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const ADMIN_CHANNEL_ID = -1004325013522;
const PLAY_GAME_URL = "https://t.me/MinerXRealmBot/app";
const NEWS_CHANNEL_URL = "https://t.me/MinerXRealmNews";

// Daily Combo config
const COMBO_CARDS = ["duck", "polar_bear", "penguin"];
const COMBO_CARD_LABELS = { duck: "Duck", polar_bear: "Polar Bear", penguin: "Penguin" };
const COMBO_REWARD_COINS = 100;
const COMBO_MAX_ATTEMPTS = 1;

// Watch Adsgram Ad config
const ADS_TASK_REWARD_COINS = 20;
const ADS_TASK_DAILY_LIMIT = 10;

// Friends / Referrals config
const REFERRAL_SIGNUP_BONUS_COINS = 20;
const REFERRAL_ACTIVE_BONUS_COINS = 980;
const REFERRAL_DEPOSIT_COMMISSION_RATE = 0.05;
const REFERRAL_MIN_CLAIM_COINS = 1000;
const ACTIVE_FRIEND_ADS_THRESHOLD = 10;

// Weekly Leaderboard config
const LEADERBOARD_RANK_LIMIT = 20;
const LEADERBOARD_PRIZES = [5000, 3750, 2500, 1250, 1250, 1250, 1250, 1250, 1250, 1250];

// Active friend threshold config
const GUARDIAN_ADS_THRESHOLD = 4000;
const GUARDIAN_SPEED = 10;
const HAPPY_DOG_FRIENDS_THRESHOLD = 100;
const HAPPY_DOG_SPEED = 10;
// Friends milestone missions: active friends needed and the coin reward. Fixed values, so they live here instead of
// being read from a table on every request; each has its users.milestone_<friends>_claimed column
const FRIEND_MILESTONES = [
  { friends: 10, reward: 3000 },
  { friends: 25, reward: 10000 },
  { friends: 50, reward: 20000 },
  { friends: 100, reward: 30000 }
];

// Check-in config
const CHECKIN_TASK_REWARDS = { 1: 5, 2: 5, 3: 20, 4: 20, 5: 5, 6: 5 };
const CHECKIN_NEWS_CHANNEL = "@MinerXRealmNews";
const CHECKIN_PARTNER_CHANNEL = "@XTreasuryX";
const CHECKIN_NEXTCRYPTO_CHANNEL = "@NextCryptoEarn";

// Bonus AD Every 10 Min config
const BONUS_AD_REWARD_COINS = 25;
const BONUS_AD_DAILY_LIMIT = 5;
const BONUS_AD_COOLDOWN_MS = 10 * 60 * 1000;

// Click to Earn (Daily Ads): the player opens linknibot from the app (the link carries the sub code "minerx" for the
// owner's stats), subscribes to the sponsor it shows, and Check asks linknibot's API whether this player subscribed.
// Each subscription pays once: the time of the last one paid is kept (click_earn_last_sub_at) and only a newer one counts.
// The API lists the last hour, newest first. Not an ad: the ad counters are not touched
const CLICK_EARN_REWARD_COINS = 5;
const CLICK_EARN_DAILY_LIMIT = 15;
const CLICK_EARN_CODE = "4ix4n";
const CLICK_EARN_API_URL = "https://go.linkni.me/api/subscriptions";
const CLICK_EARN_TIMEOUT_MS = 6000;

// Watch GigaPub ads config
const GIGAPUB_REWARD_COINS = 15;
const GIGAPUB_DAILY_LIMIT = 10;

// Sponsored Task (Adsgram Task block) config
const SPONSORED_TASK_REWARD_COINS = 25;
const SPONSORED_TASK_DAILY_LIMIT = 10;

// Realm pets & Storage config
const PETS = {
  duck:         { basespeed: 77,    price: 200000 },
  polar_bear:   { basespeed: 191,   price: 500000 },
  scorpion:     { basespeed: 379,   price: 1000000 },
  penguin:      { basespeed: 1894,  price: 5000000 },
  dancing_bear: { basespeed: 3788,  price: 10000000 },
  the_cat:      { basespeed: 18940, price: 50000000 }
};
const PET_MAX_LEVEL = 100;
const PET_SPEED_INCREMENT_RATIO = 0.10;
const PET_UPGRADE_COST_RATIO = 0.10;
const STORAGE_DEFAULT_CAPACITY_HOURS = 6;
function petSpeedForLevel(petId, level) {
  const pet = PETS[petId];
  return pet.basespeed + (level - 1) * (pet.basespeed * PET_SPEED_INCREMENT_RATIO);
}
function petUpgradeCost(petId) {
  return Math.round(PETS[petId].price * PET_UPGRADE_COST_RATIO);
}

// Daily pet speed boost (Dancing Bear / The Cat)
const DAILY_PET_BOOST = {
  dancing_bear: { dailyPct: 0.5, maxDays: 20 },
  the_cat: { dailyPct: 1.0, maxDays: 10 }
};
async function applyDailyPetBoost(env) {
  for (const [petId, cfg] of Object.entries(DAILY_PET_BOOST)) {
    const basespeed = PETS[petId].basespeed;
    const deltaSpeed = basespeed * (cfg.dailyPct / 100);
    const rows = await env.DB.prepare(
      `SELECT p.telegram_id, u.total_speed, u.capacity_hours, u.last_claim_at
       FROM user_pets p
       JOIN users u ON u.telegram_id = p.telegram_id
       WHERE p.pet_id = ? AND p.daily_boost_days < ?`
    ).bind(petId, cfg.maxDays).all();
    const eligible = rows.results || [];
    if (!eligible.length) continue;
    const nowIso = new Date().toISOString();
    const stmts = [];
    for (const row of eligible) {
      const capacitySeconds = (row.capacity_hours || STORAGE_DEFAULT_CAPACITY_HOURS) * 3600;
      let preBoostAccrued = 0;
      if (row.last_claim_at) {
        const elapsedSeconds = Math.max(0, (Date.now() - Date.parse(row.last_claim_at)) / 1000);
        preBoostAccrued = Math.min(elapsedSeconds, capacitySeconds) * ((row.total_speed || 0) / 3600);
      }
      // the credit of the storage, the new speed and the storage reset are one write, guarded on the values the credit
      // was worked out from, so a storage claim at the same moment cannot pay the same storage twice; the pet changes
      // only when it went through (changes() is the row count of the statement just before it), and a boost missed
      // that way is given on the next run
      stmts.push(
        env.DB.prepare(
          `UPDATE users SET coins = coins + ?, total_speed = total_speed + ?, last_claim_at = ?
           WHERE telegram_id = ? AND last_claim_at IS ? AND total_speed IS ? AND capacity_hours IS ?`
        ).bind(preBoostAccrued, deltaSpeed, nowIso, row.telegram_id, row.last_claim_at, row.total_speed, row.capacity_hours),
        env.DB.prepare(
          "UPDATE user_pets SET current_speed = current_speed + ?, daily_boost_days = daily_boost_days + 1 WHERE telegram_id = ? AND pet_id = ? AND changes() = 1"
        ).bind(deltaSpeed, row.telegram_id, petId)
      );
    }
    try {
      await env.DB.batch(stmts);
    } catch (e) {
      console.error("daily pet boost failed for " + petId + ":", e?.message || e);
    }
  }
}

// Storage levels
const STORAGE_LEVELS = [6, 8, 12, 16, 24];
const STORAGE_MAX_LEVEL = STORAGE_LEVELS.length;
const STORAGE_UPGRADE_COST_COINS = 300000;
function storageLevelForCapacityHours(capacityHours) {
  const index = STORAGE_LEVELS.indexOf(capacityHours);
  return index === -1 ? 1 : index + 1;
}
export default {

  // Scheduled cron jobs
  async scheduled(event, env, ctx) {
    if (event.cron === "0 0 * * *") {
      ctx.waitUntil(generateDailyCombo(env));
      ctx.waitUntil(applyDailyPetBoost(env));
    } else if (event.cron === "5 0 * * FRI") {
      ctx.waitUntil(handleLeaderboardPayout(env));
    }
  },
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    return routeRequest(request, env, url, ctx);
  }
};
async function routeRequest(request, env, url, ctx) {

    // Routes
    if (url.pathname === "/telegram-webhook") {
      return handleTelegram(request, env);
    }
    if (url.pathname === "/api/user" && request.method === "POST") {
      return handleGetUser(request, env);
    }
    if (url.pathname === "/api/realm/status" && request.method === "POST") {
      return handleRealmStatus(request, env);
    }
    if (url.pathname === "/api/mine/start" && request.method === "POST") {
      return handleMineStart(request, env);
    }
    if (url.pathname === "/api/mine/claim" && request.method === "POST") {
      return handleMineClaim(request, env);
    }
    if (url.pathname === "/api/streak/claim" && request.method === "POST") {
      return handleStreakClaim(request, env);
    }
    if (url.pathname === "/api/spin/claim" && request.method === "POST") {
      return handleSpinClaim(request, env);
    }
    if (url.pathname === "/api/chest/claim" && request.method === "POST") {
      return handleChestClaim(request, env);
    }
    if (url.pathname === "/api/giftpick/claim" && request.method === "POST") {
      return handleGiftPickClaim(request, env);
    }
    if (url.pathname === "/api/dice/claim" && request.method === "POST") {
      return handleDiceClaim(request, env);
    }
    if (url.pathname === "/api/plinko/claim" && request.method === "POST") {
      return handlePlinkoClaim(request, env);
    }
    const petMatch = request.method === "POST" && url.pathname.match(/^\/api\/pet\/([a-z_]+)\/(buy|upgrade)$/);
    if (petMatch) {
      const [, petId, action] = petMatch;
      if (!PETS[petId]) return jsonResponse({ error: "unknown_pet" }, 400);
      return action === "buy" ? handlePetBuy(request, env, petId) : handlePetUpgrade(request, env, petId);
    }
    if (url.pathname === "/api/storage/claim" && request.method === "POST") {
      return handleStorageClaim(request, env);
    }
    if (url.pathname === "/api/storage/upgrade" && request.method === "POST") {
      return handleStorageUpgrade(request, env);
    }
    if (url.pathname === "/api/promo/redeem" && request.method === "POST") {
      return handlePromoRedeem(request, env);
    }
    if (url.pathname === "/api/exchange" && request.method === "POST") {
      return handleExchange(request, env);
    }
    if (url.pathname === "/api/deposit/info" && request.method === "POST") {
      return handleDepositInfo(request, env);
    }
    if (url.pathname === "/api/deposit/check" && request.method === "POST") {
      return handleDepositCheck(request, env);
    }
    if (url.pathname === "/api/deposit/status" && request.method === "POST") {
      return handleDepositStatus(request, env);
    }
    if (url.pathname === "/api/withdraw/request" && request.method === "POST") {
      return handleWithdrawRequest(request, env, ctx);
    }
    if (url.pathname === "/api/wallet/history" && request.method === "POST") {
      return handleWalletHistory(request, env);
    }
    if (url.pathname === "/api/combo/check" && request.method === "POST") {
      return handleComboCheck(request, env);
    }
    if (url.pathname === "/api/ads/reward" && request.method === "GET") {
      return handleAdsReward(url, env);
    }
    if (url.pathname === "/api/friends/claim_earnings" && request.method === "POST") {
      return handleFriendsClaimEarnings(request, env);
    }
    if (url.pathname === "/api/friends/claim_milestone" && request.method === "POST") {
      return handleFriendsClaimMilestone(request, env);
    }
    if (url.pathname === "/api/friends/list" && request.method === "POST") {
      return handleFriendsList(request, env);
    }
    if (url.pathname === "/api/friends/milestones" && request.method === "POST") {
      return handleFriendsMilestones(request, env);
    }
    if (url.pathname === "/api/click_earn/check" && request.method === "POST") {
      return handleClickEarnCheck(request, env);
    }
    if (url.pathname === "/api/checkin/claim" && request.method === "POST") {
      return handleCheckinClaim(request, env);
    }
    if (url.pathname === "/api/tasks/list" && request.method === "POST") {
      return handleTasksList(request, env);
    }
    if (url.pathname === "/api/tasks/claim" && request.method === "POST") {
      return handleTasksClaim(request, env);
    }
    if (url.pathname === "/api/promo/create" && request.method === "POST") {
      return handlePromoCreate(request, env, ctx);
    }
    if (url.pathname === "/api/promo/orders" && request.method === "POST") {
      return handlePromoOrders(request, env);
    }
    if (url.pathname === "/api/promo/channel" && request.method === "GET") {
      return handlePromoChannel(env);
    }
    if (url.pathname.startsWith("/api/promo/image/") && request.method === "GET") {
      return handlePromoImage(url, env);
    }
    if (url.pathname === "/api/gigapub/postback" && request.method === "GET") {
      return handleGigapubPostback(url, env);
    }
    if (url.pathname === "/api/pets/claim_happy_dog" && request.method === "POST") {
      return handleClaimHappyDog(request, env);
    }
    if (url.pathname === "/api/pets/claim_guardian" && request.method === "POST") {
      return handleClaimGuardian(request, env);
    }
    if (url.pathname === "/api/pets/claim_ambassador" && request.method === "POST") {
      return handleClaimAmbassador(request, env);
    }
    if (url.pathname === "/api/profile" && request.method === "POST") {
      return handleProfile(request, env);
    }
    if (url.pathname === "/api/admin/user/find" && request.method === "POST") {
      return handleAdminUserFind(request, env);
    }
    if (url.pathname === "/api/admin/user/ban" && request.method === "POST") {
      return handleAdminUserBan(request, env);
    }
    if (url.pathname === "/api/admin/user/ban_linked" && request.method === "POST") {
      return handleAdminUserBanLinked(request, env);
    }
    if (url.pathname === "/api/admin/banned/list" && request.method === "POST") {
      return handleAdminBannedList(request, env);
    }
    if (url.pathname === "/api/admin/user/edit_balance" && request.method === "POST") {
      return handleAdminEditBalance(request, env);
    }
    if (url.pathname === "/api/admin/tasks/list" && request.method === "POST") {
      return handleAdminTasksList(request, env);
    }
    if (url.pathname === "/api/admin/tasks/save" && request.method === "POST") {
      return handleAdminTasksSave(request, env);
    }
    if (url.pathname === "/api/admin/tasks/delete" && request.method === "POST") {
      return handleAdminTasksDelete(request, env);
    }
    if (url.pathname === "/api/admin/tasks/pin" && request.method === "POST") {
      return handleAdminTasksPin(request, env);
    }
    if (url.pathname === "/api/admin/deposit_bonus/get" && request.method === "POST") {
      return handleAdminDepositBonusGet(request, env);
    }
    if (url.pathname === "/api/admin/deposit_bonus/start" && request.method === "POST") {
      return handleAdminDepositBonusStart(request, env);
    }
    if (url.pathname === "/api/admin/deposit_bonus/stop" && request.method === "POST") {
      return handleAdminDepositBonusStop(request, env);
    }
    if (url.pathname === "/api/admin/promo/create" && request.method === "POST") {
      return handleAdminPromoCreate(request, env);
    }
    if (url.pathname === "/api/admin/promo/delete" && request.method === "POST") {
      return handleAdminPromoDelete(request, env);
    }
    if (url.pathname === "/api/admin/promo_orders/list" && request.method === "POST") {
      return handleAdminPromoOrdersList(request, env);
    }
    if (url.pathname === "/api/admin/promo_orders/resolve" && request.method === "POST") {
      return handleAdminPromoOrdersResolve(request, env);
    }
    if (url.pathname === "/api/admin/withdraw/resend_stuck" && request.method === "POST") {
      return handleAdminWithdrawResendStuck(request, env);
    }
    if (url.pathname === "/api/admin/tracking/create" && request.method === "POST") {
      return handleAdminTrackingCreate(request, env);
    }
    if (url.pathname === "/api/admin/tracking/list" && request.method === "POST") {
      return handleAdminTrackingList(request, env);
    }
    if (url.pathname === "/api/admin/tracking/delete" && request.method === "POST") {
      return handleAdminTrackingDelete(request, env);
    }
    if (url.pathname === "/api/admin/promo/list" && request.method === "POST") {
      return handleAdminPromoList(request, env);
    }
    if (url.pathname === "/api/admin/ambassador/grant" && request.method === "POST") {
      return handleAdminAmbassadorGrant(request, env);
    }
    if (url.pathname === "/api/admin/ambassador/revoke" && request.method === "POST") {
      return handleAdminAmbassadorRevoke(request, env);
    }
    if (url.pathname === "/api/admin/ambassador/list" && request.method === "POST") {
      return handleAdminAmbassadorList(request, env);
    }
    if (url.pathname.startsWith("/api/admin/broadcast/") && request.method === "POST") {
      const action = url.pathname.slice("/api/admin/broadcast/".length);
      if (BROADCAST_ACTIONS.includes(action)) return handleAdminBroadcast(request, env, action);
    }
    if (url.pathname === "/api/leaderboard" && request.method === "POST") {
      return handleLeaderboard(request, env);
    }
    if (url.pathname === "/api/leaderboard/previous" && request.method === "POST") {
      return handleLeaderboardPrevious(request, env);
    }
    return env.ASSETS.fetch(request);
}

// /api/user
async function handleGetUser(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId, username, referredBy, trackingCode, photoUrl } = auth;
  // random id the app keeps in localStorage; accounts opened on the same device share it
  const deviceId = typeof body.device_id === "string" && DEVICE_ID_PATTERN.test(body.device_id) ? body.device_id : null;
  const today = todayUTC();
  const userQuery = `
    SELECT u.telegram_id, u.username, u.coins, u.gram, u.total_speed, u.total_mined,
           u.mining_started_at, u.mining_cycles_today, u.mining_cycle_date,
           u.streak_day, u.streak_last_claim_date,
           u.last_spin_date, u.last_chest_date, u.last_giftpick_date, u.last_dice_date, u.last_plinko_date,
           u.last_withdraw_request_at,
           u.adsgram_task_count, u.adsgram_task_date,
           u.invites_count, u.active_referrals_count, u.referral_pending_earnings,
           u.milestone_10_claimed, u.milestone_25_claimed, u.milestone_50_claimed, u.milestone_100_claimed,
           u.checkin1_claimed_date, u.checkin2_claimed_date, u.checkin3_claimed_date, u.checkin4_claimed_date, u.checkin5_claimed_date, u.checkin6_claimed_date,
           u.bonus_ad_count_today, u.bonus_ad_date, u.bonus_ad_last_watched_at,
           u.gigapub_task_count, u.gigapub_task_date, u.photo_url,
           u.sponsored_task_count, u.sponsored_task_date,
           u.click_earn_count_today, u.click_earn_date,
           u.lifetime_ads_watched,
           u.combo_date, u.combo_attempts_used, u.combo_solved, u.device_id, u.banned_at, u.locked_coins
    FROM users u
    WHERE u.telegram_id = ?
  `;
  let user = await env.DB.prepare(userQuery).bind(telegramId).first();
  if (!user) {
    // the new account and its referral are one batch, so the link and the inviter's bonus are never lost; OR IGNORE
    // lets two first opens at the same moment both go through, and changes() (the row count of the statement just
    // before) makes only the one that created the account record the referral. An inviter with no account (a mistyped
    // or deleted link) is dropped: referred_by is stored only when that user exists, and the referral and the bonus
    // follow it, so the foreign keys never fail the signup
    const signupStmts = [
      env.DB.prepare(
        `INSERT OR IGNORE INTO users (telegram_id, username, referred_by, created_at, photo_url, device_id, tracking_code)
         VALUES (?, ?, (SELECT telegram_id FROM users WHERE telegram_id = ?), ?, ?, ?, (SELECT code FROM tracking_links WHERE code = ?))`
      ).bind(telegramId, username, referredBy, Date.now(), photoUrl, deviceId, trackingCode)
    ];
    if (referredBy) {
      signupStmts.push(
        env.DB.prepare(
          "INSERT OR IGNORE INTO referrals (referrer_id, referred_id, invited_at, earned_coins) SELECT ?, ?, ?, ? WHERE changes() = 1 AND EXISTS (SELECT 1 FROM users WHERE telegram_id = ?)"
        ).bind(referredBy, telegramId, Date.now(), REFERRAL_SIGNUP_BONUS_COINS, referredBy),
        env.DB.prepare(
          "UPDATE users SET referral_pending_earnings = referral_pending_earnings + ?, invites_count = invites_count + 1 WHERE telegram_id = ? AND changes() = 1"
        ).bind(REFERRAL_SIGNUP_BONUS_COINS, referredBy)
      );
    }
    const [insertResult] = await env.DB.batch(signupStmts);
    if (insertResult.meta && insertResult.meta.changes === 1) {
      try {
        await sendWelcomeMessage(env, telegramId);
      } catch (e) {   }
    }
    user = await env.DB.prepare(userQuery).bind(telegramId).first();
  } else {
    // the name and photo follow the Telegram account (shown on the leaderboard, friends lists and admin panel); one
    // write, and only when one of them changed
    const nameChanged = username && username !== user.username;
    const photoChanged = photoUrl && photoUrl !== user.photo_url;
    if (nameChanged || photoChanged) {
      await env.DB.prepare("UPDATE users SET username = COALESCE(?, username), photo_url = COALESCE(?, photo_url) WHERE telegram_id = ?")
        .bind(nameChanged ? username : null, photoChanged ? photoUrl : null, telegramId).run();
      if (nameChanged) user.username = username;
      if (photoChanged) user.photo_url = photoUrl;
    }
    // written once and never replaced, so accounts linked before a storage wipe stay linked
    if (deviceId && !user.device_id) {
      await env.DB.prepare("UPDATE users SET device_id = ? WHERE telegram_id = ? AND device_id IS NULL").bind(deviceId, telegramId).run();
    }
  }
  if (user.banned_at) {
    return jsonResponse({ banned: true });
  }
  delete user.device_id;
  delete user.banned_at;
  let view = withMiningView(user);
  view = withStreakView(view);
  view = withDailyPrizeView(view, "last_spin_date", "spin_claimed_today", "spin_next_reset_utc");
  view = withDailyPrizeView(view, "last_chest_date", "chest_claimed_today", "chest_next_reset_utc");
  view = withDailyPrizeView(view, "last_giftpick_date", "giftpick_claimed_today", "giftpick_next_reset_utc");
  view = withDailyPrizeView(view, "last_dice_date", "dice_claimed_today", "dice_next_reset_utc");
  view = withDailyPrizeView(view, "last_plinko_date", "plinko_claimed_today", "plinko_next_reset_utc");
  view.exchange_rate_coin_to_gram = EXCHANGE_RATE_COIN_TO_GRAM;
  view.exchange_min_coins = EXCHANGE_MIN_COINS;
  view.withdraw_min_gram = WITHDRAW_MIN_GRAM;
  view.withdraw_fee_rate = WITHDRAW_FEE_RATE;
  view.next_withdraw_allowed_at = user.last_withdraw_request_at
    ? user.last_withdraw_request_at + WITHDRAW_COOLDOWN_MS
    : null;
  const comboToday = user.combo_date === today;
  view.combo_solved_today = comboToday && !!user.combo_solved;
  view.combo_attempts_used = comboToday ? (user.combo_attempts_used || 0) : 0;
  view.combo_max_attempts = COMBO_MAX_ATTEMPTS;
  view.ads_watched_today = user.adsgram_task_date === today ? (user.adsgram_task_count || 0) : 0;
  view.ads_daily_limit = ADS_TASK_DAILY_LIMIT;
  view.ads_reward_coins = ADS_TASK_REWARD_COINS;
  view.friends_invites = user.invites_count || 0;
  view.friends_active = user.active_referrals_count || 0;
  view.friends_pending_earnings = user.referral_pending_earnings || 0;
  view.friends_min_claim = REFERRAL_MIN_CLAIM_COINS;
  view.checkin_claimed_today = {
    1: user.checkin1_claimed_date === today,
    2: user.checkin2_claimed_date === today,
    3: user.checkin3_claimed_date === today,
    4: user.checkin4_claimed_date === today,
    5: user.checkin5_claimed_date === today,
    6: user.checkin6_claimed_date === today
  };
  view.checkin_rewards = CHECKIN_TASK_REWARDS;
  view.bonus_ad_watched_today = user.bonus_ad_date === today ? (user.bonus_ad_count_today || 0) : 0;
  view.bonus_ad_daily_limit = BONUS_AD_DAILY_LIMIT;
  view.bonus_ad_reward_coins = BONUS_AD_REWARD_COINS;
  view.bonus_ad_next_available_at = user.bonus_ad_last_watched_at
    ? user.bonus_ad_last_watched_at + BONUS_AD_COOLDOWN_MS
    : null;
  view.click_earn_done_today = user.click_earn_date === today ? (user.click_earn_count_today || 0) : 0;
  view.click_earn_daily_limit = CLICK_EARN_DAILY_LIMIT;
  view.click_earn_reward_coins = CLICK_EARN_REWARD_COINS;
  view.gigapub_watched_today = user.gigapub_task_date === today ? (user.gigapub_task_count || 0) : 0;
  view.gigapub_daily_limit = GIGAPUB_DAILY_LIMIT;
  view.gigapub_reward_coins = GIGAPUB_REWARD_COINS;
  view.sponsored_task_done_today = user.sponsored_task_date === today ? (user.sponsored_task_count || 0) : 0;
  view.sponsored_task_daily_limit = SPONSORED_TASK_DAILY_LIMIT;
  view.sponsored_task_reward_coins = SPONSORED_TASK_REWARD_COINS;
  view.locked_coins = user.locked_coins || 0;
  const depositBonus = depositBonusAt(await getDepositBonusMemo(env), Date.now());
  view.deposit_bonus = depositBonus ? { percent: depositBonus.percent, ends_at: depositBonus.ends_at } : null;
  return jsonResponse({ user: view });
}

// /api/realm/status
async function handleRealmStatus(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const [row, petsResult, ambassadorGrant] = await Promise.all([
    env.DB.prepare(
      `SELECT u.total_speed, u.lifetime_ads_watched,
              u.capacity_hours AS storage_capacity_hours, u.last_claim_at AS storage_last_claim_at
       FROM users u
       WHERE u.telegram_id = ?`
    ).bind(telegramId).first(),
    env.DB.prepare(
      "SELECT pet_id, level, current_speed, daily_boost_days FROM user_pets WHERE telegram_id = ?"
    ).bind(telegramId).all(),
    env.DB.prepare(
      "SELECT value_usd FROM ambassador_grants WHERE telegram_id = ?"
    ).bind(telegramId).first()
  ]);
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  const pets = {};
  for (const r of (petsResult.results || [])) {
    pets[r.pet_id] = { level: r.level, speed: r.current_speed, daily_boost_days: r.daily_boost_days || 0 };
  }
  const storageView = withStorageView({
    pets,
    total_speed: row.total_speed,
    storage_capacity_hours: row.storage_capacity_hours,
    storage_last_claim_at: row.storage_last_claim_at
  });
  return jsonResponse({
    pets,
    happy_dog_claimed: !!pets.happy_dog,
    guardian_claimed: !!pets.guardian,
    ambassador_claimed: !!pets.ambassador,
    ambassador_available: !!ambassadorGrant && !pets.ambassador,
    ambassador_value: pets.ambassador && ambassadorGrant ? ambassadorGrant.value_usd : null,
    happy_dog_friends_threshold: HAPPY_DOG_FRIENDS_THRESHOLD,
    guardian_ads_threshold: GUARDIAN_ADS_THRESHOLD,
    lifetime_ads_watched: row.lifetime_ads_watched || 0,
    total_speed: row.total_speed,
    storage_has_pet: storageView.storage_has_pet,
    storage_accrued: storageView.storage_accrued,
    storage_level: storageView.storage_level,
    storage_max_level: storageView.storage_max_level,
    storage_capacity_hours: storageView.storage_capacity_hours,
    storage_capacity_seconds: storageView.storage_capacity_seconds,
    storage_remaining_seconds: storageView.storage_remaining_seconds,
    storage_is_full: storageView.storage_is_full
  });
}

// /api/mine/start
async function handleMineStart(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const row = await env.DB.prepare(
    "SELECT mining_started_at, mining_cycles_today, mining_cycle_date FROM users WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  const today = todayUTC();
  if (row.mining_started_at && row.mining_cycle_date === today) {
    return jsonResponse({
      error: "already_mining",
      mining_started_at: row.mining_started_at,
      cycle_duration_seconds: MINING_CYCLE_SECONDS
    }, 409);
  }
  const cyclesToday = row.mining_cycle_date === today ? (row.mining_cycles_today || 0) : 0;
  if (cyclesToday >= MINING_DAILY_LIMIT) {
    return jsonResponse({
      error: "daily_limit_reached",
      cycles_today: cyclesToday,
      cycles_max: MINING_DAILY_LIMIT
    }, 429);
  }
  const nowIso = new Date().toISOString();
  const result = await env.DB.prepare(
    `UPDATE users SET mining_started_at = ?, mining_cycle_date = ?, mining_cycles_today = ?
     WHERE telegram_id = ? AND mining_started_at IS ?`
  ).bind(nowIso, today, cyclesToday, telegramId, row.mining_started_at || null).run();
  if (!result.meta || result.meta.changes === 0) {
    return jsonResponse({ error: "already_mining" }, 409);
  }
  return jsonResponse({
    mining_started_at: nowIso,
    cycle_duration_seconds: MINING_CYCLE_SECONDS,
    cycles_today: cyclesToday,
    cycles_max: MINING_DAILY_LIMIT
  });
}

// /api/mine/claim
async function handleMineClaim(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const row = await env.DB.prepare(
    "SELECT mining_started_at, mining_cycles_today, mining_cycle_date FROM users WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  if (!row.mining_started_at) {
    return jsonResponse({ error: "not_mining" }, 400);
  }
  const today = todayUTC();
  if (row.mining_cycle_date !== today) {
    return jsonResponse({ error: "cycle_expired", cycles_today: 0, cycles_max: MINING_DAILY_LIMIT }, 409);
  }
  const startedAtMs = Date.parse(row.mining_started_at);
  const elapsedSeconds = (Date.now() - startedAtMs) / 1000;
  if (elapsedSeconds < MINING_CYCLE_SECONDS) {
    return jsonResponse({
      error: "cycle_not_finished",
      remaining_seconds: Math.ceil(MINING_CYCLE_SECONDS - elapsedSeconds)
    }, 400);
  }
  const cyclesToday = row.mining_cycles_today || 0;
  if (cyclesToday >= MINING_DAILY_LIMIT) {
    return jsonResponse({ error: "daily_limit_reached", cycles_today: cyclesToday, cycles_max: MINING_DAILY_LIMIT }, 429);
  }
  const newCyclesToday = cyclesToday + 1;
  const nextStartedAt = newCyclesToday < MINING_DAILY_LIMIT ? new Date().toISOString() : null;
  const updateStmt = env.DB.prepare(
    `UPDATE users SET coins = coins + ?, total_mined = total_mined + ?, mining_started_at = ?, mining_cycles_today = ?, mining_cycle_date = ?
     WHERE telegram_id = ? AND mining_started_at = ?
     RETURNING coins, total_mined`
  ).bind(MINING_REWARD_COINS, MINING_REWARD_COINS, nextStartedAt, newCyclesToday, today, telegramId, row.mining_started_at);
  const updated = await updateStmt.first();
  if (!updated) {
    return jsonResponse({ error: "already_claimed" }, 409);
  }
  return jsonResponse({
    reward: MINING_REWARD_COINS,
    coins: updated.coins,
    total_mined: updated.total_mined || 0,
    mining_started_at: nextStartedAt,
    cycle_duration_seconds: MINING_CYCLE_SECONDS,
    cycles_today: newCyclesToday,
    cycles_max: MINING_DAILY_LIMIT
  });
}

// /api/streak/claim
async function handleStreakClaim(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const row = await env.DB.prepare(
    "SELECT streak_day, streak_last_claim_date FROM users WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  const state = computeStreakState(row);
  if (state.alreadyClaimedToday) {
    return jsonResponse({
      error: "already_claimed_today",
      claimed_day: state.claimedDay,
      next_reset_utc: nextUtcMidnightIso()
    }, 409);
  }
  const dayToClaim = state.pendingDay;
  const reward = STREAK_REWARDS[dayToClaim - 1];
  const nextStreakDay = dayToClaim === 7 ? 1 : dayToClaim + 1;
  const updateStmt = env.DB.prepare(
    `UPDATE users SET coins = coins + ?, streak_day = ?, streak_last_claim_date = ?
     WHERE telegram_id = ? AND (streak_last_claim_date IS NULL OR streak_last_claim_date <> ?)
     RETURNING coins`
  ).bind(reward, nextStreakDay, state.today, telegramId, state.today);
  const updated = await updateStmt.first();
  if (!updated) {
    return jsonResponse({ error: "already_claimed_today" }, 409);
  }
  return jsonResponse({
    day_claimed: dayToClaim,
    reward,
    next_day: nextStreakDay,
    coins: updated.coins,
    next_reset_utc: nextUtcMidnightIso()
  });
}

// /api/spin/claim
async function handleSpinClaim(request, env) {
  return handleDailyPrizeClaim(request, env, {
    dateColumn: "last_spin_date",
    errorCode: "already_spun_today"
  });
}
async function handleChestClaim(request, env) {
  return handleDailyPrizeClaim(request, env, {
    dateColumn: "last_chest_date",
    errorCode: "already_claimed_today"
  });
}
async function handleGiftPickClaim(request, env) {
  return handleDailyPrizeClaim(request, env, {
    dateColumn: "last_giftpick_date",
    errorCode: "already_claimed_today"
  });
}

// Daily prize logic (Spin / Chest / Gift Pick)
async function handleDailyPrizeClaim(request, env, { dateColumn, errorCode }) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const row = await env.DB.prepare(
    `SELECT ${dateColumn} AS last_date FROM users WHERE telegram_id = ?`
  ).bind(telegramId).first();
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  const today = todayUTC();
  if (row.last_date === today) {
    return jsonResponse({ error: errorCode, next_reset_utc: nextUtcMidnightIso() }, 409);
  }
  const index = pickWeightedSpinIndex();
  const prize = SPIN_SEGMENTS[index];
  const column = prize.type === "coins" ? "coins" : "gram";
  const updateStmt = env.DB.prepare(
    `UPDATE users SET ${column} = ${column} + ?, ${dateColumn} = ?
     WHERE telegram_id = ? AND (${dateColumn} IS NULL OR ${dateColumn} <> ?)
     RETURNING coins, gram`
  ).bind(prize.amount, today, telegramId, today);
  const updated = await updateStmt.first();
  if (!updated) {
    return jsonResponse({ error: errorCode }, 409);
  }
  return jsonResponse({
    segment_index: index,
    prize_type: prize.type,
    prize_amount: prize.amount,
    coins: updated.coins,
    gram: updated.gram,
    next_reset_utc: nextUtcMidnightIso()
  });
}

// /api/dice/claim: the server rolls the dice and picks the prize, so the app only shows the result. Like the daily
// prizes, the date guard in the WHERE allows one roll a day even when two requests arrive together
async function handleDiceClaim(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const row = await env.DB.prepare(
    "SELECT last_dice_date FROM users WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  const today = todayUTC();
  if (row.last_dice_date === today) {
    return jsonResponse({ error: "already_claimed_today", next_reset_utc: nextUtcMidnightIso() }, 409);
  }
  const face = randomInt(6) + 1;
  const isGram = randomInt(2) === 1;
  // face / 10000 rather than face * 0.0001, which would add float noise (3 * 0.0001 = 0.00030000000000000003)
  const amount = isGram ? face / Math.round(1 / DICE_GRAM_PER_DOT) : face * DICE_COINS_PER_DOT;
  const column = isGram ? "gram" : "coins";
  const updated = await env.DB.prepare(
    `UPDATE users SET ${column} = ${column} + ?, last_dice_date = ?
     WHERE telegram_id = ? AND (last_dice_date IS NULL OR last_dice_date <> ?)
     RETURNING coins, gram`
  ).bind(amount, today, telegramId, today).first();
  if (!updated) {
    return jsonResponse({ error: "already_claimed_today", next_reset_utc: nextUtcMidnightIso() }, 409);
  }
  return jsonResponse({
    face,
    prize_type: isGram ? "gram" : "coins",
    prize_amount: amount,
    coins: updated.coins,
    gram: updated.gram,
    next_reset_utc: nextUtcMidnightIso()
  });
}
// /api/plinko/claim: one drop a day after an ad, like the Dice and with its prizes: Coins or Gram at even odds, 1 to 6
// x the Dice amounts. The server also picks the slot the ball lands in (Gram: one of the 2 middle slots, Coins: one of
// the other 6), so the app only shows it; the date guard in the WHERE allows one drop a day
const PLINKO_COIN_SLOTS = [0, 1, 2, 5, 6, 7];
const PLINKO_GRAM_SLOTS = [3, 4];
async function handlePlinkoClaim(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const row = await env.DB.prepare(
    "SELECT last_plinko_date FROM users WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  const today = todayUTC();
  if (row.last_plinko_date === today) {
    return jsonResponse({ error: "already_claimed_today", next_reset_utc: nextUtcMidnightIso() }, 409);
  }
  const dots = randomInt(6) + 1;
  const isGram = randomInt(2) === 1;
  const slots = isGram ? PLINKO_GRAM_SLOTS : PLINKO_COIN_SLOTS;
  const slot = slots[randomInt(slots.length)];
  const amount = isGram ? dots / Math.round(1 / DICE_GRAM_PER_DOT) : dots * DICE_COINS_PER_DOT;
  const column = isGram ? "gram" : "coins";
  const updated = await env.DB.prepare(
    `UPDATE users SET ${column} = ${column} + ?, last_plinko_date = ?
     WHERE telegram_id = ? AND (last_plinko_date IS NULL OR last_plinko_date <> ?)
     RETURNING coins, gram`
  ).bind(amount, today, telegramId, today).first();
  if (!updated) {
    return jsonResponse({ error: "already_claimed_today", next_reset_utc: nextUtcMidnightIso() }, 409);
  }
  return jsonResponse({
    slot,
    prize_type: isGram ? "gram" : "coins",
    prize_amount: amount,
    coins: updated.coins,
    gram: updated.gram,
    next_reset_utc: nextUtcMidnightIso()
  });
}
// A random whole number from 0 to n - 1, every value equally likely (values past the last whole multiple of n are
// drawn again, so none comes up more often)
function randomInt(n) {
  const limit = Math.floor(0x100000000 / n) * n;
  const buf = new Uint32Array(1);
  do {
    crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % n;
}

// Weighted spin pick
function pickWeightedSpinIndex() {
  const totalWeight = SPIN_SEGMENTS.reduce((sum, p) => sum + p.weight, 0);
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  const roll = buf[0] % totalWeight;
  let acc = 0;
  for (let i = 0; i < SPIN_SEGMENTS.length; i++) {
    acc += SPIN_SEGMENTS[i].weight;
    if (roll < acc) return i;
  }
  return SPIN_SEGMENTS.length - 1;
}

// Daily prize view
function withDailyPrizeView(user, dateColumn, claimedKey, resetKey) {
  return {
    ...user,
    [claimedKey]: user[dateColumn] === todayUTC(),
    [resetKey]: nextUtcMidnightIso()
  };
}

// /api/pet/<pet_id>/buy
async function handlePetBuy(request, env, petId) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const pet = PETS[petId];
  const existing = await env.DB.prepare(
    "SELECT 1 FROM user_pets WHERE telegram_id = ? AND pet_id = ?"
  ).bind(telegramId, petId).first();
  if (existing) return jsonResponse({ error: "already_owned" }, 409);
  const storageRow = await env.DB.prepare(
    `SELECT u.coins, u.total_speed, u.capacity_hours, u.last_claim_at
     FROM users u
     WHERE u.telegram_id = ?`
  ).bind(telegramId).first();
  if (!storageRow || storageRow.coins < pet.price) {
    return jsonResponse({ error: "insufficient_funds" }, 400);
  }
  let preBuyAccrued = 0;
  if (storageRow.last_claim_at) {
    const capacitySeconds = (storageRow.capacity_hours || STORAGE_DEFAULT_CAPACITY_HOURS) * 3600;
    const elapsedSeconds = Math.max(0, (Date.now() - Date.parse(storageRow.last_claim_at)) / 1000);
    preBuyAccrued = Math.min(elapsedSeconds, capacitySeconds) * ((storageRow.total_speed || 0) / 3600);
  }
  const nowIso = new Date().toISOString();
  // the price, the credit of the storage and its reset are one write, guarded on the values the credit was worked out
  // from, so a storage claim or another purchase in between cannot pay the same storage twice
  const storageSet = storageRow.last_claim_at ? "last_claim_at = ?" : "capacity_hours = " + STORAGE_DEFAULT_CAPACITY_HOURS + ", last_claim_at = ?";
  const deductStmt = env.DB.prepare(
    `UPDATE users SET coins = coins - ? + ?, total_speed = total_speed + ?, locked_coins = MAX(0, COALESCE(locked_coins, 0) - ?), ${storageSet}
     WHERE telegram_id = ? AND coins >= ? AND last_claim_at IS ? AND total_speed IS ? AND capacity_hours IS ?
     RETURNING coins, total_speed, locked_coins`
  ).bind(
    pet.price, preBuyAccrued, pet.basespeed, pet.price, nowIso,
    telegramId, pet.price, storageRow.last_claim_at, storageRow.total_speed, storageRow.capacity_hours
  );
  // changes() is the row count of the write just before it in the batch; a pet already owned fails the batch and
  // nothing in it is kept
  const insertPetStmt = env.DB.prepare(
    "INSERT INTO user_pets (telegram_id, pet_id, level, current_speed) SELECT ?, ?, 1, ? WHERE changes() = 1"
  ).bind(telegramId, petId, pet.basespeed);
  let deductResult;
  try {
    [deductResult] = await env.DB.batch([deductStmt, insertPetStmt]);
  } catch (e) {
    return jsonResponse({ error: "already_owned" }, 409);
  }
  const updatedUser = deductResult.results && deductResult.results[0];
  if (!updatedUser) {
    return jsonResponse({ error: "storage_changed" }, 409);
  }
  return jsonResponse({
    locked_coins: updatedUser.locked_coins || 0,
    pet_id: petId,
    level: 1,
    speed: pet.basespeed,
    total_speed: updatedUser.total_speed,
    coins: updatedUser.coins,
    storage_credited: preBuyAccrued
  });
}

// /api/pet/<pet_id>/upgrade
async function handlePetUpgrade(request, env, petId) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const row = await env.DB.prepare(
    `SELECT p.level, p.current_speed, u.coins, u.total_speed, u.capacity_hours, u.last_claim_at, u.locked_coins
     FROM user_pets p
     JOIN users u ON u.telegram_id = p.telegram_id
     WHERE p.telegram_id = ? AND p.pet_id = ?`
  ).bind(telegramId, petId).first();
  if (!row) return jsonResponse({ error: "not_owned" }, 400);
  if (row.level >= PET_MAX_LEVEL) {
    return jsonResponse({ error: "max_level_reached", level: row.level }, 400);
  }
  const newLevel = row.level + 1;
  const newSpeed = petSpeedForLevel(petId, newLevel);
  const speedDelta = newSpeed - row.current_speed;
  const upgradeCost = petUpgradeCost(petId);
  if (row.coins < upgradeCost) {
    return jsonResponse({ error: "insufficient_funds" }, 400);
  }
  const capacitySeconds = (row.capacity_hours || STORAGE_DEFAULT_CAPACITY_HOURS) * 3600;
  let preUpgradeAccrued = 0;
  if (row.last_claim_at) {
    const elapsedSeconds = Math.max(0, (Date.now() - Date.parse(row.last_claim_at)) / 1000);
    preUpgradeAccrued = Math.min(elapsedSeconds, capacitySeconds) * ((row.total_speed || 0) / 3600);
  }
  const nowIso = new Date().toISOString();
  // the cost, the credit of the storage and its reset are one write, guarded on the values the credit was worked out
  // from, so a storage claim or another purchase in between cannot pay the same storage twice
  const deductStmt = env.DB.prepare(
    `UPDATE users SET coins = coins - ? + ?, total_speed = total_speed + ?, locked_coins = MAX(0, COALESCE(locked_coins, 0) - ?), last_claim_at = ?
     WHERE telegram_id = ? AND coins >= ? AND last_claim_at IS ? AND total_speed IS ? AND capacity_hours IS ?
     RETURNING coins, total_speed, locked_coins`
  ).bind(
    upgradeCost, preUpgradeAccrued, speedDelta, upgradeCost, nowIso,
    telegramId, upgradeCost, row.last_claim_at, row.total_speed, row.capacity_hours
  );
  // changes() is the row count of the write just before it in the batch, so a refused payment upgrades nothing
  const updatePetStmt = env.DB.prepare(
    `UPDATE user_pets SET level = ?, current_speed = ?
     WHERE telegram_id = ? AND pet_id = ? AND level = ? AND changes() = 1`
  ).bind(newLevel, newSpeed, telegramId, petId, row.level);
  const [deductResult, updatePetResult] = await env.DB.batch([deductStmt, updatePetStmt]);
  const updatedUser = deductResult.results && deductResult.results[0];
  if (!updatedUser) {
    return jsonResponse({ error: "level_changed" }, 409);
  }
  if (!updatePetResult.meta || updatePetResult.meta.changes === 0) {
    // the level moved on in between: give the payment back and put the storage back as it was
    const lockedTaken = lockedTakenFor(upgradeCost, updatedUser.locked_coins, row.locked_coins);
    await env.DB.prepare(
      `UPDATE users SET coins = coins + ? - ?, total_speed = total_speed - ?, locked_coins = COALESCE(locked_coins, 0) + ?,
         last_claim_at = CASE WHEN last_claim_at = ? THEN ? ELSE last_claim_at END
       WHERE telegram_id = ?`
    ).bind(upgradeCost, preUpgradeAccrued, speedDelta, lockedTaken, nowIso, row.last_claim_at, telegramId).run();
    return jsonResponse({ error: "level_changed" }, 409);
  }
  return jsonResponse({
    locked_coins: updatedUser.locked_coins || 0,
    pet_id: petId,
    level: newLevel,
    speed: newSpeed,
    total_speed: updatedUser.total_speed,
    coins: updatedUser.coins,
    storage_credited: preUpgradeAccrued,
    is_max_level: newLevel >= PET_MAX_LEVEL
  });
}

// /api/storage/claim
async function handleStorageClaim(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const row = await env.DB.prepare(
    `SELECT u.total_speed, u.capacity_hours, u.last_claim_at
     FROM users u
     WHERE u.telegram_id = ?`
  ).bind(telegramId).first();
  if (!row || !row.last_claim_at) {
    return jsonResponse({ error: "no_storage" }, 400);
  }
  const capacitySeconds = (row.capacity_hours || STORAGE_DEFAULT_CAPACITY_HOURS) * 3600;
  const perSecondRate = (row.total_speed || 0) / 3600;
  const elapsedSeconds = Math.max(0, (Date.now() - Date.parse(row.last_claim_at)) / 1000);
  const accrued = Math.min(elapsedSeconds, capacitySeconds) * perSecondRate;
  if (elapsedSeconds < capacitySeconds) {
    return jsonResponse({
      error: "not_full_yet",
      remaining_seconds: capacitySeconds - elapsedSeconds
    }, 400);
  }
  const nowIso = new Date().toISOString();
  // reset and credit in one write, so neither can happen without the other; RETURNING gives the new balance
  const updatedUser = await env.DB.prepare(
    `UPDATE users SET last_claim_at = ?, coins = coins + ?
     WHERE telegram_id = ? AND last_claim_at = ?
     RETURNING coins`
  ).bind(nowIso, accrued, telegramId, row.last_claim_at).first();
  if (!updatedUser) {
    return jsonResponse({ error: "already_claimed" }, 409);
  }
  return jsonResponse({
    claimed_amount: accrued,
    coins: updatedUser.coins,
    capacity_seconds: capacitySeconds
  });
}

// /api/storage/upgrade
async function handleStorageUpgrade(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const row = await env.DB.prepare(
    `SELECT u.coins, u.total_speed, u.capacity_hours, u.last_claim_at
     FROM users u
     WHERE u.telegram_id = ?`
  ).bind(telegramId).first();
  if (!row || !row.last_claim_at) {
    return jsonResponse({ error: "no_storage" }, 400);
  }
  const currentCapacityHours = row.capacity_hours || STORAGE_DEFAULT_CAPACITY_HOURS;
  const currentLevel = storageLevelForCapacityHours(currentCapacityHours);
  if (currentLevel >= STORAGE_MAX_LEVEL) {
    return jsonResponse({ error: "max_level_reached", level: currentLevel }, 400);
  }
  const newLevel = currentLevel + 1;
  const newCapacityHours = STORAGE_LEVELS[newLevel - 1];
  const newCapacitySeconds = newCapacityHours * 3600;
  const oldCapacitySeconds = currentCapacityHours * 3600;
  if (row.coins < STORAGE_UPGRADE_COST_COINS) {
    return jsonResponse({ error: "insufficient_funds" }, 400);
  }
  const perSecondRate = (row.total_speed || 0) / 3600;
  const elapsedSeconds = Math.max(0, (Date.now() - Date.parse(row.last_claim_at)) / 1000);
  const preUpgradeAccrued = Math.min(elapsedSeconds, oldCapacitySeconds) * perSecondRate;
  const nowIso = new Date().toISOString();
  // the cost, the credit of the storage, the new capacity and the reset are one write, guarded on the values the
  // credit was worked out from, so nothing has to be given back and the same storage cannot be paid twice
  const updatedUser = await env.DB.prepare(
    `UPDATE users SET coins = coins - ? + ?, locked_coins = MAX(0, COALESCE(locked_coins, 0) - ?), capacity_hours = ?, last_claim_at = ?
     WHERE telegram_id = ? AND coins >= ? AND capacity_hours = ? AND last_claim_at = ? AND total_speed IS ?
     RETURNING coins, locked_coins`
  ).bind(
    STORAGE_UPGRADE_COST_COINS, preUpgradeAccrued, STORAGE_UPGRADE_COST_COINS, newCapacityHours, nowIso,
    telegramId, STORAGE_UPGRADE_COST_COINS, currentCapacityHours, row.last_claim_at, row.total_speed
  ).first();
  if (!updatedUser) {
    return jsonResponse({ error: "level_changed" }, 409);
  }
  return jsonResponse({
    locked_coins: updatedUser.locked_coins || 0,
    level: newLevel,
    capacity_hours: newCapacityHours,
    capacity_seconds: newCapacitySeconds,
    coins: updatedUser.coins,
    storage_credited: preUpgradeAccrued,
    is_max_level: newLevel >= STORAGE_MAX_LEVEL
  });
}

// /api/promo/redeem
async function handlePromoRedeem(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
  if (!code) return jsonResponse({ error: "missing_code" }, 400);
  const promo = await env.DB.prepare(
    "SELECT code, reward, currency, max_uses, uses_count, expires_at FROM promo_codes WHERE code = ?"
  ).bind(code).first();
  if (!promo) return jsonResponse({ error: "invalid_code" }, 404);
  if (promo.expires_at && Date.now() > Date.parse(promo.expires_at)) {
    return jsonResponse({ error: "code_expired" }, 400);
  }
  // check only (the app asks before its ad, so no ad is shown for a code that cannot be redeemed): the same answers
  // as a redeem, nothing is written; the redeem after the ad checks everything again
  if (body.check === true) {
    const used = await env.DB.prepare(
      "SELECT 1 FROM promo_redemptions WHERE telegram_id = ? AND code = ?"
    ).bind(telegramId, code).first();
    if (used) return jsonResponse({ error: "already_redeemed" }, 409);
    if (promo.max_uses != null && (promo.uses_count || 0) >= promo.max_uses) {
      return jsonResponse({ error: "code_exhausted" }, 400);
    }
    return jsonResponse({ ok: true });
  }
  // One transaction, all or nothing: the redemption is recorded only if this user has not used the code and it
  // has uses left; the counter and the reward each follow only if the statement before them changed a row.
  // (user, code) is the table's primary key, so the same user can never be recorded twice.
  const column = promo.currency === "gram" ? "gram" : "coins";
  let results;
  try {
    results = await env.DB.batch([
      env.DB.prepare(
        `INSERT OR IGNORE INTO promo_redemptions (telegram_id, code)
         SELECT ?, ? WHERE EXISTS (
           SELECT 1 FROM promo_codes WHERE code = ? AND (max_uses IS NULL OR uses_count < max_uses)
         ) AND EXISTS (SELECT 1 FROM users WHERE telegram_id = ?)`
      ).bind(telegramId, code, code, telegramId),
      env.DB.prepare(
        "UPDATE promo_codes SET uses_count = uses_count + 1 WHERE code = ? AND changes() = 1"
      ).bind(code),
      env.DB.prepare(
        `UPDATE users SET ${column} = ${column} + ? WHERE telegram_id = ? AND changes() = 1`
      ).bind(promo.reward, telegramId),
      env.DB.prepare("SELECT coins, gram FROM users WHERE telegram_id = ?").bind(telegramId)
    ]);
  } catch (e) {
    console.error("promo redeem batch failed:", e?.message || e);
    return jsonResponse({ error: "server_error" }, 500);
  }
  if (!results[2].meta || results[2].meta.changes !== 1) {
    // nothing was recorded: either this user already used the code, or it has no uses left
    const used = await env.DB.prepare(
      "SELECT 1 FROM promo_redemptions WHERE telegram_id = ? AND code = ?"
    ).bind(telegramId, code).first();
    return used
      ? jsonResponse({ error: "already_redeemed" }, 409)
      : jsonResponse({ error: "code_exhausted" }, 400);
  }
  const updatedUser = (results[3].results || [])[0];
  return jsonResponse({
    reward: promo.reward,
    currency: column,
    coins: updatedUser.coins,
    gram: updatedUser.gram
  });
}

// /api/exchange
async function handleExchange(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const amountCoins = Number(body.amount);
  if (!Number.isFinite(amountCoins) || amountCoins <= 0) {
    return jsonResponse({ error: "invalid_amount" }, 400);
  }
  if (amountCoins < EXCHANGE_MIN_COINS) {
    return jsonResponse({ error: "below_minimum", minimum: EXCHANGE_MIN_COINS }, 400);
  }
  const gramAmount = amountCoins * EXCHANGE_RATE_COIN_TO_GRAM;
  // deposited coins (locked_coins) are for pets and upgrades only; only the rest can become Gram
  const updatedUser = await env.DB.prepare(
    `UPDATE users SET coins = coins - ?, gram = gram + ?
     WHERE telegram_id = ? AND coins - COALESCE(locked_coins, 0) >= ?
     RETURNING coins, gram, locked_coins`
  ).bind(amountCoins, gramAmount, telegramId, amountCoins).first();
  if (!updatedUser) {
    const current = await env.DB.prepare(
      "SELECT coins, locked_coins FROM users WHERE telegram_id = ?"
    ).bind(telegramId).first();
    if (current && current.coins >= amountCoins) {
      return jsonResponse({
        error: "locked_coins",
        exchangeable: Math.max(0, current.coins - (current.locked_coins || 0)),
        locked_coins: current.locked_coins || 0
      }, 400);
    }
    return jsonResponse({ error: "insufficient_funds" }, 400);
  }
  return jsonResponse({
    locked_coins: updatedUser.locked_coins || 0,
    exchanged_coins: amountCoins,
    received_gram: gramAmount,
    coins: updatedUser.coins,
    gram: updatedUser.gram
  });
}

// /api/deposit/info
async function handleDepositInfo(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  return jsonResponse({
    address: env.DEPOSIT_ADDRESS || "",
    memo: String(telegramId),
    min_gram: DEPOSIT_MIN_GRAM,
    rate_gram_to_coins: DEPOSIT_GRAM_TO_COINS_RATE
  });
}

// Deposit bonus: one row (id 1) with the percent and when it starts and ends
let depositBonusMemo = { at: 0, row: null };
async function readDepositBonus(env) {
  try {
    return await env.DB.prepare("SELECT percent, starts_at, ends_at FROM deposit_bonus WHERE id = 1").first();
  } catch (e) {
    return null;
  }
}
// the app asks on every open, so each worker instance keeps the row for a minute (Cloudflare's cache does nothing on
// workers.dev); a change from the admin panel reaches everyone within that minute
async function getDepositBonusMemo(env) {
  const now = Date.now();
  if (now - depositBonusMemo.at < DEPOSIT_BONUS_MEMO_MS) return depositBonusMemo.row;
  const row = await readDepositBonus(env);
  depositBonusMemo = { at: now, row };
  return row;
}
function depositBonusAt(row, at) {
  return row && row.percent > 0 && row.starts_at <= at && at < row.ends_at ? row : null;
}
function depositBonusAdminView(row) {
  const now = Date.now();
  return {
    percent: row ? row.percent : 0,
    starts_at: row ? row.starts_at : null,
    ends_at: row ? row.ends_at : null,
    active: !!depositBonusAt(row, now),
    now
  };
}

// /api/admin/deposit_bonus/get
async function handleAdminDepositBonusGet(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  return jsonResponse(depositBonusAdminView(await readDepositBonus(env)));
}

// /api/admin/deposit_bonus/start: only when no bonus is running, so the percent never changes while one runs (a
// deposit sent at one percent is never paid at another)
async function handleAdminDepositBonusStart(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  // whole numbers only, from 5% to 200%
  const percent = Number(body.percent);
  const days = Number(body.days);
  if (!Number.isInteger(percent) || percent < DEPOSIT_BONUS_MIN_PERCENT || percent > DEPOSIT_BONUS_MAX_PERCENT) {
    return jsonResponse({ error: "invalid_percent" }, 400);
  }
  if (!Number.isInteger(days) || days < 1 || days > DEPOSIT_BONUS_MAX_DAYS) {
    return jsonResponse({ error: "invalid_days" }, 400);
  }
  const now = Date.now();
  const result = await env.DB.prepare(
    `INSERT INTO deposit_bonus (id, percent, starts_at, ends_at) VALUES (1, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET percent = excluded.percent, starts_at = excluded.starts_at, ends_at = excluded.ends_at
     WHERE deposit_bonus.ends_at <= ?`
  ).bind(percent, now, now + days * 86_400_000, now).run();
  const row = await readDepositBonus(env);
  if (!result.meta?.changes) {
    return jsonResponse({ error: "already_active", ...depositBonusAdminView(row) }, 409);
  }
  depositBonusMemo = { at: 0, row: null };
  return jsonResponse(depositBonusAdminView(row));
}

// /api/admin/deposit_bonus/stop: ends it now; deposits sent before this moment keep their bonus
async function handleAdminDepositBonusStop(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const now = Date.now();
  await env.DB.prepare("UPDATE deposit_bonus SET ends_at = ? WHERE id = 1 AND ends_at > ?").bind(now, now).run();
  depositBonusMemo = { at: 0, row: null };
  return jsonResponse(depositBonusAdminView(await readDepositBonus(env)));
}

// /api/deposit/check
async function handleDepositCheck(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  if (!env.DEPOSIT_ADDRESS) {
    return jsonResponse({ error: "deposit_not_configured" }, 500);
  }
  const doId = env.DEPOSIT_CHECKER.idFromName(`user_${telegramId}`);
  const doStub = env.DEPOSIT_CHECKER.get(doId);
  const doRes = await doStub.fetch("https://do/start", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ telegramId, memo: String(telegramId) })
  });
  return new Response(doRes.body, {
    status: doRes.status,
    headers: { "Content-Type": "application/json" }
  });
}

// /api/deposit/status
async function handleDepositStatus(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const doId = env.DEPOSIT_CHECKER.idFromName(`user_${telegramId}`);
  const doStub = env.DEPOSIT_CHECKER.get(doId);
  const doRes = await doStub.fetch("https://do/status");
  const doData = await doRes.json();
  if (doData.status === "found" || doData.status === "already_processed") {
    const updatedUser = await env.DB.prepare(
      "SELECT coins, gram, locked_coins FROM users WHERE telegram_id = ?"
    ).bind(telegramId).first();
    return jsonResponse({ ...doData, coins: updatedUser.coins, gram: updatedUser.gram, locked_coins: updatedUser.locked_coins || 0 });
  }
  return jsonResponse(doData);
}

// DepositChecker (Durable Object)
export class DepositChecker {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/start" && request.method === "POST") {
      const currentStatus = await this.state.storage.get("status");
      if (currentStatus === "pending") {
        return jsonResponse({ status: "pending", alreadyRunning: true, next_check_at: await this.state.storage.getAlarm() });
      }
      const { telegramId, memo } = await request.json();
      await this.state.storage.put("telegramId", telegramId);
      await this.state.storage.put("memo", String(memo));
      await this.state.storage.put("status", "pending");
      await this.state.storage.put("startTime", Date.now());
      await this.state.storage.put("attempts", 0);
      await this.state.storage.delete("amountGram");
      await this.state.storage.delete("coinsCredited");
      await this.state.storage.delete("bonusCoins");
      await this.state.storage.delete("bonusPercent");
      const nextCheckAt = Date.now() + DEPOSIT_CHECK_FIRST_DELAY_MS;
      await this.state.storage.setAlarm(nextCheckAt);
      return jsonResponse({ status: "pending", next_check_at: nextCheckAt });
    }
    if (url.pathname === "/status" && request.method === "GET") {
      const status = (await this.state.storage.get("status")) ?? "idle";
      const amountGram = (await this.state.storage.get("amountGram")) ?? null;
      const coinsCredited = (await this.state.storage.get("coinsCredited")) ?? null;
      const bonusCoins = (await this.state.storage.get("bonusCoins")) ?? 0;
      const bonusPercent = (await this.state.storage.get("bonusPercent")) ?? 0;
      const nextCheckAt = status === "pending" ? await this.state.storage.getAlarm() : null;
      return jsonResponse({ status, amount_gram: amountGram, coins_credited: coinsCredited, bonus_coins: bonusCoins, bonus_percent: bonusPercent, next_check_at: nextCheckAt });
    }
    return jsonResponse({ error: "not_found" }, 404);
  }
  async alarm() {
    const telegramId = await this.state.storage.get("telegramId");
    const memo = await this.state.storage.get("memo");
    const startTime = await this.state.storage.get("startTime");
    let attempts = (await this.state.storage.get("attempts")) || 0;
    attempts++;
    await this.state.storage.put("attempts", attempts);
    if (Date.now() - startTime > DEPOSIT_CHECK_TIMEOUT_MS) {
      await this.state.storage.put("status", "timeout");
      return;
    }
    const depositAddress = this.env.DEPOSIT_ADDRESS || "";
    const headers = { "Accept": "application/json" };
    if (this.env.TONCENTER_API_KEY) headers["X-API-Key"] = this.env.TONCENTER_API_KEY;
    try {
      const tonRes = await fetch(
        `https://toncenter.com/api/v2/getTransactions?address=${encodeURIComponent(depositAddress)}&limit=10&archival=false`,
        { headers }
      );
      if (tonRes.ok) {
        const tonData = await tonRes.json();
        if (tonData?.ok && Array.isArray(tonData.result)) {
          for (const tx of tonData.result) {
            const inMsg = tx.in_msg;
            if (!inMsg || !inMsg.value || Number(inMsg.value) === 0) continue;
            let txComment = "";
            if (typeof inMsg.message === "string" && inMsg.message.length > 0) {
              txComment = inMsg.message;
            } else {
              const msgData = inMsg.msg_data;
              if (msgData?.["@type"] === "msg.dataText" && msgData.text) {
                try {
                  txComment = atob(msgData.text).replace(/^\x00+/, "");
                } catch (e) {
                  txComment = "";
                }
              }
            }
            if (txComment.trim() !== String(memo).trim()) continue;
            const txHash = tx.transaction_id?.hash;
            if (!txHash) continue;
            const amountGram = Number(inMsg.value) / 1e9;
            if (amountGram < DEPOSIT_MIN_GRAM) {
              await this.state.storage.put("status", "below_minimum");
              await this.state.storage.put("amountGram", amountGram);
              return;
            }
            // the bonus goes by when the transaction was sent (its time is in the transaction), read straight from D1
            const bonus = depositBonusAt(await readDepositBonus(this.env), Number(tx.utime) * 1000);
            const bonusPercent = bonus ? bonus.percent : 0;
            const baseCoins = amountGram * DEPOSIT_GRAM_TO_COINS_RATE;
            const bonusCoins = Math.round(baseCoins * bonusPercent / 100);
            const coinsCredited = baseCoins + bonusCoins;
            const depositor = await this.env.DB.prepare(
              "SELECT referred_by FROM users WHERE telegram_id = ?"
            ).bind(telegramId).first();
            const referrerId = depositor?.referred_by || null;
            // the inviter's commission is on the deposit itself, never on the bonus
            const referralCommission = referrerId ? baseCoins * REFERRAL_DEPOSIT_COMMISSION_RATE : 0;
            const depositBatch = [
              this.env.DB.prepare(
                "INSERT INTO deposits (telegram_id, tx_hash, amount_gram, coins_credited, bonus_coins, bonus_percent, status, memo, created_at) VALUES (?, ?, ?, ?, ?, ?, 'confirmed', ?, ?)"
              ).bind(telegramId, txHash, amountGram, coinsCredited, bonusCoins, bonusPercent, memo, Date.now()),
              // deposited coins (bonus included) are also locked: usable for pets and upgrades, never exchangeable to Gram
              this.env.DB.prepare(
                "UPDATE users SET coins = coins + ?, locked_coins = COALESCE(locked_coins, 0) + ? WHERE telegram_id = ?"
              ).bind(coinsCredited, coinsCredited, telegramId)
            ];
            if (referrerId) {
              depositBatch.push(
                this.env.DB.prepare(
                  "UPDATE users SET referral_pending_earnings = referral_pending_earnings + ?, referral_deposit_commission_total = referral_deposit_commission_total + ? WHERE telegram_id = ?"
                ).bind(referralCommission, referralCommission, referrerId),
                this.env.DB.prepare(
                  "UPDATE referrals SET earned_coins = earned_coins + ? WHERE referrer_id = ? AND referred_id = ?"
                ).bind(referralCommission, referrerId, telegramId),
                this.env.DB.prepare(
                  "INSERT INTO referral_commission_log (telegram_id, amount, created_at) VALUES (?, ?, ?)"
                ).bind(referrerId, referralCommission, Date.now())
              );
            }
            try {
              await this.env.DB.batch(depositBatch);
            } catch (e) {
              const errMsg = String(e?.message || e).toLowerCase();
              if (errMsg.includes("unique")) {
                await this.state.storage.put("status", "already_processed");
                await this.state.storage.put("amountGram", amountGram);
                return;
              }
              break;
            }
            await this.state.storage.put("status", "found");
            await this.state.storage.put("amountGram", amountGram);
            await this.state.storage.put("coinsCredited", coinsCredited);
            await this.state.storage.put("bonusCoins", bonusCoins);
            await this.state.storage.put("bonusPercent", bonusPercent);
            await this.notifyUser(telegramId, amountGram, coinsCredited, bonusCoins, bonusPercent);
            return;
          }
        }
      }
    } catch (e) {
    }
    if (attempts < DEPOSIT_CHECK_MAX_ATTEMPTS) {
      await this.state.storage.setAlarm(Date.now() + DEPOSIT_CHECK_RETRY_DELAY_MS);
    } else {
      await this.state.storage.put("status", "timeout");
    }
  }
  async notifyUser(telegramId, amountGram, coinsCredited, bonusCoins, bonusPercent) {
    if (!this.env.BOT_TOKEN) return;
    const coins = (value) => Math.round(value).toLocaleString("en-US");
    // with a bonus, "Credited" stays the deposit itself and the bonus and the total follow it
    const lines = bonusCoins > 0
      ? `🪙 Credited: <b>${coins(coinsCredited - bonusCoins)} Coins</b>\n` +
        `🎁 Bonus (+${bonusPercent}%): <b>${coins(bonusCoins)} Coins</b>\n` +
        `💰 Total: <b>${coins(coinsCredited)} Coins</b>`
      : `🪙 Credited: <b>${coins(coinsCredited)} Coins</b>`;
    try {
      await sendMessage(this.env, telegramId, {
        text:
          `✅ <b>Deposit Confirmed!</b>\n\n` +
          `💎 Amount: <b>${amountGram.toFixed(4)} Gram</b>\n` +
          lines,
        parse_mode: "HTML"
      });
    } catch (e) {}
  }
}

// /api/withdraw/request
// The request is saved (and the balance charged) before its messages go out. If the app is closed in between,
// Cloudflare would stop the Worker there and the admin would never get the request; waitUntil, set before anything
// runs, keeps it going (up to 30 s after the app has gone). A request stuck anyway is sent again from the admin
// panel (Resend Stuck Withdrawals)
async function handleWithdrawRequest(request, env, ctx) {
  const work = handleWithdrawRequestWork(request, env);
  if (ctx) ctx.waitUntil(work.catch(() => {}));
  return work;
}
async function handleWithdrawRequestWork(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId, rawUsername, firstName } = auth;
  const rawAmount = Number(body.amount);
  const amountUnits = Number.isFinite(rawAmount) ? gramUnits(rawAmount, 2) : 0;
  const amountGram = amountUnits / 100;
  const address = typeof body.address === "string" ? body.address.trim() : "";
  if (!Number.isFinite(rawAmount) || amountGram < WITHDRAW_MIN_GRAM) {
    return jsonResponse({ error: "below_minimum", minimum: WITHDRAW_MIN_GRAM }, 400);
  }
  if (!address) {
    return jsonResponse({ error: "missing_address" }, 400);
  }
  const now = Date.now();
  const cooldownCutoff = now - WITHDRAW_COOLDOWN_MS;
  // the fee is WITHDRAW_FEE_RATE of the amount asked for (in 1/10000 Gram: exact); what is sent is the rest, cut to
  // 2 decimals. The balance is charged only what is sent plus the fee: the cut-off part (under 0.01) stays in it.
  // e.g. 0.1 asked: fee 0.005, sent 0.09, charged 0.095, 0.005 stays
  const feeBasisPoints = Math.round(WITHDRAW_FEE_RATE * 10000);
  const netUnits = Math.floor(amountUnits * (10000 - feeBasisPoints) / 10000);
  const netGram = netUnits / 100;
  const feeUnits = Math.ceil(amountUnits * feeBasisPoints / 100); // 1/10000 Gram
  const feeGram = feeUnits / 10000;
  const chargeGram = (netUnits * 100 + feeUnits) / 10000;
  const reserveStmt = env.DB.prepare(
    `UPDATE users SET gram = gram - ?, last_withdraw_request_at = ?
     WHERE telegram_id = ? AND gram >= ? AND banned_at IS NULL
       AND (last_withdraw_request_at IS NULL OR last_withdraw_request_at <= ?)
       AND (CASE WHEN ads_today_date = date('now') THEN ads_today ELSE 0 END) >= ?
       AND active_referrals_count >= ?
     RETURNING gram`
  ).bind(chargeGram, now, telegramId, chargeGram, cooldownCutoff, WITHDRAW_DAILY_ADS, WITHDRAW_ACTIVE_REFERRALS);
  // changes() is the row count of reserveStmt just before it in the batch, so a refused request records nothing
  const insertStmt = env.DB.prepare(
    `INSERT INTO withdrawals
       (telegram_id, raw_username, first_name, amount_gram, fee_gram, net_gram, address, status, created_at)
     SELECT ?, ?, ?, ?, ?, ?, ?, 'pending', ?
     WHERE changes() = 1`
  ).bind(telegramId, rawUsername, firstName, chargeGram, feeGram, netGram, address, now);
  let batchResults;
  try {
    batchResults = await env.DB.batch([reserveStmt, insertStmt]);
  } catch (e) {
    console.error("withdraw request batch failed:", e?.message || e);
    return jsonResponse({ error: "server_error" }, 500);
  }
  const [reserveResult, insertResult] = batchResults;
  const reserved = reserveResult.results && reserveResult.results[0];
  if (!reserved) {
    const user = await env.DB.prepare(
      "SELECT gram, last_withdraw_request_at, banned_at, ads_today, ads_today_date, active_referrals_count FROM users WHERE telegram_id = ?"
    ).bind(telegramId).first();
    if (user && user.banned_at) {
      return jsonResponse({ error: "banned" }, 403);
    }
    if (user && user.last_withdraw_request_at && user.last_withdraw_request_at > cooldownCutoff) {
      return jsonResponse({
        error: "cooldown_active",
        next_allowed_at: user.last_withdraw_request_at + WITHDRAW_COOLDOWN_MS
      }, 400);
    }
    if (!user || !(user.gram >= chargeGram)) {
      return jsonResponse({ error: "insufficient_funds" }, 400);
    }
    // enough Gram: the requirements are what is missing (shown in the To Withdraw window)
    const adsToday = user.ads_today_date === todayUTC() ? (user.ads_today || 0) : 0;
    const activeReferrals = user.active_referrals_count || 0;
    if (adsToday < WITHDRAW_DAILY_ADS || activeReferrals < WITHDRAW_ACTIVE_REFERRALS) {
      return jsonResponse({
        error: "requirements_not_met",
        ads_today: adsToday, ads_required: WITHDRAW_DAILY_ADS,
        active_referrals: activeReferrals, referrals_required: WITHDRAW_ACTIVE_REFERRALS
      }, 400);
    }
    return jsonResponse({ error: "insufficient_funds" }, 400);
  }
  if (!insertResult.meta || insertResult.meta.changes === 0) {
    // balance was reserved but no request row was written: give it back and clear the cooldown
    console.error("withdraw request row not written after reserve; refunding");
    await env.DB.prepare(
      "UPDATE users SET gram = gram + ?, last_withdraw_request_at = NULL WHERE telegram_id = ? AND last_withdraw_request_at = ?"
    ).bind(chargeGram, telegramId, now).run();
    return jsonResponse({ error: "server_error" }, 500);
  }
  const withdrawalId = insertResult.meta.last_row_id;
  const withdrawArgs = { telegramId, rawUsername, firstName, netGram, address };
  // the admin gets a private copy of the request: replying to it with the TxID approves it, replying with "reject"
  // rejects it; its Accept button (requests up to WITHDRAW_AUTO_MAX_GRAM) sends it from the bot wallet, its Reject
  // button asks for the reason. Nothing goes to the channel now: it only gets the success post, once approved.
  // Telegram answering that the copy failed (a rate limit, an outage) means it was not sent, so it is sent once more;
  // no answer in time may mean it was sent, so it is not sent again (no second copy of the same request)
  const adminPayload = {
    chat_id: ADMIN_TELEGRAM_ID,
    text: buildAdminWithdrawText("pending", withdrawalId, { ...withdrawArgs, info: await withdrawAdminInfo(env, telegramId) }),
    parse_mode: "HTML",
    reply_markup: withdrawAdminKeyboard({ id: withdrawalId, net_gram: netGram, auto_send: null })
  };
  let adminCopy = await withdrawTelegramCall(env, "sendMessage", adminPayload);
  if (adminCopy.state === "failed") {
    const retryAfter = Number(adminCopy.data.parameters && adminCopy.data.parameters.retry_after) || 0;
    await new Promise((resolve) => setTimeout(resolve, Math.min(Math.max(retryAfter, 0.5), 3) * 1000));
    adminCopy = await withdrawTelegramCall(env, "sendMessage", adminPayload);
  }
  if (adminCopy.state === "ok") {
    // the buttons' messages (the Reject question, a failed send) refer to the copy by this number
    await env.DB.prepare("UPDATE withdrawals SET admin_message_id = ? WHERE id = ?")
      .bind(adminCopy.result.message_id, withdrawalId).run()
      .catch((e) => console.error("withdraw admin copy number not saved:", e?.message || e));
  } else {
    console.error("withdraw admin copy not sent:", adminCopy.state, JSON.stringify(adminCopy.data || adminCopy.error || null));
    // so the request is not missed it goes to the channel with the Approve / Reject buttons (only the admin can use them)
    const fallbackPost = await withdrawTelegramCall(env, "sendMessage", {
      chat_id: ADMIN_CHANNEL_ID,
      text: buildWithdrawText("pending", withdrawArgs),
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [[
          { text: "✅ Approve", callback_data: `wd_approve_${withdrawalId}` },
          { text: "❌ Reject", callback_data: `wd_reject_${withdrawalId}` }
        ]]
      }
    });
    if (fallbackPost.state === "ok") {
      if (!(await saveWithdrawChannelPost(env, withdrawalId, fallbackPost.result.message_id))) {
        console.error("withdraw fallback post number not saved:", withdrawalId, fallbackPost.result.message_id);
      }
    } else {
      console.error("withdraw fallback post not sent:", fallbackPost.state, JSON.stringify(fallbackPost.data || fallbackPost.error || null));
    }
  }
  try {
    await sendMessage(env, telegramId, {
      text:
        `📨 Withdrawal Request Created\n\n` +
        `Your request for ${formatWithdrawGram(netGram)} Gram has been received and is being processed.\n\n` +
        `⏱ This usually takes a few minutes, but can sometimes take up to 24 hours.`
    });
  } catch (e) {
    console.error("withdraw confirmation DM failed:", e?.message || e);
  }
  return jsonResponse({
    gram: reserved.gram,
    net_gram: netGram,
    next_allowed_at: now + WITHDRAW_COOLDOWN_MS
  });
}

// /api/wallet/history
async function handleWalletHistory(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const [depositsResult, withdrawalsResult, referralCommissionResult] = await env.DB.batch([
    env.DB.prepare(
      "SELECT coins_credited AS amount, created_at FROM deposits WHERE telegram_id = ? AND status = 'confirmed' ORDER BY created_at DESC LIMIT 5"
    ).bind(telegramId),
    env.DB.prepare(
      "SELECT net_gram AS amount, status, created_at FROM withdrawals WHERE telegram_id = ? ORDER BY created_at DESC LIMIT 5"
    ).bind(telegramId),
    env.DB.prepare(
      "SELECT amount, created_at FROM referral_commission_log WHERE telegram_id = ? ORDER BY created_at DESC LIMIT 5"
    ).bind(telegramId)
  ]);
  const items = [];
  for (const row of (depositsResult.results || [])) {
    items.push({ type: "deposit", amount: row.amount, status: "confirmed", created_at: row.created_at });
  }
  for (const row of (withdrawalsResult.results || [])) {
    // a request being sent by the Accept button still shows as pending
    items.push({ type: "withdraw", amount: row.amount, status: row.status === "sending" ? "pending" : row.status, created_at: row.created_at });
  }
  for (const row of (referralCommissionResult.results || [])) {
    items.push({ type: "referral_commission", amount: row.amount, created_at: row.created_at });
  }
  items.sort((a, b) => b.created_at - a.created_at);
  return jsonResponse({ items: items.slice(0, 10) });
}

// /api/ads/reward (Adsgram)
async function handleAdsReward(url, env) {
  const secret = url.searchParams.get("secret");
  if (!env.ADSGRAM_REWARD_SECRET || secret !== env.ADSGRAM_REWARD_SECRET) {
    return new Response("forbidden", { status: 403 });
  }
  const telegramId = parseInt(url.searchParams.get("userid"), 10);
  if (!Number.isFinite(telegramId)) {
    return new Response("bad request", { status: 400 });
  }
  if (url.searchParams.get("task") === "bonus_ad") {
    return handleBonusAdReward(telegramId, env);
  }
  // gate block: counts the ad like a GigaPub gate ad (no coins, not against the task's daily count)
  if (url.searchParams.get("task") === "gate") {
    await bumpLifetimeAdsWatched(env, telegramId);
    return new Response("OK", { status: 200 });
  }
  if (url.searchParams.get("task") === "sponsored") {
    return handleSponsoredTaskReward(telegramId, env);
  }
  const row = await env.DB.prepare(
    "SELECT adsgram_task_count, adsgram_task_date FROM users WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!row) {
    return new Response("user not found", { status: 404 });
  }
  const today = todayUTC();
  const countToday = row.adsgram_task_date === today ? (row.adsgram_task_count || 0) : 0;
  if (countToday >= ADS_TASK_DAILY_LIMIT) {
    return new Response("limit reached", { status: 200 });
  }
  const newCount = countToday + 1;
  // reward and ad counters in one write; RETURNING gives the new lifetime count without a second read
  const updated = await env.DB.prepare(
    `UPDATE users SET coins = coins + ?, adsgram_task_count = ?, adsgram_task_date = ?, lifetime_ads_watched = COALESCE(lifetime_ads_watched, 0) + 1, weekly_ads_watched = weekly_ads_watched + 1, ${ADS_TODAY_PLUS_ONE}
     WHERE telegram_id = ? AND (adsgram_task_date IS NULL OR adsgram_task_date <> ? OR adsgram_task_count = ?)
     RETURNING lifetime_ads_watched, referred_by`
  ).bind(ADS_TASK_REWARD_COINS, newCount, today, telegramId, today, countToday).first();
  if (updated) {
    await activateReferralOnLifetimeAds(env, telegramId, updated.referred_by, updated.lifetime_ads_watched);
  }
  return new Response("OK", { status: 200 });
}

// Sponsored Task: Adsgram checks the advertiser's task was done and calls this once per completed task.
// Reward, daily count and ad counters in one write; the WHERE refuses it past the daily limit, so no read is needed first
async function handleSponsoredTaskReward(telegramId, env) {
  const today = todayUTC();
  const updated = await env.DB.prepare(
    `UPDATE users SET coins = coins + ?,
       sponsored_task_count = CASE WHEN sponsored_task_date = ? THEN sponsored_task_count + 1 ELSE 1 END, sponsored_task_date = ?,
       lifetime_ads_watched = COALESCE(lifetime_ads_watched, 0) + 1, weekly_ads_watched = weekly_ads_watched + 1, ${ADS_TODAY_PLUS_ONE}
     WHERE telegram_id = ? AND (sponsored_task_date IS NULL OR sponsored_task_date <> ? OR sponsored_task_count < ?)
     RETURNING lifetime_ads_watched, referred_by`
  ).bind(SPONSORED_TASK_REWARD_COINS, today, today, telegramId, today, SPONSORED_TASK_DAILY_LIMIT).first();
  if (!updated) {
    return new Response("limit reached or user not found", { status: 200 });
  }
  await activateReferralOnLifetimeAds(env, telegramId, updated.referred_by, updated.lifetime_ads_watched);
  return new Response("OK", { status: 200 });
}

// Lifetime ads counter
async function bumpLifetimeAdsWatched(env, telegramId) {
  // one write; RETURNING gives the new lifetime count without a separate read
  const updated = await env.DB.prepare(
    `UPDATE users SET lifetime_ads_watched = COALESCE(lifetime_ads_watched, 0) + 1, weekly_ads_watched = weekly_ads_watched + 1, ${ADS_TODAY_PLUS_ONE}
     WHERE telegram_id = ?
     RETURNING lifetime_ads_watched, referred_by`
  ).bind(telegramId).first();
  if (!updated) return;
  await activateReferralOnLifetimeAds(env, telegramId, updated.referred_by, updated.lifetime_ads_watched);
}

// A referral becomes active (the inviter's bonus) once the invited user has both ACTIVE_FRIEND_ADS_THRESHOLD lifetime
// ads and the news channel joined. The channel counts as joined when the Check in channel task was ever claimed
// (checkin1_claimed_date is set only after Telegram confirmed the membership) or, once, when Telegram confirms it at
// the friend's threshold ad (a friend who joined the channel elsewhere). Friends already active stay active.
async function activateReferralOnLifetimeAds(env, telegramId, referredBy, lifetimeAds) {
  if (!referredBy || lifetimeAds < ACTIVE_FRIEND_ADS_THRESHOLD) return;
  if (await activateReferral(env, telegramId, referredBy, false)) return;
  // the lifetime count goes up one ad at a time in a single write, so only one ad ever sees the threshold itself:
  // Telegram is asked at most once per friend
  if (lifetimeAds !== ACTIVE_FRIEND_ADS_THRESHOLD) return;
  const member = await fetchChatMemberOnce(env, CHECKIN_NEWS_CHANNEL, telegramId);
  if (member.state === "member") await activateReferral(env, telegramId, referredBy, true);
}
// one batch, so a friend is never marked active without the inviter's bonus and counters; changes() is the row count
// of the statement just before it, so an already active friend (or one without the channel) pays nothing.
// channelConfirmed: Telegram has just confirmed the membership. Returns whether the friend became active now.
async function activateReferral(env, telegramId, referredBy, channelConfirmed) {
  const [activated] = await env.DB.batch([
    env.DB.prepare(
      `UPDATE referrals SET is_active = 1, earned_coins = earned_coins + ?
       WHERE referrer_id = ? AND referred_id = ? AND is_active = 0
         AND (? = 1 OR EXISTS (SELECT 1 FROM users WHERE telegram_id = ? AND checkin1_claimed_date IS NOT NULL))`
    ).bind(REFERRAL_ACTIVE_BONUS_COINS, referredBy, telegramId, channelConfirmed ? 1 : 0, telegramId),
    env.DB.prepare(
      `UPDATE users SET referral_pending_earnings = referral_pending_earnings + ?, active_referrals_count = active_referrals_count + 1, weekly_active_referrals = weekly_active_referrals + 1
       WHERE telegram_id = ? AND changes() = 1`
    ).bind(REFERRAL_ACTIVE_BONUS_COINS, referredBy)
  ]);
  return !!(activated && activated.meta && activated.meta.changes === 1);
}

// /api/pets/claim_happy_dog
async function handleClaimHappyDog(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const existing = await env.DB.prepare(
    "SELECT 1 FROM user_pets WHERE telegram_id = ? AND pet_id = 'happy_dog'"
  ).bind(telegramId).first();
  if (existing) return jsonResponse({ error: "already_claimed" }, 409);
  const row = await env.DB.prepare(
    `SELECT u.active_referrals_count, u.total_speed, u.capacity_hours, u.last_claim_at
     FROM users u
     WHERE u.telegram_id = ?`
  ).bind(telegramId).first();
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  if ((row.active_referrals_count || 0) < HAPPY_DOG_FRIENDS_THRESHOLD) {
    return jsonResponse({ error: "not_eligible", active_referrals_count: row.active_referrals_count || 0 }, 403);
  }
  const capacitySeconds = (row.capacity_hours || STORAGE_DEFAULT_CAPACITY_HOURS) * 3600;
  let preClaimAccrued = 0;
  if (row.last_claim_at) {
    const elapsedSeconds = Math.max(0, (Date.now() - Date.parse(row.last_claim_at)) / 1000);
    preClaimAccrued = Math.min(elapsedSeconds, capacitySeconds) * ((row.total_speed || 0) / 3600);
  }
  const nowIso = new Date().toISOString();
  // the new speed, the credit of the storage and its reset are one write, guarded on the values the credit was worked
  // out from, so a storage claim in between cannot pay the same storage twice; RETURNING gives the new values
  const storageSet = row.last_claim_at ? "last_claim_at = ?" : "capacity_hours = " + STORAGE_DEFAULT_CAPACITY_HOURS + ", last_claim_at = ?";
  const userStmt = env.DB.prepare(
    `UPDATE users SET total_speed = total_speed + ?, coins = coins + ?, ${storageSet}
     WHERE telegram_id = ? AND last_claim_at IS ? AND total_speed IS ? AND capacity_hours IS ?
     RETURNING total_speed, coins`
  ).bind(HAPPY_DOG_SPEED, preClaimAccrued, nowIso, telegramId, row.last_claim_at, row.total_speed, row.capacity_hours);
  // changes() is the row count of the write just before it in the batch; a pet already claimed fails the batch and
  // nothing in it is kept
  const insertPetStmt = env.DB.prepare(
    "INSERT INTO user_pets (telegram_id, pet_id, level, current_speed) SELECT ?, 'happy_dog', 1, ? WHERE changes() = 1"
  ).bind(telegramId, HAPPY_DOG_SPEED);
  let userResult;
  try {
    [userResult] = await env.DB.batch([userStmt, insertPetStmt]);
  } catch (e) {
    return jsonResponse({ error: "already_claimed" }, 409);
  }
  const updatedUser = userResult.results && userResult.results[0];
  if (!updatedUser) {
    return jsonResponse({ error: "storage_changed" }, 409);
  }
  return jsonResponse({
    pet_id: "happy_dog",
    level: 1,
    speed: HAPPY_DOG_SPEED,
    total_speed: updatedUser.total_speed,
    coins: updatedUser.coins,
    storage_credited: preClaimAccrued
  });
}

// /api/pets/claim_guardian
async function handleClaimGuardian(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const existing = await env.DB.prepare(
    "SELECT 1 FROM user_pets WHERE telegram_id = ? AND pet_id = 'guardian'"
  ).bind(telegramId).first();
  if (existing) return jsonResponse({ error: "already_claimed" }, 409);
  const row = await env.DB.prepare(
    `SELECT u.lifetime_ads_watched, u.total_speed, u.capacity_hours, u.last_claim_at
     FROM users u
     WHERE u.telegram_id = ?`
  ).bind(telegramId).first();
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  if ((row.lifetime_ads_watched || 0) < GUARDIAN_ADS_THRESHOLD) {
    return jsonResponse({ error: "not_eligible", lifetime_ads_watched: row.lifetime_ads_watched || 0 }, 403);
  }
  const capacitySeconds = (row.capacity_hours || STORAGE_DEFAULT_CAPACITY_HOURS) * 3600;
  let preClaimAccrued = 0;
  if (row.last_claim_at) {
    const elapsedSeconds = Math.max(0, (Date.now() - Date.parse(row.last_claim_at)) / 1000);
    preClaimAccrued = Math.min(elapsedSeconds, capacitySeconds) * ((row.total_speed || 0) / 3600);
  }
  const nowIso = new Date().toISOString();
  // the new speed, the credit of the storage and its reset are one write, guarded on the values the credit was worked
  // out from, so a storage claim in between cannot pay the same storage twice; RETURNING gives the new values
  const storageSet = row.last_claim_at ? "last_claim_at = ?" : "capacity_hours = " + STORAGE_DEFAULT_CAPACITY_HOURS + ", last_claim_at = ?";
  const userStmt = env.DB.prepare(
    `UPDATE users SET total_speed = total_speed + ?, coins = coins + ?, ${storageSet}
     WHERE telegram_id = ? AND last_claim_at IS ? AND total_speed IS ? AND capacity_hours IS ?
     RETURNING total_speed, coins`
  ).bind(GUARDIAN_SPEED, preClaimAccrued, nowIso, telegramId, row.last_claim_at, row.total_speed, row.capacity_hours);
  // changes() is the row count of the write just before it in the batch; a pet already claimed fails the batch and
  // nothing in it is kept
  const insertPetStmt = env.DB.prepare(
    "INSERT INTO user_pets (telegram_id, pet_id, level, current_speed) SELECT ?, 'guardian', 1, ? WHERE changes() = 1"
  ).bind(telegramId, GUARDIAN_SPEED);
  let userResult;
  try {
    [userResult] = await env.DB.batch([userStmt, insertPetStmt]);
  } catch (e) {
    return jsonResponse({ error: "already_claimed" }, 409);
  }
  const updatedUser = userResult.results && userResult.results[0];
  if (!updatedUser) {
    return jsonResponse({ error: "storage_changed" }, 409);
  }
  return jsonResponse({
    pet_id: "guardian",
    level: 1,
    speed: GUARDIAN_SPEED,
    total_speed: updatedUser.total_speed,
    coins: updatedUser.coins,
    storage_credited: preClaimAccrued
  });
}

// /api/pets/claim_ambassador
async function handleClaimAmbassador(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const existing = await env.DB.prepare(
    "SELECT 1 FROM user_pets WHERE telegram_id = ? AND pet_id = 'ambassador'"
  ).bind(telegramId).first();
  if (existing) return jsonResponse({ error: "already_claimed" }, 409);
  const grantRow = await env.DB.prepare(
    "SELECT speed, value_usd FROM ambassador_grants WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!grantRow) return jsonResponse({ error: "not_eligible" }, 403);
  const ambassadorSpeed = grantRow.speed;
  const storageRow = await env.DB.prepare(
    `SELECT u.total_speed, u.capacity_hours, u.last_claim_at
     FROM users u
     WHERE u.telegram_id = ?`
  ).bind(telegramId).first();
  if (!storageRow) return jsonResponse({ error: "user_not_found" }, 404);
  let preClaimAccrued = 0;
  if (storageRow.last_claim_at) {
    const capacitySeconds = (storageRow.capacity_hours || STORAGE_DEFAULT_CAPACITY_HOURS) * 3600;
    const elapsedSeconds = Math.max(0, (Date.now() - Date.parse(storageRow.last_claim_at)) / 1000);
    preClaimAccrued = Math.min(elapsedSeconds, capacitySeconds) * ((storageRow.total_speed || 0) / 3600);
  }
  const nowIso = new Date().toISOString();
  // the new speed, the credit of the storage and its reset are one write, guarded on the values the credit was worked
  // out from, so a storage claim in between cannot pay the same storage twice; RETURNING gives the new values
  const storageSet = storageRow.last_claim_at ? "last_claim_at = ?" : "capacity_hours = " + STORAGE_DEFAULT_CAPACITY_HOURS + ", last_claim_at = ?";
  const userStmt = env.DB.prepare(
    `UPDATE users SET total_speed = total_speed + ?, coins = coins + ?, ${storageSet}
     WHERE telegram_id = ? AND last_claim_at IS ? AND total_speed IS ? AND capacity_hours IS ?
     RETURNING total_speed, coins`
  ).bind(ambassadorSpeed, preClaimAccrued, nowIso, telegramId, storageRow.last_claim_at, storageRow.total_speed, storageRow.capacity_hours);
  // changes() is the row count of the write just before it in the batch; a pet already claimed fails the batch and
  // nothing in it is kept
  const insertPetStmt = env.DB.prepare(
    "INSERT INTO user_pets (telegram_id, pet_id, level, current_speed) SELECT ?, 'ambassador', 1, ? WHERE changes() = 1"
  ).bind(telegramId, ambassadorSpeed);
  let userResult;
  try {
    [userResult] = await env.DB.batch([userStmt, insertPetStmt]);
  } catch (e) {
    return jsonResponse({ error: "already_claimed" }, 409);
  }
  const updatedUser = userResult.results && userResult.results[0];
  if (!updatedUser) {
    return jsonResponse({ error: "storage_changed" }, 409);
  }
  return jsonResponse({
    pet_id: "ambassador",
    level: 1,
    speed: ambassadorSpeed,
    value: grantRow.value_usd,
    total_speed: updatedUser.total_speed,
    coins: updatedUser.coins,
    storage_credited: preClaimAccrued
  });
}

// Admin panel auth. The admin's initData is accepted for 24 hours after Telegram made it (each time the app is
// opened it makes a new one), so a copy that leaks is useless after a day; auth_date is signed, so it can't be moved.
// Only the admin's requests are limited: the other users' requests are not touched
const ADMIN_INIT_DATA_MAX_AGE_S = 24 * 60 * 60;
const ADMIN_INIT_DATA_CLOCK_SKEW_S = 5 * 60;
async function authenticateAdmin(request, env, preParsedBody) {
  const auth = await authenticateRequest(request, env, preParsedBody);
  if (!auth.ok) return auth;
  if (auth.telegramId !== ADMIN_TELEGRAM_ID) {
    return { ok: false, response: jsonResponse({ error: "forbidden" }, 403) };
  }
  const ageS = Math.floor(Date.now() / 1000) - auth.authDate;
  if (!auth.authDate || ageS > ADMIN_INIT_DATA_MAX_AGE_S || ageS < -ADMIN_INIT_DATA_CLOCK_SKEW_S) {
    return { ok: false, response: jsonResponse({ error: "init_data_expired" }, 401) };
  }
  return auth;
}

// /api/admin/user/find
async function handleAdminUserFind(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const targetId = parseInt(body.target_id, 10);
  if (!Number.isInteger(targetId)) return jsonResponse({ error: "invalid_target_id" }, 400);
  const [user, depositResult, withdrawResult, referralAds] = await Promise.all([
    env.DB.prepare(
      "SELECT telegram_id, username, coins, gram, total_speed, invites_count, active_referrals_count, referral_deposit_commission_total, lifetime_ads_watched, created_at, device_id, banned_at, locked_coins, referred_by, tracking_code FROM users WHERE telegram_id = ?"
    ).bind(targetId).first(),
    env.DB.prepare(
      "SELECT COALESCE(SUM(amount_gram), 0) AS total FROM deposits WHERE telegram_id = ? AND status = 'confirmed'"
    ).bind(targetId).first(),
    env.DB.prepare(
      "SELECT COALESCE(SUM(net_gram), 0) AS total FROM withdrawals WHERE telegram_id = ? AND status = 'approved'"
    ).bind(targetId).first(),
    // lifetime ads of this user's referrals, split by active (reached the ads threshold) and not yet active
    env.DB.prepare(
      `SELECT COALESCE(SUM(CASE WHEN r.is_active = 1 THEN u.lifetime_ads_watched ELSE 0 END), 0) AS active_ads,
              COALESCE(SUM(CASE WHEN r.is_active = 1 THEN 0 ELSE u.lifetime_ads_watched END), 0) AS inactive_ads
       FROM referrals r JOIN users u ON u.telegram_id = r.referred_id
       WHERE r.referrer_id = ?`
    ).bind(targetId).first()
  ]);
  if (!user) return jsonResponse({ error: "user_not_found" }, 404);
  let linked = [];
  if (user.device_id) {
    const linkedResult = await env.DB.prepare(
      "SELECT telegram_id, username, lifetime_ads_watched FROM users WHERE device_id = ? AND telegram_id <> ? ORDER BY telegram_id LIMIT 50"
    ).bind(user.device_id, targetId).all();
    linked = (linkedResult.results || []).map((r) => ({
      telegram_id: r.telegram_id,
      username: r.username,
      ads_watched: r.lifetime_ads_watched || 0
    }));
  }
  return jsonResponse({
    telegram_id: user.telegram_id,
    username: user.username,
    coins: user.coins,
    gram: user.gram,
    total_speed: user.total_speed,
    invites: user.invites_count || 0,
    active_invites: user.active_referrals_count || 0,
    referral_ads_active: referralAds.active_ads || 0,
    referral_ads_inactive: referralAds.inactive_ads || 0,
    referral_commission_total: user.referral_deposit_commission_total || 0,
    registered_date: user.created_at ? formatDateDDMMYYYY(user.created_at) : "—",
    invited_by: user.referred_by || null,
    tracking_code: user.tracking_code || null,
    ads_watched: user.lifetime_ads_watched || 0,
    total_deposit_gram: depositResult.total || 0,
    total_withdraw_gram: withdrawResult.total || 0,
    banned_date: user.banned_at ? formatDateDDMMYYYY(user.banned_at) : null,
    locked_coins: user.locked_coins || 0,
    linked_accounts: linked
  });
}

// /api/admin/user/ban — body.banned true bans, false unbans
async function handleAdminUserBan(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const targetId = parseInt(body.target_id, 10);
  if (!Number.isInteger(targetId)) return jsonResponse({ error: "invalid_target_id" }, 400);
  const ban = body.banned === true;
  // banning an already banned user keeps the first ban date
  const result = await env.DB.prepare(
    ban
      ? "UPDATE users SET banned_at = COALESCE(banned_at, ?) WHERE telegram_id = ?"
      : "UPDATE users SET banned_at = NULL WHERE telegram_id = ?"
  ).bind(...(ban ? [Date.now(), targetId] : [targetId])).run();
  if (!result.meta || result.meta.changes === 0) return jsonResponse({ error: "user_not_found" }, 404);
  return jsonResponse({ ok: true, banned: ban });
}

// /api/admin/user/ban_linked — the user and every account sharing its device_id
async function handleAdminUserBanLinked(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const targetId = parseInt(body.target_id, 10);
  if (!Number.isInteger(targetId)) return jsonResponse({ error: "invalid_target_id" }, 400);
  const result = await env.DB.prepare(
    `UPDATE users SET banned_at = ?
     WHERE banned_at IS NULL
       AND (telegram_id = ? OR device_id = (SELECT device_id FROM users WHERE telegram_id = ?))`
  ).bind(Date.now(), targetId, targetId).run();
  return jsonResponse({ ok: true, banned_count: (result.meta && result.meta.changes) || 0 });
}

// /api/admin/banned/list
async function handleAdminBannedList(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const result = await env.DB.prepare(
    "SELECT telegram_id, username, banned_at FROM users WHERE banned_at IS NOT NULL ORDER BY banned_at DESC LIMIT 200"
  ).all();
  return jsonResponse({
    banned: (result.results || []).map((r) => ({
      telegram_id: r.telegram_id,
      username: r.username,
      banned_date: formatDateDDMMYYYY(r.banned_at)
    }))
  });
}

// /api/admin/user/edit_balance
async function handleAdminEditBalance(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const targetId = parseInt(body.target_id, 10);
  if (!Number.isInteger(targetId)) return jsonResponse({ error: "invalid_target_id" }, 400);
  // body.coins is the exchangeable part and body.locked_coins the deposited part; users.coins stores their total,
  // so locked coins can never exceed the balance. Without locked_coins the current locked amount is kept.
  const freeCoins = Number(body.coins);
  const newGram = Number(body.gram);
  const lockedGiven = body.locked_coins !== undefined && body.locked_coins !== null && body.locked_coins !== "";
  const newLocked = lockedGiven ? Number(body.locked_coins) : null;
  if (!Number.isFinite(freeCoins) || freeCoins < 0 || !Number.isFinite(newGram) || newGram < 0 ||
      (lockedGiven && (!Number.isFinite(newLocked) || newLocked < 0))) {
    return jsonResponse({ error: "invalid_amount" }, 400);
  }
  const row = await env.DB.prepare("SELECT locked_coins FROM users WHERE telegram_id = ?").bind(targetId).first();
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  const locked = lockedGiven ? newLocked : (row.locked_coins || 0);
  await env.DB.prepare("UPDATE users SET coins = ?, locked_coins = ?, gram = ? WHERE telegram_id = ?")
    .bind(freeCoins + locked, locked, newGram, targetId).run();
  return jsonResponse({ ok: true, coins: freeCoins + locked, locked_coins: locked, gram: newGram });
}

// /api/admin/tasks/list
async function handleAdminTasksList(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const section = body.section === "special" ? "special" : "partner";
  const result = await env.DB.prepare(
    `SELECT id, title, description, icon_url, reward_coins, link, channel_id, max_claims, claims_count, display_order, pinned_at
     FROM admin_tasks WHERE section = ? AND is_active = 1
     ORDER BY (max_claims IS NOT NULL AND claims_count >= max_claims) ASC,
              (pinned_at IS NULL) ASC, pinned_at ASC, display_order ASC, id ${tasksIdOrder(section)}`
  ).bind(section).all();
  return jsonResponse({ tasks: result.results || [] });
}

// Pinned tasks come first (oldest pin on top); the rest of Partner shows the newest task first, Special the oldest.
// The admin's list puts the tasks still open (claims under Max Claims) above the finished ones, each part in that order
function tasksIdOrder(section) {
  return section === "partner" ? "DESC" : "ASC";
}

// /api/admin/tasks/save
async function handleAdminTasksSave(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const section = body.section === "special" ? "special" : "partner";
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description = typeof body.description === "string" ? body.description.trim() : "";
  const link = typeof body.link === "string" ? body.link.trim() : "";
  const channelId = typeof body.channel_id === "string" && body.channel_id.trim() ? body.channel_id.trim() : null;
  const iconUrl = typeof body.icon_url === "string" && body.icon_url.trim() ? body.icon_url.trim() : null;
  const rewardCoins = parseInt(body.reward_coins, 10);
  const maxClaims = (body.max_claims === null || body.max_claims === "" || body.max_claims === undefined)
    ? null : parseInt(body.max_claims, 10);
  const displayOrder = Number.isInteger(parseInt(body.display_order, 10)) ? parseInt(body.display_order, 10) : 0;
  if (!title || !link || !Number.isInteger(rewardCoins) || rewardCoins <= 0) {
    return jsonResponse({ error: "invalid_task_data" }, 400);
  }
  if (maxClaims !== null && (!Number.isInteger(maxClaims) || maxClaims <= 0)) {
    return jsonResponse({ error: "invalid_max_claims" }, 400);
  }
  const id = parseInt(body.id, 10);
  if (Number.isInteger(id)) {
    const result = await env.DB.prepare(
      `UPDATE admin_tasks SET section = ?, title = ?, description = ?, icon_url = ?, reward_coins = ?, link = ?, channel_id = ?, max_claims = ?, display_order = ?
       WHERE id = ?`
    ).bind(section, title, description, iconUrl, rewardCoins, link, channelId, maxClaims, displayOrder, id).run();
    if (!result.meta || result.meta.changes === 0) return jsonResponse({ error: "task_not_found" }, 404);
    return jsonResponse({ ok: true, id });
  }
  const insertResult = await env.DB.prepare(
    `INSERT INTO admin_tasks (section, title, description, icon_url, reward_coins, link, channel_id, max_claims, claims_count, is_active, display_order, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, 1, ?, ?)`
  ).bind(section, title, description, iconUrl, rewardCoins, link, channelId, maxClaims, displayOrder, Date.now()).run();
  return jsonResponse({ ok: true, id: insertResult.meta.last_row_id });
}

// /api/admin/tasks/delete
async function handleAdminTasksDelete(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const id = parseInt(body.id, 10);
  if (!Number.isInteger(id)) return jsonResponse({ error: "invalid_id" }, 400);
  const [deleteResult] = await env.DB.batch([
    env.DB.prepare("DELETE FROM admin_tasks WHERE id = ?").bind(id),
    env.DB.prepare("DELETE FROM admin_task_claims WHERE task_id = ?").bind(id)
  ]);
  if (!deleteResult.meta || deleteResult.meta.changes === 0) return jsonResponse({ error: "task_not_found" }, 404);
  return jsonResponse({ ok: true });
}

// /api/admin/tasks/pin
async function handleAdminTasksPin(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const id = parseInt(body.id, 10);
  if (!Number.isInteger(id)) return jsonResponse({ error: "invalid_id" }, 400);
  const pin = !!body.pin;
  const result = await env.DB.prepare(
    "UPDATE admin_tasks SET pinned_at = ? WHERE id = ?"
  ).bind(pin ? Date.now() : null, id).run();
  if (!result.meta || result.meta.changes === 0) return jsonResponse({ error: "task_not_found" }, 404);
  return jsonResponse({ ok: true, pinned: pin });
}

// /api/admin/withdraw/resend_stuck — pending requests whose admin copy and channel post were never sent (no message
// number saved on either) and are older than WITHDRAW_STUCK_AFTER_MS, so one still being sent is not taken: each
// gets the admin's copy now, with its buttons, as a new request would. At most WITHDRAW_RESEND_LIMIT per press
const WITHDRAW_STUCK_AFTER_MS = 2 * 60 * 1000;
const WITHDRAW_RESEND_LIMIT = 10;
async function handleAdminWithdrawResendStuck(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const rows = (await env.DB.prepare(
    `SELECT id, telegram_id, raw_username, first_name, net_gram, address, channel_message_id, auto_send
     FROM withdrawals
     WHERE status = 'pending' AND admin_message_id IS NULL AND channel_message_id IS NULL AND created_at < ?
     ORDER BY id ASC LIMIT ?`
  ).bind(Date.now() - WITHDRAW_STUCK_AFTER_MS, WITHDRAW_RESEND_LIMIT).all()).results || [];
  let sent = 0;
  for (const row of rows) {
    const result = await withdrawTelegramCall(env, "sendMessage", {
      chat_id: ADMIN_TELEGRAM_ID,
      text: buildAdminWithdrawText("pending", row.id, { ...withdrawRowArgs(row), info: await withdrawAdminInfo(env, row.telegram_id) }),
      parse_mode: "HTML",
      reply_markup: withdrawAdminKeyboard(row)
    });
    if (result.state !== "ok") {
      console.error("stuck withdraw not resent:", row.id, result.state, JSON.stringify(result.data || result.error || null));
      continue;
    }
    sent++;
    // saved only while it has no copy yet, so the same request is never taken by a second press
    await env.DB.prepare("UPDATE withdrawals SET admin_message_id = ? WHERE id = ? AND admin_message_id IS NULL")
      .bind(result.result.message_id, row.id).run()
      .catch((e) => console.error("resent withdraw copy number not saved:", row.id, e?.message || e));
  }
  return jsonResponse({ ok: true, found: rows.length, sent });
}

// Tracking links: t.me/<bot>/app?startapp=trk_<code>. A new account opened from one keeps the code (tracking_code,
// written with the account itself, so no extra write); only codes that exist in tracking_links are kept. The numbers
// are counted only when the admin opens the list, from the accounts of those links (index idx_users_tracking_code).
// Active = at least ACTIVE_FRIEND_ADS_THRESHOLD ads, the same count a friend needs.
const TRACKING_CODE_PATTERN = /^[a-z0-9_]{1,24}$/;
// the code comes from the name (Latin letters and digits); a name without any gets a random code
function trackingCodeFromName(name) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 24).replace(/_+$/, "");
  if (slug) return slug;
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(bytes, (b) => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join("");
}
// /api/admin/tracking/create
async function handleAdminTrackingCreate(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 60) : "";
  if (!name) return jsonResponse({ error: "missing_name" }, 400);
  const code = trackingCodeFromName(name);
  const result = await env.DB.prepare(
    "INSERT OR IGNORE INTO tracking_links (code, name, created_at) VALUES (?, ?, ?)"
  ).bind(code, name, Date.now()).run();
  if (!result.meta || result.meta.changes === 0) return jsonResponse({ error: "code_exists", code }, 409);
  return jsonResponse({ ok: true, code });
}
// /api/admin/tracking/list
async function handleAdminTrackingList(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const result = await env.DB.prepare(
    `SELECT l.code, l.name, l.created_at,
            COUNT(u.telegram_id) AS users,
            COALESCE(SUM(CASE WHEN u.lifetime_ads_watched >= ? THEN 1 ELSE 0 END), 0) AS active,
            COALESCE(SUM(CASE WHEN u.lifetime_ads_watched >= ? THEN u.lifetime_ads_watched ELSE 0 END), 0) AS active_ads,
            COALESCE(SUM(CASE WHEN u.lifetime_ads_watched >= ? THEN 0 ELSE COALESCE(u.lifetime_ads_watched, 0) END), 0) AS inactive_ads
     FROM tracking_links l LEFT JOIN users u ON u.tracking_code = l.code
     GROUP BY l.code ORDER BY l.created_at DESC`
  ).bind(ACTIVE_FRIEND_ADS_THRESHOLD, ACTIVE_FRIEND_ADS_THRESHOLD, ACTIVE_FRIEND_ADS_THRESHOLD).all();
  const links = (result.results || []).map((r) => ({
    code: r.code,
    name: r.name,
    created_at: r.created_at,
    users: r.users || 0,
    active: r.active || 0,
    active_ads: r.active_ads || 0,
    inactive_ads: r.inactive_ads || 0,
    total_ads: (r.active_ads || 0) + (r.inactive_ads || 0)
  }));
  return jsonResponse({ links });
}
// /api/admin/tracking/delete — the link and the code on its accounts (one write per account), so a new link with
// the same name starts from zero
async function handleAdminTrackingDelete(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const code = typeof body.code === "string" ? body.code.trim() : "";
  if (!TRACKING_CODE_PATTERN.test(code)) return jsonResponse({ error: "missing_code" }, 400);
  const [result] = await env.DB.batch([
    env.DB.prepare("DELETE FROM tracking_links WHERE code = ?").bind(code),
    env.DB.prepare("UPDATE users SET tracking_code = NULL WHERE tracking_code = ?").bind(code)
  ]);
  if (!result.meta || result.meta.changes === 0) return jsonResponse({ error: "not_found" }, 404);
  return jsonResponse({ ok: true });
}

// /api/admin/promo/create
async function handleAdminPromoCreate(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
  const reward = Number(body.reward);
  const currency = body.currency === "gram" ? "gram" : "coins";
  const maxUses = (body.max_uses === null || body.max_uses === "" || body.max_uses === undefined)
    ? null : parseInt(body.max_uses, 10);
  const expiresAt = typeof body.expires_at === "string" && body.expires_at.trim() ? body.expires_at.trim() : null;
  if (!code || !Number.isFinite(reward) || reward <= 0) {
    return jsonResponse({ error: "invalid_promo_data" }, 400);
  }
  if (maxUses !== null && (!Number.isInteger(maxUses) || maxUses <= 0)) {
    return jsonResponse({ error: "invalid_max_uses" }, 400);
  }
  try {
    await env.DB.prepare(
      "INSERT INTO promo_codes (code, reward, currency, max_uses, uses_count, expires_at) VALUES (?, ?, ?, ?, 0, ?)"
    ).bind(code, reward, currency, maxUses, expiresAt).run();
  } catch (e) {
    return jsonResponse({ error: "code_exists" }, 409);
  }
  return jsonResponse({ ok: true, code });
}

// /api/admin/promo/list
async function handleAdminPromoList(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const result = await env.DB.prepare(
    "SELECT code, reward, currency, max_uses, uses_count, expires_at FROM promo_codes ORDER BY code ASC"
  ).all();
  // codes that can still be redeemed come first, then the ones used up (at their limit) or past their end date, each
  // group by name (the same tests as a redeem)
  const now = Date.now();
  const isOver = (c) => (c.max_uses != null && (c.uses_count || 0) >= c.max_uses) || (!!c.expires_at && now > Date.parse(c.expires_at));
  const codes = (result.results || []).sort((a, b) => Number(isOver(a)) - Number(isOver(b)));
  return jsonResponse({ codes });
}

// /api/admin/promo/delete — removes the code and its redemption records in one batch (redemptions point to the code,
// so D1 refuses to delete a used code on its own). Rewards already given stay with the users. If a code with the
// same name is created again later, users who used the old one can use the new one too
async function handleAdminPromoDelete(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
  if (!code) return jsonResponse({ error: "missing_code" }, 400);
  const [, result] = await env.DB.batch([
    env.DB.prepare("DELETE FROM promo_redemptions WHERE code = ?").bind(code),
    env.DB.prepare("DELETE FROM promo_codes WHERE code = ?").bind(code)
  ]);
  if (!result.meta || result.meta.changes === 0) return jsonResponse({ error: "not_found" }, 404);
  return jsonResponse({ ok: true });
}

// /api/admin/ambassador/grant
async function handleAdminAmbassadorGrant(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const targetId = parseInt(body.target_id, 10);
  const speed = parseInt(body.speed, 10);
  const valueGiven = body.value !== undefined && body.value !== null && String(body.value).trim() !== "";
  const value = valueGiven ? Number(body.value) : null;
  if (!Number.isInteger(targetId)) return jsonResponse({ error: "invalid_target_id" }, 400);
  if (!Number.isInteger(speed) || speed <= 0) return jsonResponse({ error: "invalid_speed" }, 400);
  if (valueGiven && (!Number.isFinite(value) || value < 0)) return jsonResponse({ error: "invalid_value" }, 400);
  const upsertGrantStmt = env.DB.prepare(
    `INSERT INTO ambassador_grants (telegram_id, speed, granted_at, value_usd) VALUES (?, ?, ?, ?)
     ON CONFLICT(telegram_id) DO UPDATE SET speed = excluded.speed, value_usd = COALESCE(excluded.value_usd, ambassador_grants.value_usd)`
  ).bind(targetId, speed, Date.now(), value);
  const petRow = await env.DB.prepare(
    `SELECT p.current_speed, u.total_speed, u.capacity_hours, u.last_claim_at
     FROM user_pets p
     JOIN users u ON u.telegram_id = p.telegram_id
     WHERE p.telegram_id = ? AND p.pet_id = 'ambassador'`
  ).bind(targetId).first();
  if (!petRow) {
    const userExists = await env.DB.prepare("SELECT 1 FROM users WHERE telegram_id = ?").bind(targetId).first();
    if (!userExists) return jsonResponse({ error: "user_not_found" }, 404);
    await upsertGrantStmt.run();
    return jsonResponse({ ok: true, mode: "pending", speed });
  }
  if (speed === petRow.current_speed) {
    await upsertGrantStmt.run();
    return jsonResponse({ ok: true, mode: "updated", speed });
  }
  const speedDelta = speed - petRow.current_speed;
  const capacitySeconds = (petRow.capacity_hours || STORAGE_DEFAULT_CAPACITY_HOURS) * 3600;
  let preChangeAccrued = 0;
  if (petRow.last_claim_at) {
    const elapsedSeconds = Math.max(0, (Date.now() - Date.parse(petRow.last_claim_at)) / 1000);
    preChangeAccrued = Math.min(elapsedSeconds, capacitySeconds) * ((petRow.total_speed || 0) / 3600);
  }
  const nowIso = new Date().toISOString();
  // the new speed, the credit of the storage and its reset are one write, guarded on the values the credit was worked
  // out from; the pet and the grant change only when it went through (changes() chains each to the write before it)
  const [userResult] = await env.DB.batch([
    env.DB.prepare(
      `UPDATE users SET total_speed = total_speed + ?, coins = coins + ?, last_claim_at = CASE WHEN last_claim_at IS NULL THEN NULL ELSE ? END
       WHERE telegram_id = ? AND last_claim_at IS ? AND total_speed IS ? AND capacity_hours IS ?`
    ).bind(speedDelta, preChangeAccrued, nowIso, targetId, petRow.last_claim_at, petRow.total_speed, petRow.capacity_hours),
    env.DB.prepare("UPDATE user_pets SET current_speed = ? WHERE telegram_id = ? AND pet_id = 'ambassador' AND changes() = 1").bind(speed, targetId),
    env.DB.prepare(
      `INSERT INTO ambassador_grants (telegram_id, speed, granted_at, value_usd) SELECT ?, ?, ?, ? WHERE changes() = 1
       ON CONFLICT(telegram_id) DO UPDATE SET speed = excluded.speed, value_usd = COALESCE(excluded.value_usd, ambassador_grants.value_usd)`
    ).bind(targetId, speed, Date.now(), value)
  ]);
  if (!userResult.meta || userResult.meta.changes === 0) {
    return jsonResponse({ error: "storage_changed" }, 409);
  }
  return jsonResponse({ ok: true, mode: "updated", speed });
}

// /api/admin/ambassador/revoke
async function handleAdminAmbassadorRevoke(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const targetId = parseInt(body.target_id, 10);
  if (!Number.isInteger(targetId)) return jsonResponse({ error: "invalid_target_id" }, 400);
  const grantRow = await env.DB.prepare("SELECT 1 FROM ambassador_grants WHERE telegram_id = ?").bind(targetId).first();
  const petRow = await env.DB.prepare(
    `SELECT p.current_speed, u.total_speed, u.capacity_hours, u.last_claim_at
     FROM user_pets p
     JOIN users u ON u.telegram_id = p.telegram_id
     WHERE p.telegram_id = ? AND p.pet_id = 'ambassador'`
  ).bind(targetId).first();
  if (!grantRow && !petRow) return jsonResponse({ error: "not_found" }, 404);
  if (!petRow) {
    await env.DB.prepare("DELETE FROM ambassador_grants WHERE telegram_id = ?").bind(targetId).run();
    return jsonResponse({ ok: true, mode: "pending_removed" });
  }
  const capacitySeconds = (petRow.capacity_hours || STORAGE_DEFAULT_CAPACITY_HOURS) * 3600;
  let preRevokeAccrued = 0;
  if (petRow.last_claim_at) {
    const elapsedSeconds = Math.max(0, (Date.now() - Date.parse(petRow.last_claim_at)) / 1000);
    preRevokeAccrued = Math.min(elapsedSeconds, capacitySeconds) * ((petRow.total_speed || 0) / 3600);
  }
  const nowIso = new Date().toISOString();
  // the speed removal, the credit of the storage and its reset are one write, guarded on the values the credit was
  // worked out from; the pet and the grant are removed only when it went through (changes() chains each to the write
  // before it)
  const stmts = [
    env.DB.prepare(
      `UPDATE users SET total_speed = total_speed - ?, coins = coins + ?, last_claim_at = CASE WHEN last_claim_at IS NULL THEN NULL ELSE ? END
       WHERE telegram_id = ? AND last_claim_at IS ? AND total_speed IS ? AND capacity_hours IS ?`
    ).bind(petRow.current_speed, preRevokeAccrued, nowIso, targetId, petRow.last_claim_at, petRow.total_speed, petRow.capacity_hours),
    env.DB.prepare("DELETE FROM user_pets WHERE telegram_id = ? AND pet_id = 'ambassador' AND changes() = 1").bind(targetId)
  ];
  if (grantRow) {
    stmts.push(env.DB.prepare("DELETE FROM ambassador_grants WHERE telegram_id = ? AND changes() = 1").bind(targetId));
  }
  const [userResult] = await env.DB.batch(stmts);
  if (!userResult.meta || userResult.meta.changes === 0) {
    return jsonResponse({ error: "storage_changed" }, 409);
  }
  return jsonResponse({ ok: true, mode: "removed" });
}

// /api/admin/ambassador/list
async function handleAdminAmbassadorList(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const result = await env.DB.prepare(
    `SELECT u.telegram_id AS telegram_id, u.username AS username, COALESCE(p.current_speed, g.speed) AS speed, g.value_usd AS value,
            CASE WHEN p.telegram_id IS NULL THEN 'pending' ELSE 'claimed' END AS status
     FROM ambassador_grants g
     JOIN users u ON u.telegram_id = g.telegram_id
     LEFT JOIN user_pets p ON p.telegram_id = g.telegram_id AND p.pet_id = 'ambassador'
     UNION ALL
     SELECT u.telegram_id AS telegram_id, u.username AS username, p.current_speed AS speed, NULL AS value, 'claimed' AS status
     FROM user_pets p JOIN users u ON u.telegram_id = p.telegram_id
     WHERE p.pet_id = 'ambassador' AND NOT EXISTS (SELECT 1 FROM ambassador_grants g WHERE g.telegram_id = p.telegram_id)
     ORDER BY status ASC, telegram_id ASC`
  ).all();
  return jsonResponse({ ambassadors: result.results || [] });
}

// /api/leaderboard
// Ties keep a fixed order (telegram_id) in the board and in the payout alike. The admin account is left out of both
// boards, so it never shows there nor takes a prize (the next player moves up). The referrals board reads only the
// top rows through its index; the ads board has no index on purpose: every ad would write a second row to it, and
// the board is read only when its cache runs out, so a scan of the users there costs far less than those writes.
const LEADERBOARD_ADS_SQL =
  `SELECT telegram_id, username, photo_url, weekly_ads_watched AS val
   FROM users WHERE weekly_ads_watched > 0 AND telegram_id <> ${ADMIN_TELEGRAM_ID}
   ORDER BY weekly_ads_watched DESC, telegram_id ASC LIMIT ?`;
const LEADERBOARD_REFS_SQL =
  `SELECT telegram_id, username, photo_url, weekly_active_referrals AS val
   FROM users WHERE weekly_active_referrals > 0 AND telegram_id <> ${ADMIN_TELEGRAM_ID}
   ORDER BY weekly_active_referrals DESC, telegram_id ASC LIMIT ?`;
function shapeLeaderboardRows(rows) {
  return (rows.results || []).map((r, i) => ({
    rank: i + 1,
    name: r.username || ("Player " + r.telegram_id),
    photo_url: r.photo_url || null,
    value: r.val,
    prize: LEADERBOARD_PRIZES[i] || 0
  }));
}
// When the board and the previous winners stop being current: at the next payout (or midnight for the
// daily board). Until this week's payout has actually run, both stay short-lived so nobody keeps old data.
// A week counts as paid by its week_key, so a payout that ran earlier in the same ISO week also counts.
async function leaderboardTiming(env) {
  const last = await env.DB.prepare(
    "SELECT week_key, paid_at, winners FROM leaderboard_payouts ORDER BY paid_at DESC LIMIT 1"
  ).first();
  const now = Date.now();
  const scheduled = lastScheduledLeaderboardPayoutAt(now);
  const pending = (!last || last.week_key !== isoWeekKeyUTC(scheduled)) && now - scheduled < 24 * 3600 * 1000;
  return { last, pending, nextPayoutAt: pending ? scheduled : scheduled + 7 * 24 * 3600 * 1000 };
}
async function handleLeaderboard(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const cache = caches.default;
  const cacheKey = new Request("https://internal.minerxrealm/leaderboard-cache");
  const cached = await cache.match(cacheKey);
  if (cached) return cached;
  const [adsResult, refsResult, timing] = await Promise.all([
    env.DB.prepare(LEADERBOARD_ADS_SQL).bind(LEADERBOARD_RANK_LIMIT).all(),
    env.DB.prepare(LEADERBOARD_REFS_SQL).bind(LEADERBOARD_RANK_LIMIT).all(),
    leaderboardTiming(env)
  ]);
  const payload = {
    ads: shapeLeaderboardRows(adsResult),
    referrals: shapeLeaderboardRows(refsResult),
    next_payout_at: timing.nextPayoutAt
  };
  const response = jsonResponse(payload);
  // daily refresh at 00:00 UTC, and never kept past the payout
  const untilPayout = Math.floor((timing.nextPayoutAt - Date.now()) / 1000);
  const maxAge = timing.pending ? 60 : Math.max(60, Math.min(secondsUntilNextMidnightUTC(), untilPayout));
  response.headers.set("Cache-Control", "public, max-age=" + maxAge);
  await cache.put(cacheKey, response.clone());
  return response;
}

// /api/leaderboard/previous — last week's winners as saved by the payout; they change once a week
async function handleLeaderboardPrevious(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const cache = caches.default;
  const cacheKey = new Request("https://internal.minerxrealm/leaderboard-previous-cache");
  const cached = await cache.match(cacheKey);
  if (cached) return cached;
  const timing = await leaderboardTiming(env);
  let winners = null;
  try {
    winners = timing.last && timing.last.winners ? JSON.parse(timing.last.winners) : null;
  } catch (e) {   }
  const response = jsonResponse({
    paid_at: winners && timing.last ? timing.last.paid_at : null,
    ads: (winners && winners.ads) || [],
    referrals: (winners && winners.referrals) || [],
    next_payout_at: timing.nextPayoutAt
  });
  const untilPayout = Math.floor((timing.nextPayoutAt - Date.now()) / 1000);
  response.headers.set("Cache-Control", "public, max-age=" + (timing.pending ? 60 : Math.max(60, untilPayout)));
  await cache.put(cacheKey, response.clone());
  return response;
}

// Weekly Leaderboard payout (cron)
async function handleLeaderboardPayout(env) {
  const weekKey = isoWeekKeyUTC();
  const [adsResult, refsResult] = await Promise.all([
    env.DB.prepare(LEADERBOARD_ADS_SQL).bind(LEADERBOARD_RANK_LIMIT).all(),
    env.DB.prepare(LEADERBOARD_REFS_SQL).bind(LEADERBOARD_RANK_LIMIT).all()
  ]);
  // the paid ranks are kept with the payout and shown as Previous Winners until the next one
  const prizeWinners = (rows) => shapeLeaderboardRows(rows).filter((w) => w.prize > 0);
  const winners = JSON.stringify({ ads: prizeWinners(adsResult), referrals: prizeWinners(refsResult) });
  const stmts = [
    env.DB.prepare("INSERT INTO leaderboard_payouts (week_key, paid_at, winners) VALUES (?, ?, ?)")
      .bind(weekKey, Date.now(), winners)
  ];
  const creditWinners = (rows) => {
    (rows.results || []).forEach((r, i) => {
      const prize = LEADERBOARD_PRIZES[i] || 0;
      if (prize <= 0) return;
      stmts.push(env.DB.prepare("UPDATE users SET coins = coins + ? WHERE telegram_id = ?").bind(prize, r.telegram_id));
    });
  };
  creditWinners(adsResult);
  creditWinners(refsResult);
  stmts.push(env.DB.prepare(
    "UPDATE users SET weekly_ads_watched = 0, weekly_active_referrals = 0 WHERE weekly_ads_watched != 0 OR weekly_active_referrals != 0"
  ));
  try {
    await env.DB.batch(stmts);
  } catch (e) {
    console.error("leaderboard payout skipped/failed:", e?.message || e);
    return;
  }
  await caches.default.delete(new Request("https://internal.minerxrealm/leaderboard-cache"));
  await caches.default.delete(new Request("https://internal.minerxrealm/leaderboard-previous-cache"));
}

// Bonus AD Every 10 Min
async function handleBonusAdReward(telegramId, env) {
  const row = await env.DB.prepare(
    "SELECT bonus_ad_count_today, bonus_ad_date, bonus_ad_last_watched_at FROM users WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!row) {
    return new Response("user not found", { status: 404 });
  }
  const today = todayUTC();
  const countToday = row.bonus_ad_date === today ? (row.bonus_ad_count_today || 0) : 0;
  if (countToday >= BONUS_AD_DAILY_LIMIT) {
    return new Response("limit reached", { status: 200 });
  }
  const now = Date.now();
  const oldLastWatchedAt = row.bonus_ad_last_watched_at || null;
  if (oldLastWatchedAt && (now - oldLastWatchedAt) < BONUS_AD_COOLDOWN_MS) {
    return new Response("cooldown active", { status: 200 });
  }
  const newCount = countToday + 1;
  // reward and ad counters in one write; RETURNING gives the new lifetime count without a second read
  const updated = await env.DB.prepare(
    `UPDATE users SET coins = coins + ?, bonus_ad_count_today = ?, bonus_ad_date = ?, bonus_ad_last_watched_at = ?, lifetime_ads_watched = COALESCE(lifetime_ads_watched, 0) + 1, weekly_ads_watched = weekly_ads_watched + 1, ${ADS_TODAY_PLUS_ONE}
     WHERE telegram_id = ?
       AND (bonus_ad_last_watched_at IS NULL OR bonus_ad_last_watched_at = ?)
       AND (bonus_ad_date IS NULL OR bonus_ad_date <> ? OR bonus_ad_count_today = ?)
     RETURNING lifetime_ads_watched, referred_by`
  ).bind(BONUS_AD_REWARD_COINS, newCount, today, now, telegramId, oldLastWatchedAt, today, countToday).first();
  if (updated) {
    await activateReferralOnLifetimeAds(env, telegramId, updated.referred_by, updated.lifetime_ads_watched);
  }
  return new Response("OK", { status: 200 });
}

// /api/gigapub/postback
async function handleGigapubPostback(url, env) {
  const secret = url.searchParams.get("secret");
  if (!env.GIGAPUB_POSTBACK_SECRET || secret !== env.GIGAPUB_POSTBACK_SECRET) {
    return new Response("forbidden", { status: 403 });
  }
  const telegramId = parseInt(url.searchParams.get("uid"), 10);
  if (!Number.isFinite(telegramId)) {
    return new Response("bad request", { status: 200 });
  }
  if (url.searchParams.get("tag") === "gate") {
    await bumpLifetimeAdsWatched(env, telegramId);
    return new Response("OK", { status: 200 });
  }
  const row = await env.DB.prepare(
    "SELECT gigapub_task_count, gigapub_task_date FROM users WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!row) {
    return new Response("user not found", { status: 200 });
  }
  const today = todayUTC();
  const countToday = row.gigapub_task_date === today ? (row.gigapub_task_count || 0) : 0;
  if (countToday >= GIGAPUB_DAILY_LIMIT) {
    return new Response("limit reached", { status: 200 });
  }
  const newCount = countToday + 1;
  // reward and ad counters in one write; RETURNING gives the new lifetime count without a second read
  const updated = await env.DB.prepare(
    `UPDATE users SET coins = coins + ?, gigapub_task_count = ?, gigapub_task_date = ?, lifetime_ads_watched = COALESCE(lifetime_ads_watched, 0) + 1, weekly_ads_watched = weekly_ads_watched + 1, ${ADS_TODAY_PLUS_ONE}
     WHERE telegram_id = ? AND (gigapub_task_date IS NULL OR gigapub_task_date <> ? OR gigapub_task_count = ?)
     RETURNING lifetime_ads_watched, referred_by`
  ).bind(GIGAPUB_REWARD_COINS, newCount, today, telegramId, today, countToday).first();
  if (updated) {
    await activateReferralOnLifetimeAds(env, telegramId, updated.referred_by, updated.lifetime_ads_watched);
  }
  return new Response("OK", { status: 200 });
}

// /api/profile
async function handleProfile(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId, rawUsername, firstName, lastName } = auth;
  const [user, depositResult, withdrawResult] = await Promise.all([
    env.DB.prepare(
      "SELECT coins, gram, total_speed, invites_count, active_referrals_count, referral_deposit_commission_total, lifetime_ads_watched, created_at FROM users WHERE telegram_id = ?"
    ).bind(telegramId).first(),
    env.DB.prepare(
      "SELECT COALESCE(SUM(amount_gram), 0) AS total FROM deposits WHERE telegram_id = ? AND status = 'confirmed'"
    ).bind(telegramId).first(),
    env.DB.prepare(
      "SELECT COALESCE(SUM(net_gram), 0) AS total FROM withdrawals WHERE telegram_id = ? AND status = 'approved'"
    ).bind(telegramId).first()
  ]);
  if (!user) {
    return jsonResponse({ error: "user_not_found" }, 404);
  }
  return jsonResponse({
    telegram_id: telegramId,
    display_name: [firstName, lastName].filter(Boolean).join(" ") || "Player",
    username: rawUsername,
    registered_date: user.created_at ? formatDateDDMMYYYY(user.created_at) : "—",
    ads_watched: user.lifetime_ads_watched || 0,
    invites: user.invites_count || 0,
    active_invites: user.active_referrals_count || 0,
    referral_commission_total: user.referral_deposit_commission_total || 0,
    coins: user.coins,
    gram: user.gram,
    total_speed: user.total_speed,
    total_deposit_gram: depositResult.total || 0,
    total_withdraw_gram: withdrawResult.total || 0
  });
}

// /api/friends/claim_earnings
async function handleFriendsClaimEarnings(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const row = await env.DB.prepare(
    "SELECT referral_pending_earnings FROM users WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  const pending = row.referral_pending_earnings || 0;
  if (pending < REFERRAL_MIN_CLAIM_COINS) {
    return jsonResponse({ error: "below_minimum", minimum: REFERRAL_MIN_CLAIM_COINS, pending }, 400);
  }
  const updated = await env.DB.prepare(
    `UPDATE users SET coins = coins + ?, referral_pending_earnings = referral_pending_earnings - ?
     WHERE telegram_id = ? AND referral_pending_earnings = ?
     RETURNING coins`
  ).bind(pending, pending, telegramId, pending).first();
  if (!updated) {
    return jsonResponse({ error: "try_again" }, 409);
  }
  return jsonResponse({ claimed: pending, coins: updated.coins });
}

// /api/friends/claim_milestone
async function handleFriendsClaimMilestone(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const tier = Number(body.tier);
  const milestone = FRIEND_MILESTONES.find((m) => m.friends === tier);
  if (!milestone) {
    return jsonResponse({ error: "invalid_tier" }, 400);
  }
  // the column name comes from the fixed list above, never from the request
  const column = `milestone_${milestone.friends}_claimed`;
  const user = await env.DB.prepare(
    `UPDATE users SET coins = coins + ?, ${column} = 1
     WHERE telegram_id = ? AND active_referrals_count >= ? AND ${column} = 0
     RETURNING coins`
  ).bind(milestone.reward, telegramId, milestone.friends).first();
  if (!user) {
    return jsonResponse({ error: "not_eligible" }, 400);
  }
  return jsonResponse({ reward: milestone.reward, coins: user.coins });
}

// /api/friends/milestones
async function handleFriendsMilestones(request, env) {
  const auth = await authenticateRequest(request, env);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  // one row read: the user's claimed flags; the missions themselves are the fixed list above
  const user = await env.DB.prepare(
    "SELECT milestone_10_claimed, milestone_25_claimed, milestone_50_claimed, milestone_100_claimed FROM users WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!user) return jsonResponse({ error: "user_not_found" }, 404);
  const milestones = FRIEND_MILESTONES.map((m) => ({
    count: m.friends,
    reward: m.reward,
    claimed: !!user[`milestone_${m.friends}_claimed`]
  }));
  return jsonResponse({ milestones });
}

// /api/friends/list
async function handleFriendsList(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const page = Math.max(0, parseInt(body.page, 10) || 0);
  const offset = page * 10;
  const result = await env.DB.prepare(
    `SELECT u.telegram_id, u.username, u.lifetime_ads_watched, u.checkin1_claimed_date, r.earned_coins, r.is_active
     FROM referrals r
     JOIN users u ON u.telegram_id = r.referred_id
     WHERE r.referrer_id = ?
     ORDER BY r.is_active DESC, r.invited_at DESC
     LIMIT 11 OFFSET ?`
  ).bind(telegramId, offset).all();
  const rows = result.results || [];
  const hasMore = rows.length > 10;
  const friends = rows.slice(0, 10).map((r) => ({
    name: r.username || ("User " + r.telegram_id),
    // lifetime_ads_watched counts every ad network, the Bonus Ad and the ad gates
    ads_watched: r.lifetime_ads_watched || 0,
    earned_coins: r.earned_coins || 0,
    active: !!r.is_active,
    // the Check in channel task was claimed at least once (the channel condition for becoming active)
    channel_joined: !!r.checkin1_claimed_date
  }));
  return jsonResponse({ friends, has_more: hasMore });
}

// Check-in verification helpers
function telegramApiUrl(env, method, params) {
  const url = new URL(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value));
  }
  return url.toString();
}
function verifyNameContainsBotMention(auth) {
  const fullName = `${auth.firstName || ""} ${auth.lastName || ""}`.toLowerCase();
  return fullName.includes("@minerxrealmbot") || fullName.includes("minerxrealmbot");
}
async function verifyBioContainsReferralLink(env, telegramId) {
  try {
    const res = await fetch(telegramApiUrl(env, "getChat", { chat_id: telegramId }));
    const data = await res.json();
    const bio = data?.result?.bio || "";
    return bio.includes(`ref_${telegramId}`);
  } catch (e) {
    console.error("getChat bio check failed:", e?.message || e);
    return false;
  }
}

// /api/checkin/claim
async function handleCheckinClaim(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const task = Number(body.task);
  const reward = CHECKIN_TASK_REWARDS[task];
  if (!reward) {
    return jsonResponse({ error: "invalid_task" }, 400);
  }
  const column = `checkin${task}_claimed_date`;
  if (task === 1 && !(await checkChannelMembership(env, CHECKIN_NEWS_CHANNEL, telegramId))) {
    return jsonResponse({ error: "not_verified" }, 400);
  }
  if (task === 3 && !verifyNameContainsBotMention(auth)) {
    return jsonResponse({ error: "not_verified" }, 400);
  }
  if (task === 4 && !(await verifyBioContainsReferralLink(env, telegramId))) {
    return jsonResponse({ error: "not_verified" }, 400);
  }
  if (task === 5 && !(await checkChannelMembership(env, CHECKIN_PARTNER_CHANNEL, telegramId))) {
    return jsonResponse({ error: "not_verified" }, 400);
  }
  if (task === 6 && !(await checkChannelMembership(env, CHECKIN_NEXTCRYPTO_CHANNEL, telegramId))) {
    return jsonResponse({ error: "not_verified" }, 400);
  }
  const today = todayUTC();
  const user = await env.DB.prepare(
    `UPDATE users SET coins = coins + ?, ${column} = ?
     WHERE telegram_id = ? AND (${column} IS NULL OR ${column} <> ?)
     RETURNING coins, referred_by, lifetime_ads_watched`
  ).bind(reward, today, telegramId, today).first();
  if (!user) {
    return jsonResponse({ error: "already_claimed_today" }, 409);
  }
  // the news channel task has just confirmed the channel: an invited friend who already has the ads becomes active
  if (task === 1 && user.referred_by && (user.lifetime_ads_watched || 0) >= ACTIVE_FRIEND_ADS_THRESHOLD) {
    await activateReferral(env, telegramId, user.referred_by, true);
  }
  return jsonResponse({ reward, coins: user.coins });
}

// /api/click_earn/check: { reward, coins, done_today } once a new subscription is paid, or { error }: limit_reached,
// not_subscribed (none newer than the last one paid), no_sponsors (linknibot had none to show), verify_failed (no
// answer from linknibot)
async function handleClickEarnCheck(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const row = await env.DB.prepare(
    "SELECT click_earn_count_today, click_earn_date, click_earn_last_sub_at, banned_at FROM users WHERE telegram_id = ?"
  ).bind(telegramId).first();
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  if (row.banned_at) return jsonResponse({ error: "banned" }, 403);
  const today = todayUTC();
  const countToday = row.click_earn_date === today ? (row.click_earn_count_today || 0) : 0;
  if (countToday >= CLICK_EARN_DAILY_LIMIT) {
    return jsonResponse({ error: "limit_reached", done_today: countToday }, 409);
  }
  let list = null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CLICK_EARN_TIMEOUT_MS);
  try {
    const res = await fetch(`${CLICK_EARN_API_URL}?code=${CLICK_EARN_CODE}&user_id=${telegramId}`, { signal: controller.signal });
    if (res.ok) list = await res.json();
  } catch (e) {
    console.error("click earn api failed:", e?.message || e);
  } finally {
    clearTimeout(timer);
  }
  if (!Array.isArray(list)) return jsonResponse({ error: "verify_failed" }, 503);
  const lastPaid = row.click_earn_last_sub_at || 0;
  // this player's visits newer than the last subscription paid, oldest first; the oldest new subscription is paid, so
  // several made before one Check are paid one Check each
  const fresh = list
    .filter((v) => v && String(v.user_id) === String(telegramId))
    .map((v) => ({ status: v.status, at: Date.parse(v.timestamp) }))
    .filter((v) => Number.isFinite(v.at) && v.at > lastPaid)
    .sort((a, b) => a.at - b.at);
  const sub = fresh.find((v) => v.status === "subscribed");
  if (!sub) {
    const latest = fresh[fresh.length - 1];
    return jsonResponse({ error: latest && latest.status === "no_sponsors" ? "no_sponsors" : "not_subscribed" }, 400);
  }
  // one guarded write: paid only while this subscription is newer than the last one paid and today's count is the one
  // read, so two Checks at once pay it once
  const user = await env.DB.prepare(
    `UPDATE users SET coins = coins + ?, click_earn_count_today = ?, click_earn_date = ?, click_earn_last_sub_at = ?
     WHERE telegram_id = ? AND banned_at IS NULL
       AND (click_earn_last_sub_at IS NULL OR click_earn_last_sub_at < ?)
       AND (click_earn_date IS NULL OR click_earn_date <> ? OR click_earn_count_today = ?)
     RETURNING coins, click_earn_count_today`
  ).bind(CLICK_EARN_REWARD_COINS, countToday + 1, today, sub.at, telegramId, sub.at, today, countToday).first();
  if (!user) return jsonResponse({ error: "not_subscribed" }, 409);
  return jsonResponse({ reward: CLICK_EARN_REWARD_COINS, coins: user.coins, done_today: user.click_earn_count_today });
}

// /api/tasks/list
async function handleTasksList(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const section = body.section === "special" ? "special" : "partner";
  const result = await env.DB.prepare(
    `SELECT t.id, t.title, t.description, t.icon_url, t.reward_coins, t.link, t.channel_id
     FROM admin_tasks t
     LEFT JOIN admin_task_claims c ON c.task_id = t.id AND c.telegram_id = ?
     WHERE t.section = ? AND t.is_active = 1 AND (t.max_claims IS NULL OR t.claims_count < t.max_claims)
       AND c.telegram_id IS NULL
     ORDER BY (t.pinned_at IS NULL) ASC, t.pinned_at ASC, t.display_order ASC, t.id ${tasksIdOrder(section)}`
  ).bind(telegramId, section).all();
  const tasks = (result.results || []).map((t) => ({
    id: t.id,
    title: t.title,
    description: t.description || "",
    icon_url: t.icon_url,
    reward: t.reward_coins,
    link: t.link,
    requires_membership: !!t.channel_id
  }));
  return jsonResponse({ tasks });
}

// /api/tasks/claim
async function handleTasksClaim(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const taskId = Number(body.task_id);
  const task = await env.DB.prepare(
    "SELECT id, reward_coins, link, channel_id, max_claims, claims_count FROM admin_tasks WHERE id = ? AND is_active = 1"
  ).bind(taskId).first();
  if (!task) {
    return jsonResponse({ error: "invalid_task" }, 400);
  }
  const channel = task.channel_id || taskChannelFromLink(task.link);
  if (channel) {
    // a channel where the bot is not an admin can't be checked, so the task is accepted as before
    const membership = await getTaskChannelMembership(env, channel, telegramId);
    if (membership.state === "not_member") {
      return jsonResponse({ error: "not_member" }, 400);
    }
    if (membership.state === "retry") {
      return jsonResponse({ error: "verify_failed", retry_after: membership.retryAfter || null }, 503);
    }
  }
  // one batch: the claim row only while the task has room, then the counter and the reward, each only when the
  // write before it went through (changes() is the row count of the statement just before it)
  const [, countResult, rewardResult] = await env.DB.batch([
    env.DB.prepare(
      `INSERT OR IGNORE INTO admin_task_claims (telegram_id, task_id, claimed_at)
       SELECT ?, ?, ? WHERE EXISTS (SELECT 1 FROM admin_tasks WHERE id = ? AND (max_claims IS NULL OR claims_count < max_claims))`
    ).bind(telegramId, taskId, Date.now(), taskId),
    env.DB.prepare(
      "UPDATE admin_tasks SET claims_count = claims_count + 1 WHERE id = ? AND changes() = 1 RETURNING claims_count, max_claims"
    ).bind(taskId),
    env.DB.prepare("UPDATE users SET coins = coins + ? WHERE telegram_id = ? AND changes() = 1 RETURNING coins").bind(task.reward_coins, telegramId)
  ]);
  const user = rewardResult.results && rewardResult.results[0];
  if (!user) {
    const claimed = await env.DB.prepare(
      "SELECT 1 FROM admin_task_claims WHERE telegram_id = ? AND task_id = ?"
    ).bind(telegramId, taskId).first();
    return claimed ? jsonResponse({ error: "already_claimed" }, 409) : jsonResponse({ error: "task_full" }, 400);
  }
  // this claim was the task's last one: a promo task's order is completed and its owner told
  const counted = countResult.results && countResult.results[0];
  if (counted && counted.max_claims != null && counted.claims_count === counted.max_claims) {
    await completePromoTask(env, taskId);
  }
  return jsonResponse({ reward: task.reward_coins, coins: user.coins });
}
// --- Promotion: users pay coins to put their own task in Tasks → Special. An order is paid when it is made (locked
// coins first, like pets), waits for the admin (a bot message with Approve / Reject, and the Users Promo Orders card
// in the admin panel), becomes a Special task when approved and is refunded in full when rejected. Every text is
// plain: the bot messages escape it and the app shows it as text ---
const PROMO_TASK_PRICE_PER_100 = 50000;
const PROMO_TASK_REWARD = 10;
const PROMO_TASK_MIN_EXECUTIONS = 100;
const PROMO_TASK_MAX_EXECUTIONS = 100000;
const PROMO_MAX_PENDING = 3;
const PROMO_TASK_TITLE_MAX = 20;
const PROMO_TASK_DESCRIPTION_MAX = 30;
const PROMO_LINK_MAX = 256;
const PROMO_REASON_MAX = 200;
const PROMO_REASON_PROMPT_PATTERN = /^✍️ Reply with the reason to reject Promo Order #(\d+)/;
// Channel post: a post in the news channel (an optional image, a title, the text, an optional link button). The
// caption is the title, the text and "#ad" (100 + 800 + 7 characters, under Telegram's 1024 for a photo caption);
// the lengths are counted like Telegram and the form's maxlength count them (UTF-16 units)
const PROMO_POST_PRICE = 500000;
const PROMO_POST_TITLE_MAX = 100;
const PROMO_POST_TEXT_MAX = 800;
const PROMO_BUTTON_TEXT_MAX = 20;
const PROMO_IMAGE_MAX_BYTES = 1024 * 1024;
// Bot broadcast: a message (a title, the text, "#ad" and an optional link button, no image) the bot sends to every
// player. Approved, it waits in the admin's Broadcast screen (Paid ads) and is sent from there by BroadcastSender;
// stopped with Cancel it goes back to approved, and a later send reaches only the players it has not reached yet.
// 100 + 3500 + 7 characters, under Telegram's 4096 for a message
const PROMO_BROADCAST_PRICE = 500000;
const PROMO_BROADCAST_TEXT_MAX = 3500;
// a post Telegram did not answer for (it may or may not be in the channel) can be approved again after this long
const PROMO_PUBLISH_RETRY_MS = 2 * 60 * 1000;
const PROMO_TELEGRAM_TIMEOUT_MS = 15000;

function promoTaskPrice(executions) {
  return Math.round(executions * PROMO_TASK_PRICE_PER_100 / 100);
}
// one line of plain text: control and direction characters become spaces, runs of spaces one space (the joiners that
// emoji and Persian words need are kept). null when it is longer than max
function promoCleanLine(value, max) {
  if (typeof value !== "string") return "";
  const text = value.replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, " ")
    .replace(/\s+/g, " ").trim();
  return Array.from(text).length > max ? null : text;
}
// any https:// link with a real host (no spaces, no user:password@)
function promoCleanLink(value) {
  if (typeof value !== "string") return null;
  const link = value.trim();
  if (!link || link.length > PROMO_LINK_MAX || /\s/.test(link) || !/^https:\/\//i.test(link)) return null;
  let url;
  try {
    url = new URL(link);
  } catch (e) {
    return null;
  }
  if (url.protocol !== "https:" || !url.hostname.includes(".") || url.username || url.password) return null;
  return link;
}
// several lines of plain text: control and direction characters become spaces (line breaks stay), each line's runs of
// spaces one space, at most one empty line in a row. null when it is longer than max (UTF-16 units, as Telegram counts)
function promoCleanText(value, max) {
  if (typeof value !== "string") return "";
  const text = value.replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b\u200e\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, " ")
    .split("\n").map((line) => line.replace(/\s+/g, " ").trim()).join("\n")
    .replace(/\n{3,}/g, "\n\n").trim();
  return text.length > max ? null : text;
}
function promoNumber(x) {
  return Math.round(Number(x) || 0).toLocaleString("en-US");
}
// what the app shows for an order: review (pending, or a post being published), rejected, and then for a task active
// (its task is open), completed or ended (the admin deleted the task before it was completed), for a post published,
// for a broadcast approved (waiting to be sent), sending or sent
function promoOrderView(o) {
  let state = o.status === "pending" || o.status === "publishing" ? "review" : o.status === "rejected" ? "rejected"
    : o.type === "post" ? "published"
    : o.type === "broadcast" ? (o.status === "sending" || o.status === "sent" ? o.status : "approved")
    : o.status === "completed" ? "completed" : "active";
  let done = 0;
  if (state === "completed") done = o.executions || 0;
  if (state === "active") {
    if (o.live_task_id == null) state = "ended";
    else done = Math.min(o.claims_count || 0, o.executions || 0);
  }
  return {
    id: o.id,
    type: o.type,
    state,
    title: o.title,
    description: o.description || "",
    link: o.link,
    executions: o.executions,
    done,
    price: o.price,
    reason: o.status === "rejected" ? (o.reason || "") : "",
    button_text: o.button_text || null,
    button_url: o.button_url || null,
    post_url: o.type === "post" && o.status === "approved" && o.channel_message_id ? promoPostUrl(o.channel_message_id) : null,
    delivered: o.type === "broadcast" && o.status === "sent" ? (o.delivered || 0) : null,
    image_url: null,
    created_at: o.created_at,
    resolved_at: o.resolved_at || null
  };
}
// the views with image_url: a post's small image, at a link signed with the bot token (only the order's owner and the
// admin are given it)
async function promoOrderViews(env, rows) {
  return Promise.all(rows.map(async (o) => {
    const view = promoOrderView(o);
    if (o.image_thumb_id) view.image_url = `/api/promo/image/${await promoImageSig(env, o.image_thumb_id)}/${encodeURIComponent(o.image_thumb_id)}`;
    return view;
  }));
}
let promoImageKey = null;
async function promoImageSig(env, fileId) {
  if (!promoImageKey || promoImageKey.token !== env.BOT_TOKEN) {
    promoImageKey = {
      token: env.BOT_TOKEN,
      key: await crypto.subtle.importKey("raw", new TextEncoder().encode(`promo-image:${env.BOT_TOKEN}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign"])
    };
  }
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", promoImageKey.key, new TextEncoder().encode(fileId)));
  return Array.from(sig.slice(0, 12), (b) => b.toString(16).padStart(2, "0")).join("");
}
function promoPostUrl(messageId) {
  return `${NEWS_CHANNEL_URL}/${Number(messageId)}`;
}
// the post as the channel shows it: the title in bold, the text, #ad, and the button under it
function promoPostCaption(o) {
  return `<b>${escapeHtml(o.title)}</b>\n\n${escapeHtml(o.description || "")}\n\n#ad`;
}
function promoPostMarkup(o) {
  return o.button_text && o.button_url ? { inline_keyboard: [[{ text: o.button_text, url: o.button_url }]] } : undefined;
}
// a Telegram call (JSON, or FormData for an upload) that ends as ok, failed (Telegram answered no, with its reason) or
// unknown (no answer in time: it may have been done)
async function promoTelegramCall(env, method, payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PROMO_TELEGRAM_TIMEOUT_MS);
  try {
    const isForm = payload instanceof FormData;
    const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
      method: "POST",
      headers: isForm ? undefined : { "Content-Type": "application/json" },
      body: isForm ? payload : JSON.stringify(payload),
      signal: controller.signal
    });
    let data = null;
    try { data = await res.json(); } catch (e) { }
    if (data && data.ok) return { state: "ok", result: data.result };
    if (data) return { state: "failed", data };
    return { state: "unknown" };
  } catch (e) {
    return { state: "unknown" };
  } finally {
    clearTimeout(timer);
  }
}
// the post sent to the admin exactly as the channel will show it; its photo's file_id is what gets saved (the image is
// stored nowhere else)
async function sendPromoPostPreview(env, post, image) {
  const caption = promoPostCaption(post);
  const markup = promoPostMarkup(post);
  if (!image) {
    return promoTelegramCall(env, "sendMessage", {
      chat_id: ADMIN_TELEGRAM_ID, text: caption, parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: markup
    });
  }
  const form = new FormData();
  form.append("chat_id", String(ADMIN_TELEGRAM_ID));
  form.append("caption", caption);
  form.append("parse_mode", "HTML");
  if (markup) form.append("reply_markup", JSON.stringify(markup));
  form.append("photo", image, image.type === "image/png" ? "post.png" : "post.jpg");
  return promoTelegramCall(env, "sendPhoto", form);
}

// Subscribers of the news channel, shown on the Channel post form. Kept in this worker's memory until the next 00:00
// UTC (a failed read is tried again after 10 minutes), and the browser keeps the answer as long
let promoChannelCache = null;
function promoNextUtcMidnight(now) {
  const d = new Date(now);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1);
}
async function promoFetchSubscribers(env) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(telegramApiUrl(env, "getChatMemberCount", { chat_id: CHECKIN_NEWS_CHANNEL }), { signal: controller.signal });
    const data = await res.json();
    return data && data.ok && Number.isInteger(data.result) ? data.result : null;
  } catch (e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
// /api/promo/channel (GET)
async function handlePromoChannel(env) {
  const now = Date.now();
  if (!promoChannelCache || promoChannelCache.expires <= now) {
    const subscribers = await promoFetchSubscribers(env);
    promoChannelCache = { subscribers, expires: subscribers == null ? now + 10 * 60 * 1000 : promoNextUtcMidnight(now) };
  }
  const maxAge = Math.max(60, Math.floor((promoChannelCache.expires - now) / 1000));
  return new Response(JSON.stringify({ url: NEWS_CHANNEL_URL, subscribers: promoChannelCache.subscribers }), {
    headers: { "Content-Type": "application/json", "Cache-Control": `private, max-age=${maxAge}` }
  });
}
// /api/promo/image/<signature>/<file_id> (GET): a post's small image, read from Telegram (the link never shows the
// bot token). The signature makes the link unguessable, and the browser keeps the image
async function handlePromoImage(url, env) {
  const match = url.pathname.match(/^\/api\/promo\/image\/([0-9a-f]{24})\/([A-Za-z0-9_-]{10,200})$/);
  if (!match || match[1] !== await promoImageSig(env, match[2])) return new Response("Not found", { status: 404 });
  try {
    const file = await (await fetch(telegramApiUrl(env, "getFile", { file_id: match[2] }))).json();
    if (!file || !file.ok || !file.result || !file.result.file_path) return new Response("Not found", { status: 404 });
    const image = await fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${file.result.file_path}`);
    if (!image.ok) return new Response("Unavailable", { status: 502 });
    return new Response(image.body, {
      headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, max-age=31536000, immutable" }
    });
  } catch (e) {
    return new Response("Unavailable", { status: 502 });
  }
}
const PROMO_ORDER_VIEW_SELECT =
  `SELECT o.*, t.id AS live_task_id, t.claims_count
   FROM promo_orders o LEFT JOIN admin_tasks t ON t.id = o.task_id`;

// the admin's bot message for an order: the task as it shows in Tasks → Special, then the order and who made it
function buildPromoAdminText(o, name) {
  if (o.type === "post") return buildPromoPostAdminText(o, name);
  if (o.type === "broadcast") return buildPromoBroadcastAdminText(o, name);
  const status = o.status === "pending" ? "🟡 Under review"
    : o.status === "rejected" ? "❌ Rejected · refunded"
    : o.status === "completed" ? "✅ Approved · completed" : "✅ Approved · live in Special";
  const lines = [
    `📢 <b>Promo Order #${o.id}</b> · Task`,
    status,
    "",
    `<b>${escapeHtml(o.title)}</b>`
  ];
  if (o.description) lines.push(escapeHtml(o.description));
  lines.push(
    `🔗 ${escapeHtml(o.link)}`,
    "",
    `👥 Executions: ${promoNumber(o.executions)} · 🎁 ${PROMO_TASK_REWARD} coins each`,
    `💰 Paid: ${promoNumber(o.price)} coins`,
    `👤 <a href="tg://user?id=${Number(o.telegram_id)}">${escapeHtml(name || "User")}</a> · 🆔 <code>${Number(o.telegram_id)}</code>`
  );
  if (o.status === "rejected" && o.reason) lines.push("", `📝 Reason: ${escapeHtml(o.reason)}`);
  return lines.join("\n");
}
// a channel post's order: sent as a reply to the post itself (the message just above it), so it shows the button's
// link in full for checking, then the order and who made it
function buildPromoPostAdminText(o, name) {
  const status = o.status === "pending" ? "🟡 Under review"
    : o.status === "publishing" ? "⏳ Publishing…"
    : o.status === "rejected" ? "❌ Rejected · refunded" : "✅ Approved · published";
  const lines = [
    `📢 <b>Promo Order #${o.id}</b> · Channel post`,
    status,
    "",
    `<b>${escapeHtml(o.title)}</b>`,
    o.image_file_id ? "🖼 With an image" : "🖼 No image",
    o.button_text && o.button_url
      ? `🔘 Button: <b>${escapeHtml(o.button_text)}</b> → ${escapeHtml(o.button_url)}`
      : "🔘 No button",
    "",
    `💰 Paid: ${promoNumber(o.price)} coins`,
    `👤 <a href="tg://user?id=${Number(o.telegram_id)}">${escapeHtml(name || "User")}</a> · 🆔 <code>${Number(o.telegram_id)}</code>`
  ];
  if (o.status === "pending") lines.splice(3, 0, "☝️ The post above is exactly how the channel will show it.", "");
  if (o.status === "approved" && o.channel_message_id) lines.push("", `📺 <a href="${promoPostUrl(o.channel_message_id)}">View the post</a>`);
  if (o.status === "rejected" && o.reason) lines.push("", `📝 Reason: ${escapeHtml(o.reason)}`);
  return lines.join("\n");
}
// a bot broadcast's order: sent as a reply to the message itself, as the players will get it
function buildPromoBroadcastAdminText(o, name) {
  const status = o.status === "pending" ? "🟡 Under review"
    : o.status === "rejected" ? "❌ Rejected · refunded"
    : o.status === "sending" ? "📤 Sending…"
    : o.status === "sent" ? "✅ Approved · sent" : "✅ Approved · waiting to be sent";
  const lines = [
    `📢 <b>Promo Order #${o.id}</b> · Bot broadcast`,
    status,
    "",
    `<b>${escapeHtml(o.title)}</b>`,
    o.button_text && o.button_url
      ? `🔘 Button: <b>${escapeHtml(o.button_text)}</b> → ${escapeHtml(o.button_url)}`
      : "🔘 No button",
    "",
    `💰 Paid: ${promoNumber(o.price)} coins`,
    `👤 <a href="tg://user?id=${Number(o.telegram_id)}">${escapeHtml(name || "User")}</a> · 🆔 <code>${Number(o.telegram_id)}</code>`
  ];
  if (o.status === "pending") lines.splice(3, 0, "☝️ The message above is exactly how the players will get it.", "");
  if (o.status === "approved") lines.push("", "📤 Send it from the Admin Panel → 📢 Broadcast → Paid ads.");
  if (o.status === "sent") lines.push("", `📨 Delivered to ${promoNumber(o.delivered)} players`);
  if (o.status === "rejected" && o.reason) lines.push("", `📝 Reason: ${escapeHtml(o.reason)}`);
  return lines.join("\n");
}
function promoAdminKeyboard(id) {
  return { inline_keyboard: [[
    { text: "✅ Approve", callback_data: `po_ap_${id}` },
    { text: "❌ Reject", callback_data: `po_rj_${id}` }
  ]] };
}
// replyTo: the post's preview, for a channel post
async function sendPromoAdminCopy(env, order, name, replyTo) {
  try {
    const sent = await sendMessage(env, ADMIN_TELEGRAM_ID, {
      text: buildPromoAdminText(order, name),
      parse_mode: "HTML",
      link_preview_options: { is_disabled: true },
      reply_markup: promoAdminKeyboard(order.id),
      reply_parameters: replyTo ? { message_id: replyTo, allow_sending_without_reply: true } : undefined
    });
    if (sent && sent.ok && sent.result) {
      await env.DB.prepare("UPDATE promo_orders SET admin_message_id = ? WHERE id = ?")
        .bind(sent.result.message_id, order.id).run();
    } else {
      console.error("promo admin copy failed:", JSON.stringify(sent));
    }
  } catch (e) {
    console.error("promo admin copy failed:", e?.message || e);
  }
}
// the bot message shows the final state with no buttons, once the order is approved or rejected
async function refreshPromoAdminCopy(env, order, messageId) {
  const id = messageId || order.admin_message_id;
  if (!id) return;
  const user = await env.DB.prepare("SELECT username FROM users WHERE telegram_id = ?").bind(order.telegram_id).first().catch(() => null);
  await editMessage(env, ADMIN_TELEGRAM_ID, id, {
    text: buildPromoAdminText(order, user && user.username),
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
    reply_markup: { inline_keyboard: [] }
  }).catch(() => null);
}

// approve: { order } once it is done, or { error }: not_pending / order_not_found, and for a post publish_failed
// (Telegram refused, with detail; the order is pending again) or publish_unknown (no answer from Telegram)
async function approvePromoOrder(env, orderId, messageId) {
  const row = await env.DB.prepare("SELECT type FROM promo_orders WHERE id = ?").bind(orderId).first();
  if (!row) return { error: "order_not_found" };
  if (row.type === "post") return approvePromoPost(env, orderId, messageId);
  const order = row.type === "broadcast"
    ? await approvePromoBroadcast(env, orderId, messageId)
    : await approvePromoTask(env, orderId, messageId);
  return order ? { order } : { error: "not_pending" };
}
// a broadcast: only approved here (once, while pending); the admin sends it later from the Broadcast screen
async function approvePromoBroadcast(env, orderId, messageId) {
  const order = await env.DB.prepare(
    "UPDATE promo_orders SET status = 'approved', resolved_at = ? WHERE id = ? AND status = 'pending' AND type = 'broadcast' RETURNING *"
  ).bind(Date.now(), orderId).first();
  if (!order) return null;
  await Promise.all([
    refreshPromoAdminCopy(env, order, messageId),
    sendMessage(env, order.telegram_id, {
      text: `✅ Promo Order #${order.id} approved\n\nYour message "${order.title}" will be sent to all players soon. You will get a message when it is sent.`,
      link_preview_options: { is_disabled: true }
    }).catch(() => null)
  ]);
  return order;
}
// a post: the order is taken (publishing) only while it is pending, so it is published once however often Approve is
// pressed; then it is posted in the channel and saved as approved with the post's number. When Telegram refuses, the
// order goes back to pending; when Telegram does not answer it stays publishing (the post may be in the channel), and
// can be approved again after PROMO_PUBLISH_RETRY_MS
async function approvePromoPost(env, orderId, messageId) {
  const now = Date.now();
  const claimed = await env.DB.prepare(
    `UPDATE promo_orders SET status = 'publishing', resolved_at = ?
     WHERE id = ? AND type = 'post' AND (status = 'pending' OR (status = 'publishing' AND resolved_at < ?))
     RETURNING *`
  ).bind(now, orderId, now - PROMO_PUBLISH_RETRY_MS).first();
  if (!claimed) return { error: "not_pending" };
  const common = { chat_id: CHECKIN_NEWS_CHANNEL, parse_mode: "HTML", reply_markup: promoPostMarkup(claimed) };
  const sent = claimed.image_file_id
    ? await promoTelegramCall(env, "sendPhoto", { ...common, photo: claimed.image_file_id, caption: promoPostCaption(claimed) })
    : await promoTelegramCall(env, "sendMessage", { ...common, text: promoPostCaption(claimed), link_preview_options: { is_disabled: true } });
  if (sent.state === "failed") {
    await env.DB.prepare("UPDATE promo_orders SET status = 'pending', resolved_at = NULL WHERE id = ? AND status = 'publishing'")
      .bind(orderId).run();
    return { error: "publish_failed", detail: String(sent.data.description || "").slice(0, 200) };
  }
  if (sent.state !== "ok" || !sent.result || !sent.result.message_id) return { error: "publish_unknown" };
  const order = await env.DB.prepare(
    "UPDATE promo_orders SET status = 'approved', channel_message_id = ?, resolved_at = ? WHERE id = ? AND status = 'publishing' RETURNING *"
  ).bind(sent.result.message_id, Date.now(), orderId).first();
  if (!order) return { error: "not_pending" };
  await Promise.all([
    refreshPromoAdminCopy(env, order, messageId),
    sendMessage(env, order.telegram_id, {
      text: `✅ Promo Order #${order.id} approved\n\nYour post "${order.title}" is now published in MinerXRealm News:\n${promoPostUrl(order.channel_message_id)}`,
      link_preview_options: { is_disabled: true }
    }).catch(() => null)
  ]);
  return { order };
}
// a task: the order turns approved and its Special task is made in one batch, only while it is still pending, so it
// is approved once however often Approve is pressed. Returns the order, or null when it was not pending
async function approvePromoTask(env, orderId, messageId) {
  const now = Date.now();
  const [orderResult] = await env.DB.batch([
    env.DB.prepare(
      "UPDATE promo_orders SET status = 'approved', resolved_at = ? WHERE id = ? AND status = 'pending' AND type = 'task' RETURNING *"
    ).bind(now, orderId),
    env.DB.prepare(
      `INSERT INTO admin_tasks (section, title, description, icon_url, reward_coins, link, channel_id, max_claims, claims_count, is_active, display_order, created_at)
       SELECT 'special', title, description, NULL, ?, link, NULL, executions, 0, 1, 0, ? FROM promo_orders WHERE id = ? AND changes() = 1`
    ).bind(PROMO_TASK_REWARD, now, orderId),
    // one write at a time in D1, so the newest task is the one just made
    env.DB.prepare(
      "UPDATE promo_orders SET task_id = (SELECT MAX(id) FROM admin_tasks) WHERE id = ? AND changes() = 1"
    ).bind(orderId)
  ]);
  const order = orderResult.results && orderResult.results[0];
  if (!order) return null;
  await Promise.all([
    refreshPromoAdminCopy(env, order, messageId),
    sendMessage(env, order.telegram_id, {
      text: `✅ Promo Order #${order.id} approved\n\nYour task "${order.title}" is now live in Tasks → Special for ${promoNumber(order.executions)} executions.`,
      link_preview_options: { is_disabled: true }
    }).catch(() => null)
  ]);
  return order;
}
// reject: the order turns rejected and the whole price goes back (the locked part back to locked coins) in one batch,
// only while it is still pending, so it is refunded once
async function rejectPromoOrder(env, orderId, reason, messageId) {
  const [orderResult] = await env.DB.batch([
    env.DB.prepare(
      "UPDATE promo_orders SET status = 'rejected', reason = ?, resolved_at = ? WHERE id = ? AND status = 'pending' RETURNING *"
    ).bind(reason || null, Date.now(), orderId),
    env.DB.prepare(
      `UPDATE users SET coins = coins + (SELECT price FROM promo_orders WHERE id = ?),
                        locked_coins = COALESCE(locked_coins, 0) + (SELECT paid_locked FROM promo_orders WHERE id = ?)
       WHERE telegram_id = (SELECT telegram_id FROM promo_orders WHERE id = ?) AND changes() = 1`
    ).bind(orderId, orderId, orderId)
  ]);
  const order = orderResult.results && orderResult.results[0];
  if (!order) return null;
  await Promise.all([
    refreshPromoAdminCopy(env, order, messageId),
    sendMessage(env, order.telegram_id, {
      text: `❌ Promo Order #${order.id} rejected\n\n` + (reason ? `Reason: ${reason}\n\n` : "") +
        `💰 ${promoNumber(order.price)} coins were refunded to your balance.`,
      link_preview_options: { is_disabled: true }
    }).catch(() => null)
  ]);
  return order;
}
// the last execution of a promo task: the order is marked completed (once) and its owner told
async function completePromoTask(env, taskId) {
  try {
    const row = await env.DB.prepare(
      "UPDATE promo_orders SET status = 'completed' WHERE task_id = ? AND status = 'approved' RETURNING id, telegram_id, title, executions"
    ).bind(taskId).first();
    if (!row) return;
    await sendMessage(env, row.telegram_id, {
      text: `🎉 Promo Order #${row.id} completed\n\nYour task "${row.title}" reached ${promoNumber(row.executions)} / ${promoNumber(row.executions)} executions.`,
      link_preview_options: { is_disabled: true }
    }).catch(() => null);
  } catch (e) {
    console.error("promo task complete failed:", e?.message || e);
  }
}

// the refusal for a user who can't order now (a check before an image is sent anywhere, and the reason an order did
// not go in), or null when they can
function promoRefusal(row, price) {
  if (!row) return jsonResponse({ error: "user_not_found" }, 404);
  if (row.banned_at) return jsonResponse({ error: "banned" }, 403);
  if (row.pending >= PROMO_MAX_PENDING) return jsonResponse({ error: "too_many_pending", max: PROMO_MAX_PENDING }, 409);
  if (!(row.coins >= price)) return jsonResponse({ error: "insufficient_funds" }, 400);
  return null;
}
function promoUserState(env, telegramId) {
  return env.DB.prepare(
    `SELECT coins, banned_at, (SELECT COUNT(*) FROM promo_orders WHERE telegram_id = ? AND status = 'pending') AS pending
     FROM users WHERE telegram_id = ?`
  ).bind(telegramId, telegramId).first();
}
// a channel post's or a broadcast's fields (textMax: the text's limit), or { error }
async function promoReadPost(body, imageFile, textMax) {
  const title = promoCleanLine(body.title, PROMO_POST_TITLE_MAX);
  if (!title || title.length > PROMO_POST_TITLE_MAX) return { error: "invalid_title" };
  const text = promoCleanText(body.text, textMax);
  if (!text) return { error: "invalid_text" };
  let buttonText = null;
  let buttonUrl = null;
  const hasButtonText = typeof body.button_text === "string" && body.button_text.trim() !== "";
  const hasButtonUrl = typeof body.button_url === "string" && body.button_url.trim() !== "";
  if (hasButtonText || hasButtonUrl) {
    buttonText = promoCleanLine(body.button_text, PROMO_BUTTON_TEXT_MAX);
    if (!buttonText || buttonText.length > PROMO_BUTTON_TEXT_MAX) return { error: "invalid_button_text" };
    buttonUrl = promoCleanLink(body.button_url);
    if (!buttonUrl) return { error: "invalid_button_link" };
  }
  // the app sends a JPEG of at most 1 MB; checked here by its size and its first bytes (JPEG or PNG)
  let image = null;
  if (imageFile) {
    if (imageFile.size < 100 || imageFile.size > PROMO_IMAGE_MAX_BYTES) return { error: "invalid_image" };
    const head = new Uint8Array(await imageFile.slice(0, 4).arrayBuffer());
    const jpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
    const png = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
    if (!jpeg && !png) return { error: "invalid_image" };
    image = new File([imageFile], png ? "post.png" : "post.jpg", { type: png ? "image/png" : "image/jpeg" });
  }
  return { title, text, buttonText, buttonUrl, image };
}

// /api/promo/create: a task or a broadcast (JSON), or a channel post (multipart/form-data: the fields, and the image as
// a file)
async function handlePromoCreate(request, env, ctx) {
  let body;
  let imageFile = null;
  try {
    if ((request.headers.get("Content-Type") || "").toLowerCase().startsWith("multipart/form-data")) {
      if (Number(request.headers.get("Content-Length") || 0) > PROMO_IMAGE_MAX_BYTES + 64 * 1024) {
        return jsonResponse({ error: "invalid_image" }, 413);
      }
      const form = await request.formData();
      body = {};
      for (const [key, value] of form.entries()) {
        if (key === "image") {
          if (typeof value !== "string") imageFile = value;
        } else if (typeof value === "string") {
          body[key] = value;
        }
      }
    } else {
      body = await request.json();
    }
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  // the order's columns
  let fields;
  let image = null;
  if (body.type === "task") {
    const title = promoCleanLine(body.title, PROMO_TASK_TITLE_MAX);
    if (!title) return jsonResponse({ error: "invalid_title" }, 400);
    const description = promoCleanLine(body.description, PROMO_TASK_DESCRIPTION_MAX);
    if (description === null) return jsonResponse({ error: "invalid_description" }, 400);
    const link = promoCleanLink(body.link);
    if (!link) return jsonResponse({ error: "invalid_link" }, 400);
    const executions = Number(body.executions);
    if (!Number.isInteger(executions) || executions < PROMO_TASK_MIN_EXECUTIONS || executions > PROMO_TASK_MAX_EXECUTIONS) {
      return jsonResponse({ error: "invalid_executions" }, 400);
    }
    fields = {
      type: "task", title, description: description || null, link, executions, price: promoTaskPrice(executions),
      image_file_id: null, image_thumb_id: null, button_text: null, button_url: null
    };
  } else if (body.type === "post") {
    const post = await promoReadPost(body, imageFile, PROMO_POST_TEXT_MAX);
    if (post.error) return jsonResponse({ error: post.error }, 400);
    image = post.image;
    fields = {
      type: "post", title: post.title, description: post.text, link: null, executions: null, price: PROMO_POST_PRICE,
      image_file_id: null, image_thumb_id: null, button_text: post.buttonText, button_url: post.buttonUrl
    };
  } else if (body.type === "broadcast") {
    // no image: one sent anyway is not used
    const message = await promoReadPost(body, null, PROMO_BROADCAST_TEXT_MAX);
    if (message.error) return jsonResponse({ error: message.error }, 400);
    fields = {
      type: "broadcast", title: message.title, description: message.text, link: null, executions: null, price: PROMO_BROADCAST_PRICE,
      image_file_id: null, image_thumb_id: null, button_text: message.buttonText, button_url: message.buttonUrl
    };
  } else {
    return jsonResponse({ error: "invalid_type" }, 400);
  }
  // a post (and a broadcast) goes to the admin first, exactly as the channel (the players) will show it: Telegram checks
  // it (the image, the button's link) and gives the image's file_id, before anything is paid. Only for a user who can
  // order now
  let previewId = null;
  if (fields.type === "post" || fields.type === "broadcast") {
    const refusal = promoRefusal(await promoUserState(env, telegramId), fields.price);
    if (refusal) return refusal;
    const preview = await sendPromoPostPreview(env, { title: fields.title, description: fields.description, button_text: fields.button_text, button_url: fields.button_url }, image);
    if (preview.state === "failed") {
      const reason = String(preview.data.description || "");
      console.error("promo post preview refused:", reason);
      if (/button|url/i.test(reason)) return jsonResponse({ error: "invalid_button_link" }, 400);
      if (image && /photo|image|dimension|file/i.test(reason)) return jsonResponse({ error: "invalid_image" }, 400);
      return jsonResponse({ error: "send_failed" }, 502);
    }
    if (preview.state !== "ok" || !preview.result) return jsonResponse({ error: "send_failed" }, 502);
    previewId = preview.result.message_id;
    if (image) {
      // the sizes come smallest first: the largest is posted, one about 320 px wide is the small image in the app
      const sizes = Array.isArray(preview.result.photo) ? preview.result.photo : [];
      const largest = sizes[sizes.length - 1];
      if (!largest || !largest.file_id) {
        ctx.waitUntil(promoTelegramCall(env, "deleteMessage", { chat_id: ADMIN_TELEGRAM_ID, message_id: previewId }));
        return jsonResponse({ error: "send_failed" }, 502);
      }
      const small = sizes.find((s) => s.width >= 320 || s.height >= 320) || largest;
      fields.image_file_id = largest.file_id;
      fields.image_thumb_id = small.file_id;
    }
  }
  // one batch: the order only for a user who is not banned, can pay and has fewer than PROMO_MAX_PENDING orders under
  // review; then the payment only when the order went in (changes() is the row count of the write just before it).
  // paid_locked is the part taken from locked coins, so a refund puts it back there
  const [orderResult, payResult] = await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO promo_orders (telegram_id, type, status, title, description, link, executions, price, paid_locked, created_at,
                                 image_file_id, image_thumb_id, button_text, button_url)
       SELECT telegram_id, ?, 'pending', ?, ?, ?, ?, ?, MIN(?, MAX(0, COALESCE(locked_coins, 0))), ?, ?, ?, ?, ?
       FROM users
       WHERE telegram_id = ? AND banned_at IS NULL AND coins >= ?
         AND (SELECT COUNT(*) FROM promo_orders WHERE telegram_id = ? AND status = 'pending') < ?
       RETURNING *`
    ).bind(
      fields.type, fields.title, fields.description, fields.link, fields.executions, fields.price, fields.price, Date.now(),
      fields.image_file_id, fields.image_thumb_id, fields.button_text, fields.button_url,
      telegramId, fields.price, telegramId, PROMO_MAX_PENDING
    ),
    env.DB.prepare(
      `UPDATE users SET coins = coins - ?, locked_coins = MAX(0, COALESCE(locked_coins, 0) - ?)
       WHERE telegram_id = ? AND changes() = 1
       RETURNING coins, locked_coins`
    ).bind(fields.price, fields.price, telegramId)
  ]);
  const order = orderResult.results && orderResult.results[0];
  const user = payResult.results && payResult.results[0];
  if (!order || !user) {
    // not paid: the post's preview is taken back from the admin's chat
    if (previewId) ctx.waitUntil(promoTelegramCall(env, "deleteMessage", { chat_id: ADMIN_TELEGRAM_ID, message_id: previewId }));
    return promoRefusal(await promoUserState(env, telegramId), fields.price) || jsonResponse({ error: "insufficient_funds" }, 400);
  }
  ctx.waitUntil(sendPromoAdminCopy(env, order, auth.username, previewId));
  const [view] = await promoOrderViews(env, [order]);
  return jsonResponse({
    ok: true,
    order: view,
    coins: user.coins,
    locked_coins: user.locked_coins || 0
  });
}

// /api/promo/orders — the user's latest orders
async function handlePromoOrders(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const result = await env.DB.prepare(
    `${PROMO_ORDER_VIEW_SELECT} WHERE o.telegram_id = ? ORDER BY o.id DESC LIMIT 30`
  ).bind(auth.telegramId).all();
  return jsonResponse({ orders: await promoOrderViews(env, result.results || []) });
}

// /api/admin/promo_orders/list — tab: pending (oldest first, with posts being published), approved (approved, completed,
// and broadcasts being sent or sent) or rejected
async function handleAdminPromoOrdersList(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const tab = body.tab === "approved" || body.tab === "rejected" ? body.tab : "pending";
  const where = tab === "pending" ? "o.status IN ('pending', 'publishing') ORDER BY o.id ASC"
    : tab === "approved" ? "o.status IN ('approved', 'completed', 'sending', 'sent') ORDER BY o.id DESC"
    : "o.status = 'rejected' ORDER BY o.id DESC";
  const result = await env.DB.prepare(
    `SELECT o.*, t.id AS live_task_id, t.claims_count, u.username
     FROM promo_orders o LEFT JOIN admin_tasks t ON t.id = o.task_id LEFT JOIN users u ON u.telegram_id = o.telegram_id
     WHERE ${where} LIMIT 50`
  ).all();
  const rows = result.results || [];
  const views = await promoOrderViews(env, rows);
  return jsonResponse({
    orders: views.map((view, i) => ({ ...view, telegram_id: rows[i].telegram_id, username: rows[i].username || null, status: rows[i].status }))
  });
}

// /api/admin/promo_orders/resolve — action approve, or reject with an optional reason the user is shown
async function handleAdminPromoOrdersResolve(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  const id = parseInt(body.id, 10);
  if (!Number.isInteger(id)) return jsonResponse({ error: "invalid_id" }, 400);
  if (body.action !== "approve" && body.action !== "reject") return jsonResponse({ error: "invalid_action" }, 400);
  let order;
  if (body.action === "approve") {
    const approved = await approvePromoOrder(env, id);
    if (approved.error === "publish_failed") return jsonResponse({ error: "publish_failed", detail: approved.detail }, 502);
    if (approved.error === "publish_unknown") return jsonResponse({ error: "publish_unknown" }, 502);
    order = approved.order || null;
  } else {
    const reason = typeof body.reason === "string"
      ? Array.from(body.reason.trim()).slice(0, PROMO_REASON_MAX).join("").trim()
      : "";
    order = await rejectPromoOrder(env, id, reason);
  }
  if (!order) {
    const current = await env.DB.prepare("SELECT status FROM promo_orders WHERE id = ?").bind(id).first();
    return jsonResponse({ error: current ? "not_pending" : "order_not_found", order_status: current ? current.status : null }, 409);
  }
  return jsonResponse({ ok: true, id, order_status: order.status });
}

// the bot message's buttons (admin only): Approve asks once more (Yes / Back), Reject asks for the reason with a reply
async function handlePromoCallback(cbq, env) {
  const match = (cbq.data || "").match(/^po_(ap|yes|back|rj)_(\d+)$/);
  if (!match) return;
  if (cbq.from.id !== ADMIN_TELEGRAM_ID) {
    await answerCallbackQuery(env, cbq.id, "⛔ Not authorized");
    return;
  }
  const action = match[1];
  const orderId = Number(match[2]);
  const messageId = cbq.message && cbq.message.message_id;
  try {
    const order = await env.DB.prepare("SELECT * FROM promo_orders WHERE id = ?").bind(orderId).first();
    if (!order) {
      await answerCallbackQuery(env, cbq.id, "⚠️ Order not found");
      return;
    }
    // a post being published (or one Telegram did not answer for) can't be rejected; Approve decides when it can go again
    if (order.status === "publishing" && action === "rj") {
      await answerCallbackQuery(env, cbq.id, "⏳ This post is being published");
      return;
    }
    if (order.status !== "pending" && order.status !== "publishing") {
      await answerCallbackQuery(env, cbq.id, order.status === "rejected" ? "⚠️ Already rejected" : "⚠️ Already approved");
      await refreshPromoAdminCopy(env, order, messageId);
      return;
    }
    const isPost = order.type === "post";
    const isBroadcast = order.type === "broadcast";
    if (action === "ap" || action === "back") {
      await withdrawTelegramCall(env, "editMessageReplyMarkup", {
        chat_id: ADMIN_TELEGRAM_ID,
        message_id: messageId,
        reply_markup: action === "ap"
          ? { inline_keyboard: [[
              { text: isPost ? "✅ Yes, publish" : "✅ Yes, approve", callback_data: `po_yes_${orderId}` },
              { text: "↩️ Back", callback_data: `po_back_${orderId}` }
            ]] }
          : promoAdminKeyboard(orderId)
      });
      await answerCallbackQuery(env, cbq.id, action === "ap"
        ? (isPost ? "Publish this post in the channel?" : isBroadcast ? "Approve this message? You send it from Broadcast." : "Approve this order?")
        : "");
      return;
    }
    if (action === "rj") {
      await sendMessage(env, ADMIN_TELEGRAM_ID, {
        text: `✍️ Reply with the reason to reject Promo Order #${orderId}\n\n💰 ${promoNumber(order.price)} coins · 🆔 ${order.telegram_id}\nThe user gets the reason and the refund.`,
        reply_parameters: { message_id: messageId, allow_sending_without_reply: true },
        reply_markup: { force_reply: true, input_field_placeholder: "Reason" }
      });
      await answerCallbackQuery(env, cbq.id, "✍️ Write the reason");
      return;
    }
    const approved = await approvePromoOrder(env, orderId, messageId);
    if (approved.order) {
      await answerCallbackQuery(env, cbq.id, isPost ? "✅ Published" : isBroadcast ? "✅ Approved: send it from Broadcast → Paid ads" : "✅ Approved");
      return;
    }
    if (approved.error === "publish_failed" || approved.error === "publish_unknown") {
      // still to be decided: the buttons come back, and the admin is told why it was not published
      await withdrawTelegramCall(env, "editMessageReplyMarkup", { chat_id: ADMIN_TELEGRAM_ID, message_id: messageId, reply_markup: promoAdminKeyboard(orderId) });
      await answerCallbackQuery(env, cbq.id, "⚠️ Not published");
      await sendMessage(env, ADMIN_TELEGRAM_ID, {
        text: approved.error === "publish_failed"
          ? `⚠️ Promo Order #${orderId} was not published.\nTelegram: ${approved.detail || "no reason given"}\n\nThe order is still pending: approve it again, or reject it.`
          : `⚠️ Telegram did not answer while publishing Promo Order #${orderId}.\nCheck the channel: if the post is not there, approve it again in 2 minutes.`,
        reply_parameters: { message_id: messageId, allow_sending_without_reply: true },
        link_preview_options: { is_disabled: true }
      });
      return;
    }
    const current = await env.DB.prepare("SELECT status FROM promo_orders WHERE id = ?").bind(orderId).first();
    await answerCallbackQuery(env, cbq.id, current && current.status === "publishing" ? "⏳ Being published, check the channel" : "⚠️ Already processed");
  } catch (e) {
    console.error("promo callback failed:", e?.message || e);
    await answerCallbackQuery(env, cbq.id, "⚠️ Something went wrong");
  }
}
// the admin's reply to the Reject question: the whole reply is the reason
async function handlePromoReasonReply(message, env, orderId, answer) {
  const reason = typeof message.text === "string"
    ? Array.from(message.text.trim()).slice(0, PROMO_REASON_MAX).join("").trim()
    : "";
  if (!reason) {
    await answer("⚠️ Send the reason as text, as a reply to the question.");
    return;
  }
  try {
    const order = await rejectPromoOrder(env, orderId, reason);
    if (!order) {
      const current = await env.DB.prepare("SELECT status FROM promo_orders WHERE id = ?").bind(orderId).first();
      await answer(!current ? "⚠️ Order not found."
        : current.status === "rejected" ? "⚠️ This order was already rejected."
        : "⚠️ This order was already approved, it can't be rejected.");
      return;
    }
    await answer(`❌ Promo Order #${orderId} rejected. The user got the reason and the refund.`);
  } catch (e) {
    console.error("promo reason reject failed:", e?.message || e);
    await answer("⚠️ Something went wrong, try again.");
  }
}

async function checkChannelMembership(env, channelId, telegramId) {
  try {
    const res = await fetch(telegramApiUrl(env, "getChatMember", { chat_id: channelId, user_id: telegramId }));
    const data = await res.json();
    const status = data?.result?.status;
    return status === "member" || status === "administrator" || status === "creator";
  } catch (e) {
    console.error("getChatMember check failed:", e?.message || e);
    return false;
  }
}

// Partner/Special task channel: the public @username of a t.me link (a post link or a ?start link still names it).
// Private invite links (+ / joinchat), folders and bots have none, so those tasks are not checked.
const TASK_LINK_PATTERN = /^(?:https?:\/\/)?(?:www\.)?(?:t|telegram)\.me\/([A-Za-z][A-Za-z0-9_]{3,31})(?:[/?#].*)?$/i;
function taskChannelFromLink(link) {
  const match = typeof link === "string" ? link.trim().match(TASK_LINK_PATTERN) : null;
  if (!match) return null;
  const username = match[1];
  if (/bot$/i.test(username) || /^(joinchat|addlist|share|proxy|socks|addstickers|addemoji|iv)$/i.test(username)) return null;
  return "@" + username;
}
const TASK_VERIFY_TIMEOUT_MS = 4000;
const TASK_VERIFY_RETRY_DELAY_MS = 500;
async function fetchChatMemberOnce(env, chat, telegramId) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TASK_VERIFY_TIMEOUT_MS);
  try {
    const res = await fetch(telegramApiUrl(env, "getChatMember", { chat_id: chat, user_id: telegramId }), { signal: controller.signal });
    let data = null;
    try { data = await res.json(); } catch (e) {   }
    if (data && data.ok) {
      const member = data.result || {};
      if (member.status === "member" || member.status === "administrator" || member.status === "creator") return { state: "member" };
      if (member.status === "restricted") return { state: member.is_member ? "member" : "not_member" };
      return { state: "not_member" };
    }
    if (data && data.error_code === 429) {
      return { state: "rate_limited", retryAfter: Number(data.parameters && data.parameters.retry_after) || 10 };
    }
    if (data && (data.error_code === 400 || data.error_code === 403)) {
      const description = String(data.description || "").toLowerCase();
      if (description.includes("user not found") || description.includes("participant_id_invalid")) return { state: "not_member" };
      // the bot is not an admin there (member list is inaccessible / chat not found / not a member / kicked)
      return { state: "unverifiable" };
    }
    return { state: "retry" };
  } catch (e) {
    return { state: "retry" };
  } finally {
    clearTimeout(timer);
  }
}
// member / not_member / unverifiable, or retry (with retryAfter seconds when Telegram set one) once a second attempt
// inside the same request has failed too: a dropped connection, a timeout, a 5xx or a rate limit of a second or less
async function getTaskChannelMembership(env, chat, telegramId) {
  let result = await fetchChatMemberOnce(env, chat, telegramId);
  const quickRateLimit = result.state === "rate_limited" && result.retryAfter <= 1;
  if (result.state === "retry" || quickRateLimit) {
    await new Promise((resolve) => setTimeout(resolve, quickRateLimit ? result.retryAfter * 1000 : TASK_VERIFY_RETRY_DELAY_MS));
    result = await fetchChatMemberOnce(env, chat, telegramId);
  }
  if (result.state === "rate_limited") return { state: "retry", retryAfter: result.retryAfter };
  return result;
}

// Daily Combo generation (cron)
async function generateDailyCombo(env) {
  const today = todayUTC();
  const order = shuffleArray(COMBO_CARDS.slice());
  await env.DB.prepare(
    "INSERT OR REPLACE INTO daily_combo (date, card_order) VALUES (?, ?)"
  ).bind(today, order.join(",")).run();
  const now = new Date();
  const dateLabel = `${now.getUTCDate()}/${now.getUTCMonth() + 1}`;
  const labels = order.map((c, i) => `${i + 1}\uFE0F\u20E3 ${COMBO_CARD_LABELS[c]}`).join("\n");
  const text = `🧩 Daily Combo (${dateLabel})\n\n${labels}\n\n🎁 Reward: ${COMBO_REWARD_COINS} Coins\n👉 @MinerXRealmBot`;
  try {
    const sent = await sendPhoto(env, ADMIN_TELEGRAM_ID, {
      photo: `${COMBO_PHOTO_BASE_URL}${order.join("-")}.jpg`, caption: text
    }).catch(() => null);
    // the picture did not go out: the text alone still does
    if (!sent || !sent.ok) await sendMessage(env, ADMIN_TELEGRAM_ID, { text });
  } catch (e) {
    console.error("daily combo admin notify failed:", e?.message || e);
  }
}
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    const j = buf[0] % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// /api/combo/check
async function handleComboCheck(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateRequest(request, env, body);
  if (!auth.ok) return auth.response;
  const { telegramId } = auth;
  const guess = Array.isArray(body.order) ? body.order.map(String) : [];
  const isValidGuess =
    guess.length === COMBO_CARDS.length &&
    COMBO_CARDS.every((c) => guess.includes(c)) &&
    new Set(guess).size === COMBO_CARDS.length;
  if (!isValidGuess) {
    return jsonResponse({ error: "invalid_order" }, 400);
  }
  const today = todayUTC();
  // both reads at once
  const [combo, comboRow] = await Promise.all([
    env.DB.prepare("SELECT card_order FROM daily_combo WHERE date = ?").bind(today).first(),
    env.DB.prepare(
      "SELECT combo_date, combo_attempts_used, combo_solved FROM users WHERE telegram_id = ?"
    ).bind(telegramId).first()
  ]);
  if (!combo) {
    return jsonResponse({ error: "combo_not_ready" }, 409);
  }
  if (!comboRow) return jsonResponse({ error: "user_not_found" }, 404);
  const isToday = comboRow.combo_date === today;
  const attemptsUsed = isToday ? (comboRow.combo_attempts_used || 0) : 0;
  if (isToday && comboRow.combo_solved) {
    return jsonResponse({ error: "already_solved" }, 409);
  }
  if (attemptsUsed >= COMBO_MAX_ATTEMPTS) {
    return jsonResponse({ error: "no_attempts_left" }, 409);
  }
  const isCorrect = guess.join(",") === combo.card_order;
  const user = await env.DB.prepare(
    `UPDATE users SET combo_date = ?, combo_attempts_used = ?, combo_solved = ?, coins = coins + ?
     WHERE telegram_id = ? AND combo_date IS ? AND combo_attempts_used IS ? AND combo_solved IS ?
     RETURNING coins`
  ).bind(
    today, attemptsUsed + 1, isCorrect ? 1 : 0, isCorrect ? COMBO_REWARD_COINS : 0,
    telegramId, comboRow.combo_date, comboRow.combo_attempts_used, comboRow.combo_solved
  ).first();
  if (!user) {
    return jsonResponse({ error: "no_attempts_left" }, 409);
  }
  const newAttemptsUsed = attemptsUsed + 1;
  if (!isCorrect) {
    return jsonResponse({
      correct: false,
      attempts_used: newAttemptsUsed,
      attempts_left: COMBO_MAX_ATTEMPTS - newAttemptsUsed
    });
  }
  return jsonResponse({
    correct: true,
    reward: COMBO_REWARD_COINS,
    coins: user.coins,
    attempts_used: newAttemptsUsed
  });
}

// Storage view
function withStorageView(user) {
  const hasPet = !!(user.pets && Object.keys(user.pets).length > 0);
  const capacityHours = user.storage_capacity_hours || STORAGE_DEFAULT_CAPACITY_HOURS;
  const capacitySeconds = capacityHours * 3600;
  const perSecondRate = (user.total_speed || 0) / 3600;
  let accrued = 0;
  let remainingSeconds = capacitySeconds;
  let isFull = false;
  if (hasPet && user.storage_last_claim_at) {
    const elapsedSeconds = Math.max(0, (Date.now() - Date.parse(user.storage_last_claim_at)) / 1000);
    const cappedElapsed = Math.min(elapsedSeconds, capacitySeconds);
    accrued = cappedElapsed * perSecondRate;
    remainingSeconds = Math.max(0, capacitySeconds - elapsedSeconds);
    isFull = elapsedSeconds >= capacitySeconds;
  }
  return {
    ...user,
    storage_has_pet: hasPet,
    storage_accrued: accrued,
    storage_capacity_hours: capacityHours,
    storage_level: storageLevelForCapacityHours(capacityHours),
    storage_max_level: STORAGE_MAX_LEVEL,
    storage_capacity_seconds: capacitySeconds,
    storage_remaining_seconds: remainingSeconds,
    storage_is_full: isFull
  };
}

// Streak view
function computeStreakState(user) {
  const today = todayUTC();
  const yesterday = shiftUTCDate(today, -1);
  const lastClaim = user.streak_last_claim_date;
  const storedDay = user.streak_day || 1;
  if (lastClaim === today) {
    const claimedDay = storedDay === 1 ? 7 : storedDay - 1;
    return { today, alreadyClaimedToday: true, claimedDay, pendingDay: storedDay };
  }
  let pendingDay;
  if (!lastClaim) {
    pendingDay = 1;
  } else if (lastClaim === yesterday) {
    pendingDay = storedDay;
  } else {
    pendingDay = 1;
  }
  return { today, alreadyClaimedToday: false, pendingDay };
}
function withStreakView(user) {
  const state = computeStreakState(user);
  return {
    ...user,
    streak_display_day: state.alreadyClaimedToday ? state.claimedDay : state.pendingDay,
    streak_claimed_today: state.alreadyClaimedToday,
    streak_next_reset_utc: nextUtcMidnightIso()
  };
}

// Date helpers
function nextUtcMidnightIso() {
  const now = new Date();
  const next = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0));
  return next.toISOString();
}
function shiftUTCDate(dateStr, deltaDays) {
  const d = new Date(dateStr + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + deltaDays);
  return d.toISOString().slice(0, 10);
}
function todayUTC() {
  return new Date().toISOString().slice(0, 10);
}
// Weekly payout: Friday 00:05 UTC (cron "5 0 * * FRI"), five minutes after the daily board refresh
function lastScheduledLeaderboardPayoutAt(now) {
  const d = new Date(now);
  const result = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 0, 5, 0, 0));
  result.setUTCDate(result.getUTCDate() - ((result.getUTCDay() - 5 + 7) % 7));
  if (result.getTime() > now) result.setUTCDate(result.getUTCDate() - 7);
  return result.getTime();
}
function secondsUntilNextMidnightUTC() {
  const now = new Date();
  const next = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0, 0));
  return Math.max(60, Math.floor((next.getTime() - now.getTime()) / 1000));
}
function isoWeekKeyUTC(at = Date.now()) {
  const now = new Date(at);
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return d.getUTCFullYear() + "-W" + String(weekNo).padStart(2, "0");
}
// "DD-MM-YYYY HH:MM" in UTC (the admin panel's date, with the time)
function formatDateTimeUTC(ms) {
  const d = new Date(ms);
  return `${formatDateDDMMYYYY(ms)} ${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
}
// Lines on the admin's copy of a pending withdraw request, from what the database already holds: when the account
// registered and its lifetime ads; its friends (active / invited) and the last active one (registered, ads); who
// invited it (or the tracking link it came from) and how many other accounts share its device (the admin panel's
// Linked Accounts). One batch of small reads; null when it can't be read (the request is shown without them)
async function withdrawAdminInfo(env, telegramId) {
  try {
    const [userRes, friendRes, linkedRes] = await env.DB.batch([
      env.DB.prepare(
        "SELECT created_at, lifetime_ads_watched, invites_count, active_referrals_count, referred_by, tracking_code FROM users WHERE telegram_id = ?"
      ).bind(telegramId),
      env.DB.prepare(
        `SELECT r.referred_id, f.created_at, f.lifetime_ads_watched
         FROM referrals r LEFT JOIN users f ON f.telegram_id = r.referred_id
         WHERE r.referrer_id = ? AND r.is_active = 1
         ORDER BY r.invited_at DESC LIMIT 1`
      ).bind(telegramId),
      env.DB.prepare(
        `SELECT COUNT(*) AS n FROM users
         WHERE device_id = (SELECT device_id FROM users WHERE telegram_id = ?) AND telegram_id <> ?`
      ).bind(telegramId, telegramId)
    ]);
    const u = userRes.results && userRes.results[0];
    if (!u) return null;
    const when = (ms) => (ms ? formatDateTimeUTC(ms) : "unknown");
    const invites = u.invites_count || 0, active = u.active_referrals_count || 0;
    const friend = friendRes.results && friendRes.results[0];
    let friends = invites || active ? `👥 Friends: ${active} active / ${Math.max(invites, active)}` : "👥 Friends: 0";
    if (friend) {
      friends += ` · Last: <code>${friend.referred_id}</code> · ${when(friend.created_at)} · 📺 ${friend.lifetime_ads_watched || 0}`;
    }
    const source = u.referred_by || (u.tracking_code ? `trk_${u.tracking_code}` : null);
    const linked = (linkedRes.results && linkedRes.results[0] && linkedRes.results[0].n) || 0;
    return (
      `🕒 Registered: ${when(u.created_at)} · 📺 Ads: ${u.lifetime_ads_watched || 0}\n` +
      `${friends}\n` +
      `🔗 Invited by: ${source ? `<code>${source}</code>` : "none"} · 📱 Linked Accounts: ${linked}`
    );
  } catch (e) {
    console.error("withdraw admin info failed:", e?.message || e);
    return null;
  }
}
function formatDateDDMMYYYY(ms) {
  const d = new Date(ms);
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const yyyy = d.getUTCFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

// User view
// Spending takes locked (deposited) coins first. Locked coins left after the spend mean the whole cost came
// from them; otherwise the share is what was locked just before, never more than the cost. A refund puts
// exactly this share back as locked, so a failed purchase can never turn deposited coins into free ones.
function lockedTakenFor(cost, lockedAfter, lockedBefore) {
  if (lockedAfter > 0) return cost;
  return Math.min(cost, Math.max(0, lockedBefore || 0));
}
function withMiningView(user) {
  const today = todayUTC();
  const isToday = user.mining_cycle_date === today;
  const cyclesToday = isToday ? (user.mining_cycles_today || 0) : 0;
  return {
    ...user,
    mining_started_at: isToday ? user.mining_started_at : null,
    mining_cycles_today: cyclesToday,
    mining_cycles_max: MINING_DAILY_LIMIT,
    mining_cycle_duration_seconds: MINING_CYCLE_SECONDS
  };
}

// Request authentication
async function authenticateRequest(request, env, preParsedBody) {
  let body = preParsedBody;
  if (!body) {
    try {
      body = await request.json();
    } catch (e) {
      return { ok: false, response: jsonResponse({ error: "invalid_body" }, 400) };
    }
  }
  const initData = body.initData;
  if (!initData) {
    return { ok: false, response: jsonResponse({ error: "missing_init_data" }, 400) };
  }
  const isValid = await validateInitData(initData, env.BOT_TOKEN);
  if (!isValid) {
    return { ok: false, response: jsonResponse({ error: "invalid_init_data" }, 401) };
  }
  const params = new URLSearchParams(initData);
  const userJson = params.get("user");
  if (!userJson) {
    return { ok: false, response: jsonResponse({ error: "no_user_in_init_data" }, 400) };
  }
  const tgUser = JSON.parse(userJson);
  const telegramId = tgUser.id;
  const username = tgUser.username || tgUser.first_name || null;
  const startParam = params.get("start_param");
  let referredBy = null;
  let trackingCode = null;
  if (startParam && startParam.startsWith("ref_")) {
    const parsed = parseInt(startParam.replace("ref_", ""), 10);
    if (!isNaN(parsed) && parsed !== telegramId) referredBy = parsed;
  } else if (startParam && startParam.startsWith("trk_")) {
    const code = startParam.slice(4);
    if (TRACKING_CODE_PATTERN.test(code)) trackingCode = code;
  }
  return {
    ok: true,
    telegramId,
    username,
    rawUsername: tgUser.username || null,
    firstName: tgUser.first_name || null,
    lastName: tgUser.last_name || null,
    photoUrl: tgUser.photo_url || null,
    referredBy,
    trackingCode,
    // when Telegram made this initData (the app was opened), in seconds; part of the signed data
    authDate: Number(params.get("auth_date")) || 0
  };
}

// Telegram initData validation
async function validateInitData(initData, botToken) {
  if (!botToken) return false;
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash) return false;
  params.delete("hash");
  const pairs = [];
  for (const [key, value] of params.entries()) {
    pairs.push(`${key}=${value}`);
  }
  pairs.sort();
  const dataCheckString = pairs.join("\n");
  const encoder = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    "raw", encoder.encode("WebAppData"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const secretKeyBytes = await crypto.subtle.sign("HMAC", baseKey, encoder.encode(botToken));
  const signingKey = await crypto.subtle.importKey(
    "raw", secretKeyBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", signingKey, encoder.encode(dataCheckString));
  const computedHash = Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return computedHash === hash;
}
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "X-Server-Time": String(Date.now()) }
  });
}
async function handleTelegram(request, env) {
  if (request.method !== "POST") {
    return new Response("OK");
  }
  // Telegram sends the secret set with setWebhook (secret_token) in this header on every update; anything without it
  // did not come from Telegram
  if (env.TELEGRAM_WEBHOOK_SECRET && request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.TELEGRAM_WEBHOOK_SECRET) {
    return new Response("forbidden", { status: 403 });
  }
  let update;
  try {
    update = await request.json();
  } catch (e) {
    return new Response("OK");
  }
  const message = update && update.message;
  if (message && message.text === "/start") {
    try {
      await sendWelcomeMessage(env, message.chat.id, message.from);
    } catch (e) {   }
  } else if (message && message.write_access_allowed && message.write_access_allowed.from_request === true &&
             message.chat && message.chat.type === "private") {
    // the user tapped Allow in the app's "allow messages" window (requestWriteAccess): they opened the app from a link
    // and never pressed Start, so the welcome never reached them. Only this window counts (from_request), not the
    // permission given when the app opens from a link: that user already gets the welcome when the account is made
    try {
      await sendWelcomeMessage(env, message.chat.id, message.from);
    } catch (e) {   }
  } else if (message && typeof message.text === "string" && /^\/broadcast(@\w+)?$/i.test(message.text.trim()) &&
             message.chat && message.chat.id === ADMIN_TELEGRAM_ID && message.from && message.from.id === ADMIN_TELEGRAM_ID) {
    // the admin's /broadcast, a reply to the message to send to every user (anyone else's /broadcast is ignored)
    await handleBroadcastCommand(message, env);
  } else if (message && message.reply_to_message && message.chat && message.chat.id === ADMIN_TELEGRAM_ID &&
             message.from && message.from.id === ADMIN_TELEGRAM_ID) {
    // the admin's reply to the private copy of a withdraw request, with its TxID
    await handleWithdrawTxReply(message, env);
  }
  if (update && update.callback_query) {
    const cbq = update.callback_query;
    if (typeof cbq.data === "string" && cbq.data.startsWith("po_")) {
      await handlePromoCallback(cbq, env);
    } else {
      await handleWithdrawCallback(cbq, env);
    }
  }
  return new Response("OK");
}
async function sendMessage(env, chatId, payload) {
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, ...payload })
  });
  return res.json().catch(() => null);
}
async function sendPhoto(env, chatId, payload) {
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendPhoto`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, ...payload })
  });
  return res.json().catch(() => null);
}

// Welcome message (/start), in English; from: the Telegram user who sent /start. The caption is plain text, so a name
// shows exactly as it is
async function sendWelcomeMessage(env, chatId, from) {
  const name = Array.from(String((from && from.first_name) || "").trim()).slice(0, 32).join("").trim();
  await sendPhoto(env, chatId, {
    photo: WELCOME_PHOTO_URL,
    caption:
      `🐾 ${name ? `Welcome, ${name}!` : "Welcome to MinerXRealm!"}\n\n` +
      `⛏️ Mine Coins every 10 minutes\n` +
      `🐻 Collect pets that mine for you\n` +
      `🎁 Daily rewards, tasks & friend bonuses\n` +
      `💎 Convert to Gram and withdraw to your wallet\n\n` +
      `👇 Tap Open App to start`,
    reply_markup: {
      inline_keyboard: [
        [
          { text: "🎮 Open App", web_app: { url: WEBAPP_URL } }
        ],
        [
          { text: "💰 Payouts", url: PAYOUTS_CHANNEL_URL },
          { text: "🎧 Support", url: `https://t.me/${SUPPORT_USERNAME}` }
        ],
        [
          { text: "📺 Channel", url: NEWS_CHANNEL_URL }
        ]
      ]
    }
  });
}
async function editMessage(env, chatId, messageId, payload) {
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/editMessageText`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, message_id: messageId, ...payload })
  });
  return res.json().catch(() => null);
}
async function answerCallbackQuery(env, callbackQueryId, text) {
  await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/answerCallbackQuery`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ callback_query_id: callbackQueryId, text })
  }).catch(() => {});
}

// Withdraw message builder
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function withdrawNameLine(w) {
  return w.rawUsername
    ? `@${escapeHtml(w.rawUsername)}`
    : (w.firstName ? escapeHtml(w.firstName) : `ID: ${w.telegramId}`);
}
// txHash is 64 lowercase hex characters (parseTxHash), so it needs no escaping
function txLinkHtml(txHash) {
  return `<a href="https://tonviewer.com/transaction/${txHash}">${txHash.slice(0, 8)}…${txHash.slice(-8)}</a>`;
}
// Withdraw posts: Telegram calls that end within WITHDRAW_TELEGRAM_TIMEOUT_MS, as "ok" (done), "failed" (Telegram
// answered that it was not done, with its reason) or "unknown" (no answer in time or the connection dropped: it may
// have been done)
const WITHDRAW_TELEGRAM_TIMEOUT_MS = 8000;
async function withdrawTelegramCall(env, method, payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), WITHDRAW_TELEGRAM_TIMEOUT_MS);
  try {
    const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    let data = null;
    try { data = await res.json(); } catch (e) {   }
    if (data && data.ok) return { state: "ok", result: data.result };
    if (data) return { state: "failed", data };
    return { state: "unknown", error: `HTTP ${res.status}` };
  } catch (e) {
    return { state: "unknown", error: e?.message || String(e) };
  } finally {
    clearTimeout(timer);
  }
}
// The admin's copy links its "Withdrawal #<id>" to the channel post (a t.me/c/ link, which opens for the channel's
// members), so a TxID reply still finds the post if its number was not saved on the request
const WITHDRAW_CHANNEL_LINK_ID = String(ADMIN_CHANNEL_ID).replace(/^-100/, "");
function withdrawChannelPostUrl(postId) {
  return `https://t.me/c/${WITHDRAW_CHANNEL_LINK_ID}/${postId}`;
}
function withdrawChannelPostFromMessage(message) {
  const prefix = `https://t.me/c/${WITHDRAW_CHANNEL_LINK_ID}/`;
  for (const entity of (message && message.entities) || []) {
    if (entity.type === "text_link" && typeof entity.url === "string" && entity.url.startsWith(prefix)) {
      const postId = Number(entity.url.slice(prefix.length));
      if (Number.isInteger(postId) && postId > 0) return postId;
    }
  }
  return null;
}
const WITHDRAW_POST_CLAIM_S = 30;
// tried twice, so a passing database error does not lose the number
async function saveWithdrawChannelPost(env, withdrawalId, postId) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      await env.DB.prepare("UPDATE withdrawals SET channel_message_id = ? WHERE id = ?").bind(postId, withdrawalId).run();
      return true;
    } catch (e) {
      console.error("withdraw channel post number save failed:", e?.message || e);
      if (attempt === 0) await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }
  return false;
}
// The post in the withdrawals channel: the success post with the TxID link once approved, or (only when the admin's
// copy could not be sent) the pending request with its address
function buildWithdrawText(status, w) {
  const title = status === "approved" ? "✅ Withdrawal Successful!" : "⏰ Pending Withdrawal";
  return (
    `${title}\n` +
    `👤 ${withdrawNameLine(w)}\n` +
    `🆔 <code>${w.telegramId}</code>\n` +
    `💵 Amount: ${formatWithdrawGram(w.netGram)} Gram\n\n` +
    (w.txHash ? `🔗 TxID:\n${txLinkHtml(w.txHash)}` : `📍 Address:\n<code>${escapeHtml(w.address)}</code>`)
  );
}
// The admin's private copy of a request; its first line carries "Withdrawal #<id>", which tells a TxID reply which
// request it is for
function buildAdminWithdrawText(status, withdrawalId, w) {
  const name = w.channelPostId
    ? `<a href="${withdrawChannelPostUrl(w.channelPostId)}">Withdrawal #${withdrawalId}</a>`
    : `Withdrawal #${withdrawalId}`;
  const title = status === "approved"
    ? `✅ ${name} Approved`
    : status === "rejected"
    ? `❌ ${name} Rejected`
    : status === "sending"
    ? `⏳ ${name} Sending`
    : `🆕 ${name}`;
  const footer = status === "approved"
    ? "\n↩️ Reply with a new TxID to correct it"
    : status === "rejected" || status === "sending" ? "" : "\n↩️ Reply with the TxID to approve\n↩️ Reply with reject to reject";
  return (
    `${title}\n` +
    `👤 ${withdrawNameLine(w)}\n` +
    `🆔 <code>${w.telegramId}</code>\n` +
    `💵 Amount: ${formatWithdrawGram(w.netGram)} Gram\n\n` +
    `📍 Address:\n<code>${escapeHtml(w.address)}</code>` +
    // while pending: who the account is (withdrawAdminInfo), already HTML
    (w.info ? `\n\n${w.info}` : "") +
    (w.txHash ? `\n🔗 TxID:\n${txLinkHtml(w.txHash)}` : "") +
    // after a send by the Accept button: the bot wallet's balance (read before sending, minus the amount; the network
    // fee is not taken off, so it is about), in Gram with 2 decimals, rounded down
    (w.walletNano != null ? `\n💼 Bot wallet: ≈ ${formatNanoGram2(w.walletNano)} Gram` : "") +
    (w.reason ? `\n📝 Reason: ${escapeHtml(w.reason)}` : "") +
    // a line from the Accept button (asking to confirm, sending, or why it was not sent), already HTML
    (w.note ? `\n\n${w.note}` : "") +
    footer
  );
}
function withdrawRowArgs(row, txHash) {
  return {
    telegramId: row.telegram_id,
    rawUsername: row.raw_username,
    firstName: row.first_name,
    netGram: row.net_gram,
    address: row.address,
    txHash: txHash || null,
    channelPostId: row.channel_message_id > 0 ? row.channel_message_id : null
  };
}
const WITHDRAW_APPROVED_KEYBOARD = {
  inline_keyboard: [
    [{ text: "🎮 PLAY GAME 🕹️", url: PLAY_GAME_URL }],
    [{ text: "📢 News Channel 📢", url: NEWS_CHANNEL_URL }]
  ]
};
const WITHDRAW_REJECTED_DM =
  `❌ Withdrawal Rejected\n\nYour withdrawal request could not be processed. Please try again later.\n\nYour balance has been refunded.`;
const WITHDRAW_REJECT_REASON_MAX = 200;
// The user's message for a reject; sent as plain text, so the admin's reason shows exactly as written
function withdrawRejectedDm(reason) {
  return reason
    ? `❌ Withdrawal Rejected\n\nYour withdrawal request could not be processed.\n\n📝 Reason: ${reason}\n\nYour balance has been refunded.`
    : WITHDRAW_REJECTED_DM;
}

// The transaction hash as 64 lowercase hex characters, from what the admin sent: the hash itself (hex, base64 or
// base64url) or an explorer link ending in it (Tonviewer, Tonscan...); null for anything else
function parseTxHash(text) {
  let s = String(text || "").trim();
  if (/^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+\//i.test(s)) {
    const segments = s.split(/[?#]/)[0].split("/").filter(Boolean);
    s = segments.length ? segments[segments.length - 1] : "";
    try { s = decodeURIComponent(s); } catch (e) { return null; }
  }
  if (/^[0-9a-f]{64}$/i.test(s)) return s.toLowerCase();
  if (!/^[A-Za-z0-9+/_-]{43}=?$/.test(s)) return null;
  let bytes;
  try {
    bytes = atob(s.replace(/-/g, "+").replace(/_/g, "/").replace(/=$/, "") + "=");
  } catch (e) {
    return null;
  }
  if (bytes.length !== 32) return null;
  return Array.from(bytes, (c) => c.charCodeAt(0).toString(16).padStart(2, "0")).join("");
}

// Withdraw approve / reject: the admin replies to the private copy of a request with its TxID, or with "reject".
// A pending request is approved / rejected with one guarded write, so it is approved, refunded and announced once
// however often the reply arrives; replying with a TxID again to an approved one only puts the new TxID in the posts,
// with no second message to the user. The approval publishes the success post in the channel (a new post); a reject
// posts nothing there, and a request that went to the channel is left for the admin to delete
async function handleWithdrawTxReply(message, env) {
  const replied = message.reply_to_message;
  const botId = Number(String(env.BOT_TOKEN || "").split(":")[0]);
  if (!replied.from || replied.from.id !== botId || typeof replied.text !== "string") return;
  const answer = (text) => sendMessage(env, ADMIN_TELEGRAM_ID, {
    text,
    reply_parameters: { message_id: message.message_id }
  }).catch(() => null);
  // a reply to the question the Reject button asks: the whole reply is the reason
  const reasonMatch = replied.text.match(WITHDRAW_REASON_PROMPT_PATTERN);
  if (reasonMatch) {
    await handleWithdrawReasonReply(message, env, Number(reasonMatch[1]), answer);
    return;
  }
  const promoReasonMatch = replied.text.match(PROMO_REASON_PROMPT_PATTERN);
  if (promoReasonMatch) {
    await handlePromoReasonReply(message, env, Number(promoReasonMatch[1]), answer);
    return;
  }
  const idMatch = replied.text.match(/^[^\n]*Withdrawal #(\d+)/);
  if (!idMatch) return;
  const withdrawalId = Number(idMatch[1]);
  // "reject", optionally followed by a reason (after a space or a new line) that the user is shown
  const rejectMatch = typeof message.text === "string" ? message.text.trim().match(/^reject(?:\s+([\s\S]*))?$/i) : null;
  if (rejectMatch) {
    const reason = Array.from((rejectMatch[1] || "").trim()).slice(0, WITHDRAW_REJECT_REASON_MAX).join("").trim() || null;
    try {
      const w = await rejectWithdrawal(env, withdrawalId);
      if (!w) {
        const current = await env.DB.prepare("SELECT status FROM withdrawals WHERE id = ?").bind(withdrawalId).first();
        await answer(withdrawNotPendingText(current));
        return;
      }
      await Promise.all([
        editMessage(env, ADMIN_TELEGRAM_ID, replied.message_id, {
          text: buildAdminWithdrawText("rejected", withdrawalId, { ...withdrawRowArgs(w), reason }),
          parse_mode: "HTML",
          link_preview_options: { is_disabled: true }
        }).catch(() => null),
        sendMessage(env, w.telegram_id, { text: withdrawRejectedDm(reason) }).catch(() => null)
      ]);
    } catch (e) {
      console.error("withdraw reject failed:", e?.message || e);
      await answer("⚠️ Something went wrong, try again.");
    }
    return;
  }
  const txHash = parseTxHash(message.text);
  if (!txHash) {
    await answer("⚠️ Invalid reply. Send the transaction hash, its Tonviewer / Tonscan link, or reject.");
    return;
  }
  await approveWithdrawalWithTx(env, withdrawalId, txHash, {
    fromStatus: "pending",
    adminMessage: replied,
    answer
  });
}

// Approves a request with its TxID: the request (from fromStatus: "pending" for a TxID reply, "sending" for the Accept
// button) becomes approved once, the channel gets the success post, the admin's copy shows the TxID and the user is
// told once. A request already approved only gets the new TxID in the posts. answer(text) tells the admin
async function approveWithdrawalWithTx(env, withdrawalId, txHash, { fromStatus, adminMessage = null, answer, walletNano = null }) {
  try {
    const approvedResult = await env.DB.prepare(
      "UPDATE withdrawals SET status = 'approved', resolved_at = ? WHERE id = ? AND status = ? RETURNING *"
    ).bind(Date.now(), withdrawalId, fromStatus).all();
    const justApproved = approvedResult.results && approvedResult.results[0];
    const w = justApproved || await env.DB.prepare("SELECT * FROM withdrawals WHERE id = ?").bind(withdrawalId).first();
    if (!w) {
      await answer("⚠️ Withdrawal not found.");
      return;
    }
    if (w.status !== "approved") {
      await answer(w.status === "sending" ? WITHDRAW_SENDING_TEXT : "⚠️ This withdrawal was rejected.");
      return;
    }
    const args = withdrawRowArgs(w, txHash);
    const noPreview = { is_disabled: true };
    // the channel: a post that exists is updated (a request that went to the channel, an old pending post, or a TxID
    // corrected later); otherwise the success post is published now, as a new post. Its number is on the request, or
    // in the link of the admin's copy when it could not be saved there (a negative number there is a claim, below)
    const savedPostId = w.channel_message_id > 0 ? w.channel_message_id : null;
    let postId = savedPostId || withdrawChannelPostFromMessage(adminMessage);
    let channelProblem = null;
    const postPayload = {
      chat_id: ADMIN_CHANNEL_ID,
      text: buildWithdrawText("approved", args),
      parse_mode: "HTML",
      link_preview_options: noPreview,
      reply_markup: WITHDRAW_APPROVED_KEYBOARD
    };
    if (postId) {
      if (!savedPostId) await saveWithdrawChannelPost(env, withdrawalId, postId);
      const edited = await withdrawTelegramCall(env, "editMessageText", { ...postPayload, message_id: postId });
      // "message is not modified" is the same TxID sent again, nothing to report
      if (edited.state === "failed" && !/not modified/i.test(edited.data.description || "")) {
        channelProblem = `⚠️ Approved, but the channel post could not be updated: ${edited.data.description || "error " + edited.data.error_code}\n↩️ Reply with the TxID again to retry`;
      } else if (edited.state === "unknown") {
        channelProblem = "⚠️ Approved, but Telegram did not confirm the channel post update\n↩️ Reply with the TxID again to retry";
      }
    } else {
      // only one reply publishes: it first claims the request by writing minus the current second as its post number,
      // so a second reply arriving at the same moment does not publish a second post. A claim older than
      // WITHDRAW_POST_CLAIM_S (a reply that never finished) can be taken over
      const claimMark = -Math.floor(Date.now() / 1000);
      const claim = await env.DB.prepare(
        `UPDATE withdrawals SET channel_message_id = ?
         WHERE id = ? AND (channel_message_id IS NULL OR channel_message_id = 0 OR (channel_message_id < 0 AND channel_message_id > ?))`
      ).bind(claimMark, withdrawalId, claimMark + WITHDRAW_POST_CLAIM_S).run();
      if (!claim.meta || claim.meta.changes !== 1) {
        channelProblem = "⏳ The channel post is being published by another reply right now\n🔎 Check the channel in a moment";
      } else {
        const posted = await withdrawTelegramCall(env, "sendMessage", postPayload);
        if (posted.state === "ok") {
          postId = posted.result.message_id;
          if (!(await saveWithdrawChannelPost(env, withdrawalId, postId))) {
            console.error("withdraw success post number not saved:", withdrawalId, postId);
          }
        } else {
          // nothing known to be in the channel: the claim is released, so the next reply can publish it
          await env.DB.prepare("UPDATE withdrawals SET channel_message_id = NULL WHERE id = ? AND channel_message_id = ?")
            .bind(withdrawalId, claimMark).run().catch((e) => console.error("withdraw post claim release failed:", e?.message || e));
          channelProblem = posted.state === "failed"
            ? `⚠️ Approved, but the channel post could not be published: ${posted.data.description || "error " + posted.data.error_code}\n↩️ Reply with the TxID again to publish it`
            // it may have been published: posting again on its own could show it twice
            : "⚠️ Approved, but Telegram did not confirm the channel post\n🔎 Check the channel: if it is not there, reply with the TxID again";
        }
      }
    }
    args.channelPostId = postId || null;
    // the admin's copy: the message replied to, or the one the Accept button is on
    const adminMessageId = adminMessage ? adminMessage.message_id : w.admin_message_id;
    // the account's lines (withdrawAdminInfo) stay on the approved copy too, read now; null (not shown) if they fail
    const info = adminMessageId ? await withdrawAdminInfo(env, w.telegram_id) : null;
    const jobs = adminMessageId ? [
      editMessage(env, ADMIN_TELEGRAM_ID, adminMessageId, {
        text: buildAdminWithdrawText("approved", withdrawalId, { ...args, walletNano, info }),
        parse_mode: "HTML",
        link_preview_options: noPreview
      })
    ] : [];
    if (justApproved) {
      jobs.push(sendMessage(env, w.telegram_id, {
        text:
          `✅ Withdrawal Successful\n\nYour withdrawal of ${formatWithdrawGram(w.net_gram)} Gram has been sent to your wallet.\n\n` +
          `🔗 TxID: ${txLinkHtml(txHash)}`,
        parse_mode: "HTML",
        link_preview_options: noPreview
      }));
    }
    const results = await Promise.all(jobs.map((job) => job.catch((e) => ({ ok: false, description: e?.message || String(e) }))));
    // "message is not modified" is the same TxID sent again, nothing to report
    const failed = results.filter((r) => !r || (!r.ok && !/not modified/i.test(r.description || "")));
    if (failed.length) console.error("withdraw approve posts failed:", JSON.stringify(failed));
    if (channelProblem) {
      console.error("withdraw channel post problem:", withdrawalId, channelProblem);
      await answer(channelProblem);
    }
  } catch (e) {
    console.error("withdraw approve failed:", e?.message || e);
    await answer("⚠️ Something went wrong, try again.");
  }
}

// Status change + refund in one batch: changes() is the row count of the status change just before it, so a request
// already processed is neither changed nor refunded again; returns the request row, or null when it was not pending
async function rejectWithdrawal(env, withdrawalId) {
  const [statusResult] = await env.DB.batch([
    env.DB.prepare(
      "UPDATE withdrawals SET status = 'rejected', resolved_at = ? WHERE id = ? AND status = 'pending' RETURNING *"
    ).bind(Date.now(), withdrawalId),
    env.DB.prepare(
      `UPDATE users SET gram = gram + (SELECT amount_gram FROM withdrawals WHERE id = ?)
       WHERE telegram_id = (SELECT telegram_id FROM withdrawals WHERE id = ?) AND changes() = 1`
    ).bind(withdrawalId, withdrawalId)
  ]);
  return (statusResult.results && statusResult.results[0]) || null;
}

// ===== Withdraw Accept button: sends the request from the bot wallet (WITHDRAW_WALLET_MNEMONIC) =====
// Requests up to WITHDRAW_AUTO_MAX_GRAM get ✅ Accept and ❌ Reject on the admin's copy (bigger ones only Reject; they
// are paid by hand with a TxID reply, as before). Accept asks to confirm; Yes moves the request to "sending" (so a
// TxID reply or a reject cannot touch it meanwhile) and queues it in WithdrawSender, which sends one request at a time:
// exactly net_gram Gram, non-bounceable, comment WITHDRAW_AUTO_COMMENT, the network fee paid by the bot wallet on top.
// It then looks for the transaction on the chain: found → approved as with a TxID reply; surely not sent → back to
// pending with the reason (Accept can be pressed again); the result could not be learned → back to pending with
// Accept turned off, so it is never sent twice, and the admin checks the wallet
const WITHDRAW_AUTO_MAX_GRAM = 1;
const WITHDRAW_AUTO_COMMENT = "MinerXRealm";
// kept in the bot wallet above the amount, for the network fee (about 0.003 Gram)
const WITHDRAW_AUTO_FEE_RESERVE_NANO = 10000000n;
// the signed transfer is valid this long; after it (plus the margin below) it can no longer be sent. Meanwhile the
// wallet is checked every WITHDRAW_AUTO_POLL_MS (about 9 checks when it is not found, 1 or 2 when it is)
const WITHDRAW_AUTO_VALID_S = 30;
const WITHDRAW_AUTO_SETTLE_S = 15;
const WITHDRAW_AUTO_POLL_MS = 5000;
const TONCENTER_API_URL = "https://toncenter.com/api/v2";
const TONCENTER_TIMEOUT_MS = 10000;
// wallet v5r1 (W5) on mainnet, workchain 0, subwallet 0: its wallet id, and its code cell's hash and depth (only these
// two enter the address)
const W5R1_WALLET_ID = 2147483409;
const W5R1_CODE_HASH = "20834b7b72b112147e1b2fb457b84e74d1a30f04f737d4f62a668e9552d2b72f";
const W5R1_CODE_DEPTH = 6;
const WITHDRAW_REASON_PROMPT_PATTERN = /^✍️ Reply with the reason to reject Withdrawal #(\d+)/;
const WITHDRAW_SENDING_TEXT = "⏳ This withdrawal is being sent by the Accept button right now. Wait for the result.";

function withdrawNotPendingText(row) {
  return !row ? "⚠️ Withdrawal not found."
    : row.status === "approved" ? "⚠️ This withdrawal was already approved, it can't be rejected."
    : row.status === "sending" ? WITHDRAW_SENDING_TEXT
    : "⚠️ This withdrawal was already rejected.";
}
function withdrawCanAutoSend(row) {
  return Math.round(Number(row.net_gram) * 100) <= Math.round(WITHDRAW_AUTO_MAX_GRAM * 100) && !row.auto_send;
}
// The admin's copy of a pending request: Accept (when it can be sent from the bot wallet) and Reject
function withdrawAdminKeyboard(row) {
  const reject = { text: "❌ Reject", callback_data: `wd_rj_${row.id}` };
  return withdrawCanAutoSend(row)
    ? { inline_keyboard: [[{ text: "✅ Accept", callback_data: `wd_ac_${row.id}` }, reject]] }
    : { inline_keyboard: [[reject]] };
}
// Puts the admin's copy in the given state (note: an HTML line above the footer); keyboard null removes the buttons.
// A pending copy shows the account's lines again (withdrawAdminInfo), read fresh
async function editWithdrawAdminCopy(env, messageId, status, row, note, keyboard) {
  if (!messageId) return null;
  const info = status === "pending" ? await withdrawAdminInfo(env, row.telegram_id) : null;
  const payload = {
    text: buildAdminWithdrawText(status, row.id, { ...withdrawRowArgs(row), reason: row.reason || null, note, info }),
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true }
  };
  if (keyboard) payload.reply_markup = keyboard;
  return editMessage(env, ADMIN_TELEGRAM_ID, messageId, payload).catch(() => null);
}
function withdrawAdminNotice(env, row, text) {
  const payload = { text };
  if (row.admin_message_id) payload.reply_parameters = { message_id: row.admin_message_id, allow_sending_without_reply: true };
  return sendMessage(env, ADMIN_TELEGRAM_ID, payload).catch(() => null);
}

// The buttons on the admin's copy: wd_ac (Accept) asks to confirm, wd_yes sends, wd_back returns, wd_rj (Reject)
// asks for the reason
async function handleWithdrawAutoCallback(cbq, env, action, withdrawalId) {
  const messageId = cbq.message && cbq.message.message_id;
  try {
    let row = await env.DB.prepare("SELECT * FROM withdrawals WHERE id = ?").bind(withdrawalId).first();
    if (!row) {
      await answerCallbackQuery(env, cbq.id, "⚠️ Withdrawal not found");
      return;
    }
    if (messageId && row.admin_message_id !== messageId) {
      await env.DB.prepare("UPDATE withdrawals SET admin_message_id = ? WHERE id = ?").bind(messageId, withdrawalId).run();
      row = { ...row, admin_message_id: messageId };
    }
    if (row.status !== "pending") {
      await answerCallbackQuery(env, cbq.id, row.status === "sending" ? "⏳ Being sent right now"
        : row.status === "approved" ? "⚠️ Already approved" : "⚠️ Already rejected");
      if (row.status !== "sending") {
        await withdrawTelegramCall(env, "editMessageReplyMarkup", {
          chat_id: ADMIN_TELEGRAM_ID, message_id: messageId, reply_markup: { inline_keyboard: [] }
        });
      }
      return;
    }
    const amount = formatWithdrawGram(row.net_gram);
    if (action === "rj") {
      await sendMessage(env, ADMIN_TELEGRAM_ID, {
        text: `✍️ Reply with the reason to reject Withdrawal #${withdrawalId}\n\n💵 ${amount} Gram · 🆔 ${row.telegram_id}\nThe user gets the reason and the refund.`,
        reply_parameters: { message_id: messageId, allow_sending_without_reply: true },
        reply_markup: { force_reply: true, input_field_placeholder: "Reason" }
      });
      await answerCallbackQuery(env, cbq.id, "✍️ Write the reason");
      return;
    }
    if (action === "back") {
      await editWithdrawAdminCopy(env, messageId, "pending", row, null, withdrawAdminKeyboard(row));
      await answerCallbackQuery(env, cbq.id, "");
      return;
    }
    if (!withdrawCanAutoSend(row)) {
      await editWithdrawAdminCopy(env, messageId, "pending", row, null, withdrawAdminKeyboard(row));
      await answerCallbackQuery(env, cbq.id, "⚠️ Send this one yourself and reply with the TxID");
      return;
    }
    if (action === "ac") {
      await editWithdrawAdminCopy(env, messageId, "pending", row, `❓ <b>Send ${amount} Gram?</b>`, {
        inline_keyboard: [[
          { text: "✅ Yes", callback_data: `wd_yes_${withdrawalId}` },
          { text: "↩️ Back", callback_data: `wd_back_${withdrawalId}` }
        ]]
      });
      await answerCallbackQuery(env, cbq.id, "");
      return;
    }
    // Yes. The webhook secret proves the button press came from Telegram: without it nothing is sent
    const missing = ["TELEGRAM_WEBHOOK_SECRET", "WITHDRAW_WALLET_MNEMONIC", "WITHDRAW_WALLET_ADDRESS"].filter((k) => !env[k]);
    if (missing.length) {
      await editWithdrawAdminCopy(env, messageId, "pending", row,
        `⚠️ Not sent: ${escapeHtml(missing.join(", "))} missing in Cloudflare`, withdrawAdminKeyboard(row));
      await answerCallbackQuery(env, cbq.id, "⚠️ Not sent: wallet settings missing");
      return;
    }
    const claimed = await env.DB.prepare(
      `UPDATE withdrawals SET status = 'sending'
       WHERE id = ? AND status = 'pending' AND auto_send IS NULL AND ROUND(net_gram * 100) <= ? RETURNING *`
    ).bind(withdrawalId, Math.round(WITHDRAW_AUTO_MAX_GRAM * 100)).all();
    const sending = claimed.results && claimed.results[0];
    if (!sending) {
      await answerCallbackQuery(env, cbq.id, "⚠️ Already processed");
      return;
    }
    await editWithdrawAdminCopy(env, messageId, "sending", sending, `⏳ Sending ${amount} Gram…`, null);
    let queued = false;
    try {
      const stub = env.WITHDRAW_SENDER.get(env.WITHDRAW_SENDER.idFromName("main"));
      const res = await stub.fetch("https://do/enqueue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: withdrawalId })
      });
      queued = res.ok;
    } catch (e) {
      console.error("withdraw queue failed:", e?.message || e);
    }
    if (!queued) {
      // nothing was signed or sent: back to pending
      await env.DB.prepare("UPDATE withdrawals SET status = 'pending' WHERE id = ? AND status = 'sending'").bind(withdrawalId).run();
      await editWithdrawAdminCopy(env, messageId, "pending", row,
        "⚠️ Not sent: the send could not start. Press Accept to try again", withdrawAdminKeyboard(row));
      await answerCallbackQuery(env, cbq.id, "⚠️ Not sent, try again");
      return;
    }
    await answerCallbackQuery(env, cbq.id, "⏳ Sending…");
  } catch (e) {
    console.error("withdraw button failed:", e?.message || e);
    await answerCallbackQuery(env, cbq.id, "⚠️ Something went wrong");
  }
}

// The admin's reply to the Reject button's question: rejects with that reason (refund + message to the user)
async function handleWithdrawReasonReply(message, env, withdrawalId, answer) {
  const reason = typeof message.text === "string"
    ? Array.from(message.text.trim()).slice(0, WITHDRAW_REJECT_REASON_MAX).join("").trim()
    : "";
  if (!reason) {
    await answer("⚠️ Send the reason as text, as a reply to the question.");
    return;
  }
  try {
    const w = await rejectWithdrawal(env, withdrawalId);
    if (!w) {
      const current = await env.DB.prepare("SELECT status FROM withdrawals WHERE id = ?").bind(withdrawalId).first();
      await answer(withdrawNotPendingText(current));
      return;
    }
    await Promise.all([
      editWithdrawAdminCopy(env, w.admin_message_id, "rejected", { ...w, reason }, null, null),
      sendMessage(env, w.telegram_id, { text: withdrawRejectedDm(reason) }).catch(() => null)
    ]);
    await answer(`❌ Withdrawal #${withdrawalId} rejected. The user got the reason and the refund.`);
  } catch (e) {
    console.error("withdraw reason reject failed:", e?.message || e);
    await answer("⚠️ Something went wrong, try again.");
  }
}

// --- TON: cells, addresses and the W5 transfer (built here, without libraries) ---
function tonBuilder() {
  const bits = [];
  const refs = [];
  const b = {
    uint(value, n) {
      const v = BigInt(value);
      for (let i = n - 1; i >= 0; i--) bits.push(Number((v >> BigInt(i)) & 1n));
      return b;
    },
    bytes(u8) {
      for (const x of u8) b.uint(x, 8);
      return b;
    },
    // VarUInteger 16 (Grams)
    coins(value) {
      const v = BigInt(value);
      let len = 0;
      while ((v >> BigInt(8 * len)) > 0n) len++;
      b.uint(len, 4);
      if (len) b.uint(v, 8 * len);
      return b;
    },
    // MsgAddressInt addr_std, no anycast
    address(a) {
      return b.uint(2, 2).uint(0, 1).uint(BigInt.asUintN(8, BigInt(a.wc)), 8).bytes(a.hash);
    },
    ref(cell) {
      refs.push(cell);
      return b;
    },
    // another cell's bits and refs, appended
    append(cell) {
      bits.push(...cell.bits);
      refs.push(...cell.refs);
      return b;
    },
    end() {
      if (bits.length > 1023 || refs.length > 4) throw new Error("cell overflow");
      return { bits, refs };
    }
  };
  return b;
}
function tonCellData(cell) {
  const n = cell.bits.length;
  const out = new Uint8Array(Math.ceil(n / 8));
  cell.bits.forEach((bit, i) => { if (bit) out[i >> 3] |= 0x80 >> (i & 7); });
  if (n % 8) out[n >> 3] |= 0x80 >> (n % 8);
  return out;
}
function concatBytes(parts) {
  const out = new Uint8Array(parts.reduce((sum, p) => sum + p.length, 0));
  let offset = 0;
  for (const p of parts) { out.set(p, offset); offset += p.length; }
  return out;
}
function hexToBytes(hex) {
  return Uint8Array.from(hex.match(/../g).map((h) => parseInt(h, 16)));
}
function bytesToHex(u8) {
  return Array.from(u8, (x) => x.toString(16).padStart(2, "0")).join("");
}
// The cell's representation hash (ordinary cells); a cell given only as { hash, depth } is used as is
async function tonCellHash(cell) {
  if (cell.hash) return cell.hash;
  let depth = 0;
  for (const r of cell.refs) {
    await tonCellHash(r);
    depth = Math.max(depth, r.depth + 1);
  }
  const n = cell.bits.length;
  const repr = concatBytes([
    Uint8Array.from([cell.refs.length, Math.floor(n / 8) + Math.ceil(n / 8)]),
    tonCellData(cell),
    ...cell.refs.map((r) => Uint8Array.from([r.depth >> 8, r.depth & 255])),
    ...cell.refs.map((r) => r.hash)
  ]);
  cell.depth = depth;
  cell.hash = new Uint8Array(await crypto.subtle.digest("SHA-256", repr));
  return cell.hash;
}
function crc32c(bytes) {
  let crc = 0xffffffff;
  for (const x of bytes) {
    crc ^= x;
    for (let k = 0; k < 8; k++) crc = crc & 1 ? (crc >>> 1) ^ 0x82f63b78 : crc >>> 1;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
// Bag of cells with one root and a CRC32C, as base64
async function tonBocBase64(root) {
  await tonCellHash(root);
  const order = [];
  const seen = new Set();
  const visit = (cell) => {
    const key = bytesToHex(cell.hash);
    if (seen.has(key)) return;
    seen.add(key);
    cell.refs.forEach(visit);
    order.push(cell);
  };
  visit(root);
  order.reverse(); // the root first, every cell before the cells it refers to
  const index = new Map(order.map((cell, i) => [bytesToHex(cell.hash), i]));
  const byteLen = (v) => { let n = 1; while (v >= 256 ** n) n++; return n; };
  const sizeBytes = byteLen(order.length);
  const num = (v, n) => Array.from({ length: n }, (_, i) => Number((BigInt(v) >> BigInt(8 * (n - 1 - i))) & 255n));
  const cellsData = concatBytes(order.map((cell) => {
    const n = cell.bits.length;
    return concatBytes([
      Uint8Array.from([cell.refs.length, Math.floor(n / 8) + Math.ceil(n / 8)]),
      tonCellData(cell),
      Uint8Array.from(cell.refs.flatMap((r) => num(index.get(bytesToHex(r.hash)), sizeBytes)))
    ]);
  }));
  const offBytes = byteLen(cellsData.length);
  const head = concatBytes([
    Uint8Array.from([0xb5, 0xee, 0x9c, 0x72, 0x40 | sizeBytes, offBytes]),
    Uint8Array.from([...num(order.length, sizeBytes), ...num(1, sizeBytes), ...num(0, sizeBytes)]),
    Uint8Array.from([...num(cellsData.length, offBytes), ...num(0, sizeBytes)]),
    cellsData
  ]);
  const crc = crc32c(head);
  const boc = concatBytes([head, Uint8Array.from([crc & 255, (crc >>> 8) & 255, (crc >>> 16) & 255, crc >>> 24])]);
  let bin = "";
  for (const x of boc) bin += String.fromCharCode(x);
  return btoa(bin);
}
function crc16(bytes) {
  let crc = 0;
  for (const x of bytes) {
    crc ^= x << 8;
    for (let k = 0; k < 8; k++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc;
}
// A TON address on workchain 0 or -1 (user-friendly, with its checksum, or raw "0:<hex>") → { wc, hash }, or null
function parseTonAddress(text) {
  const s = String(text || "").trim();
  const raw = s.match(/^(0|-1):([0-9a-fA-F]{64})$/);
  if (raw) return { wc: Number(raw[1]), hash: hexToBytes(raw[2].toLowerCase()) };
  if (!/^[A-Za-z0-9+/_-]{48}$/.test(s)) return null;
  let bin;
  try {
    bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  } catch (e) {
    return null;
  }
  const b = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  if (b.length !== 36 || ((b[0] & 0x7f) !== 0x11 && (b[0] & 0x7f) !== 0x51)) return null;
  if (crc16(b.subarray(0, 34)) !== ((b[34] << 8) | b[35])) return null;
  if (b[1] !== 0 && b[1] !== 0xff) return null;
  return { wc: b[1] === 0xff ? -1 : 0, hash: b.slice(2, 34) };
}
function sameTonAddress(a, b) {
  return !!a && !!b && a.wc === b.wc && bytesToHex(a.hash) === bytesToHex(b.hash);
}
async function hmacSha512(key, data) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-512" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, data));
}
// The bot wallet's keys from its words: BIP-39 seed, then SLIP-0010 ed25519 m/44'/607'/0' (Tonkeeper multichain).
// Kept in memory while this instance lives, so the next send does not spend CPU on them again
let withdrawKeysMemo = { words: null, keys: null };
async function withdrawWalletKeys(env) {
  const words = String(env.WITHDRAW_WALLET_MNEMONIC || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length !== 12 && words.length !== 24) throw new Error("the wallet words must be 12 or 24 words");
  const phrase = words.join(" ");
  if (withdrawKeysMemo.words === phrase) return withdrawKeysMemo.keys;
  const enc = new TextEncoder();
  const password = await crypto.subtle.importKey("raw", enc.encode(phrase.normalize("NFKD")), "PBKDF2", false, ["deriveBits"]);
  const seed = new Uint8Array(await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-512", salt: enc.encode("mnemonic"), iterations: 2048 }, password, 512
  ));
  let node = await hmacSha512(enc.encode("ed25519 seed"), seed);
  for (const index of [44, 607, 0]) {
    const data = new Uint8Array(37);
    data.set(node.subarray(0, 32), 1);
    new DataView(data.buffer).setUint32(33, (index | 0x80000000) >>> 0);
    node = await hmacSha512(node.slice(32), data);
  }
  const pkcs8 = concatBytes([hexToBytes("302e020100300506032b657004220420"), node.subarray(0, 32)]);
  const privateKey = await crypto.subtle.importKey("pkcs8", pkcs8, { name: "Ed25519" }, true, ["sign"]);
  const jwk = await crypto.subtle.exportKey("jwk", privateKey);
  const publicKey = Uint8Array.from(atob(jwk.x.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  withdrawKeysMemo = { words: phrase, keys: { privateKey, publicKey } };
  return withdrawKeysMemo.keys;
}
// The W5 (v5r1) wallet address of this public key
async function w5r1Address(publicKey) {
  const data = tonBuilder().uint(1, 1).uint(0, 32).uint(W5R1_WALLET_ID, 32).bytes(publicKey).uint(0, 1).end();
  const code = { hash: hexToBytes(W5R1_CODE_HASH), depth: W5R1_CODE_DEPTH };
  // StateInit: no split_depth, no special, code, data, no library
  const stateInit = tonBuilder().uint(0, 1).uint(0, 1).uint(1, 1).uint(1, 1).uint(0, 1).ref(code).ref(data).end();
  return { wc: 0, hash: await tonCellHash(stateInit) };
}
// The signed external message (BOC, base64) that makes the W5 wallet send nano to dest, non-bounceable, with the comment;
// send mode 3 (the fee paid on top, errors ignored as W5 requires for signed messages)
async function buildW5Transfer(keys, wallet, seqno, validUntil, dest, nano, comment) {
  const message = tonBuilder()
    .uint(0, 1)                  // int_msg_info
    .uint(1, 1)                  // ihr_disabled
    .uint(0, 1)                  // bounce: no, the money stays even in a wallet that was never used
    .uint(0, 1)                  // bounced
    .uint(0, 2)                  // src: addr_none (the wallet's own)
    .address(dest)
    .coins(nano)
    .uint(0, 1)                  // no other currencies
    .coins(0).coins(0)           // ihr_fee, fwd_fee
    .uint(0, 64).uint(0, 32)     // created_lt, created_at
    .uint(0, 1)                  // no init
    .uint(0, 1)                  // body here
    .uint(0, 32).bytes(new TextEncoder().encode(comment))
    .end();
  const outList = tonBuilder().ref({ bits: [], refs: [] }).uint(0x0ec3c86d, 32).uint(3, 8).ref(message).end();
  const signing = tonBuilder()
    .uint(0x7369676e, 32)        // auth_signed_external
    .uint(W5R1_WALLET_ID, 32)
    .uint(validUntil, 32)
    .uint(seqno, 32)
    .uint(1, 1).ref(outList)     // the actions
    .uint(0, 1)                  // no extended actions
    .end();
  const signature = new Uint8Array(await crypto.subtle.sign("Ed25519", keys.privateKey, await tonCellHash(signing)));
  const body = tonBuilder().append(signing).bytes(signature).end();
  const external = tonBuilder()
    .uint(2, 2)                  // ext_in_msg_info
    .uint(0, 2)                  // src: addr_none
    .address(wallet)
    .coins(0)                    // import_fee
    .uint(0, 1)                  // no init
    .uint(0, 1)                  // body here
    .append(body)
    .end();
  return tonBocBase64(external);
}

// toncenter (TONCENTER_API_KEY raises its limit); a rate limit is retried once. Returns result, throws on failure
async function toncenterCall(env, path, body) {
  for (let attempt = 0; ; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TONCENTER_TIMEOUT_MS);
    let res, data = null;
    try {
      const headers = { "Content-Type": "application/json" };
      if (env.TONCENTER_API_KEY) headers["X-API-Key"] = env.TONCENTER_API_KEY;
      res = await fetch(TONCENTER_API_URL + path, {
        method: body ? "POST" : "GET",
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal
      });
      try { data = await res.json(); } catch (e) {   }
    } finally {
      clearTimeout(timer);
    }
    if (res.status === 429 && attempt === 0) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      continue;
    }
    if (data && data.ok) return data.result;
    throw new Error((data && data.error) || `toncenter HTTP ${res.status}`);
  }
}
// The wallet's seqno (it goes up by one with every transfer the wallet sends)
async function readWalletSeqno(env, walletRaw) {
  const got = await toncenterCall(env, "/runGetMethod", { address: walletRaw, method: "seqno", stack: [] });
  const top = got && got.exit_code === 0 && got.stack && got.stack[0];
  if (!top || top[0] !== "num") throw new Error("the bot wallet's seqno could not be read");
  return Number(BigInt(top[1]));
}
function formatNanoGram2(nano) {
  const cents = BigInt(nano) / 10000000n;
  return (cents / 100n).toString() + "." + (cents % 100n).toString().padStart(2, "0");
}
function formatNanoGram(nano) {
  return (Number(nano) / 1e9).toFixed(3);
}
// Everything before sending: the words give WITHDRAW_WALLET_ADDRESS, the address is valid, the wallet is active with
// enough Gram; then the signed transfer. { ok: false, reason } means nothing was sent
async function prepareWithdrawAutoSend(env, row) {
  const fail = (reason) => ({ ok: false, reason });
  const dest = parseTonAddress(row.address);
  if (!dest || dest.wc !== 0) return fail("the address is not a valid TON address");
  let keys;
  try {
    keys = await withdrawWalletKeys(env);
  } catch (e) {
    return fail("WITHDRAW_WALLET_MNEMONIC is not valid (" + (e?.message || e) + ")");
  }
  const wallet = await w5r1Address(keys.publicKey);
  if (!sameTonAddress(wallet, parseTonAddress(env.WITHDRAW_WALLET_ADDRESS))) {
    return fail("Wallet not matched: the words do not give the address in WITHDRAW_WALLET_ADDRESS");
  }
  if (sameTonAddress(wallet, dest)) return fail("the address is the bot wallet itself");
  const units = Math.round(Number(row.net_gram) * 100);
  if (!(units > 0) || units > Math.round(WITHDRAW_AUTO_MAX_GRAM * 100)) return fail("the amount can't be sent automatically");
  const nano = BigInt(units) * 10000000n;
  const walletRaw = "0:" + bytesToHex(wallet.hash);
  let info, seqno, balance;
  try {
    info = await toncenterCall(env, "/getAddressInformation?address=" + encodeURIComponent(walletRaw));
    if (info.state !== "active") {
      return fail("the bot wallet is not active yet: send any small amount from it once in Tonkeeper");
    }
    balance = BigInt(info.balance || 0);
    if (balance < nano + WITHDRAW_AUTO_FEE_RESERVE_NANO) {
      return fail(`not enough Gram in the bot wallet (balance ${formatNanoGram(balance)} Gram)`);
    }
    seqno = await readWalletSeqno(env, walletRaw);
  } catch (e) {
    return fail("network error (" + (e?.message || e) + ")");
  }
  const validUntil = Math.floor(Date.now() / 1000) + WITHDRAW_AUTO_VALID_S;
  const boc = await buildW5Transfer(keys, wallet, seqno, validUntil, dest, nano, WITHDRAW_AUTO_COMMENT);
  return {
    ok: true,
    boc,
    attempt: { seqno, validUntil, nano: String(nano), wallet: walletRaw, startedAt: Date.now(), walletAfter: String(balance - nano) }
  };
}
// Our transfer in the bot wallet's latest transactions (going out to this address, this exact amount, after we
// started); its hash as 64 hex characters, or null. Throws when toncenter can't be read
async function findWithdrawAutoTx(env, attempt, address) {
  const dest = parseTonAddress(address);
  const txs = await toncenterCall(env,
    "/getTransactions?address=" + encodeURIComponent(attempt.wallet) + "&limit=10&archival=false");
  for (const tx of txs || []) {
    if (Number(tx.utime) * 1000 < attempt.startedAt - 60000) continue;
    for (const out of tx.out_msgs || []) {
      if (sameTonAddress(parseTonAddress(out.destination), dest) && String(out.value) === attempt.nano) {
        return parseTxHash(tx.transaction_id && tx.transaction_id.hash);
      }
    }
  }
  return null;
}
async function finishWithdrawAutoFailed(env, row, reason) {
  const res = await env.DB.prepare("UPDATE withdrawals SET status = 'pending' WHERE id = ? AND status = 'sending' RETURNING *")
    .bind(row.id).all();
  const w = (res.results && res.results[0]) || row;
  await editWithdrawAdminCopy(env, w.admin_message_id, "pending", w, `⚠️ Not sent: ${escapeHtml(reason)}`, withdrawAdminKeyboard(w));
  await withdrawAdminNotice(env, w,
    `⚠️ Auto-send failed for request #${w.id}\n${reason}\n\nNothing was sent. Press Accept to try again, or send it yourself and reply to the request with the TxID.`);
}
async function finishWithdrawAutoUnknown(env, row, detail) {
  const res = await env.DB.prepare(
    "UPDATE withdrawals SET status = 'pending', auto_send = 'unknown' WHERE id = ? AND status = 'sending' RETURNING *"
  ).bind(row.id).all();
  const w = (res.results && res.results[0]) || { ...row, auto_send: "unknown" };
  await editWithdrawAdminCopy(env, w.admin_message_id, "pending", w,
    "⚠️ Auto-send result unknown: check the bot wallet on Tonviewer first. Accept is off for this request", withdrawAdminKeyboard(w));
  await withdrawAdminNotice(env, w,
    `⚠️ Auto-send result unknown for request #${w.id}\n${detail}\n\nCheck the bot wallet on Tonviewer:\n• Sent: reply to the request with its TxID\n• Not sent: send it yourself and reply with the TxID, or reject it\n\nAccept is turned off for this request, so it is never sent twice.`);
}
// One step of the queued request; returns true when it is finished, false when the next step is due in
// WITHDRAW_AUTO_POLL_MS. Each step is its own alarm run, so every run stays small (the free plan allows 10 ms of CPU
// and 50 outside calls per run): the first step checks, signs and sends; each later step looks once for the transfer.
// The attempt (seqno, valid until) is saved before sending, so a run that stops in the middle continues by looking for
// the transfer and never signs a second one
async function stepWithdrawAutoSend(env, storage, withdrawalId) {
  const row = await env.DB.prepare("SELECT * FROM withdrawals WHERE id = ?").bind(withdrawalId).first();
  if (!row || row.status !== "sending") return true;
  const key = "attempt:" + withdrawalId;
  const attempt = await storage.get(key);
  if (!attempt) {
    const prepared = await prepareWithdrawAutoSend(env, row);
    if (!prepared.ok) {
      await finishWithdrawAutoFailed(env, row, prepared.reason);
      return true;
    }
    await storage.put(key, prepared.attempt);
    try {
      await toncenterCall(env, "/sendBoc", { boc: prepared.boc });
    } catch (e) {
      // it may still have reached the network: the chain decides in the next steps
      await storage.put(key, { ...prepared.attempt, sendError: String(e?.message || e) });
    }
    return false;
  }
  // look until the transfer can no longer be accepted (valid until) plus a margin. Not found by then: the wallet's
  // seqno says whether it sent anything since we signed. Unchanged → surely not sent; changed (it sent something the
  // search did not find) → unknown, so Accept is turned off and it can't be sent twice
  const afterDeadline = Date.now() >= (attempt.validUntil + WITHDRAW_AUTO_SETTLE_S) * 1000;
  try {
    const txHash = await findWithdrawAutoTx(env, attempt, row.address);
    if (txHash) {
      await approveWithdrawalWithTx(env, withdrawalId, txHash, {
        fromStatus: "sending",
        answer: (text) => withdrawAdminNotice(env, row, text),
        walletNano: attempt.walletAfter != null ? attempt.walletAfter : null
      });
      return true;
    }
    if (afterDeadline) {
      const seqnoNow = await readWalletSeqno(env, attempt.wallet);
      if (seqnoNow === attempt.seqno) {
        await finishWithdrawAutoFailed(env, row, attempt.sendError
          ? `the network did not accept it (${attempt.sendError})`
          : "the network did not accept it");
      } else {
        await finishWithdrawAutoUnknown(env, row,
          `the bot wallet sent a transfer (seqno ${attempt.seqno} → ${seqnoNow}) but it was not found in its latest transactions`);
      }
      return true;
    }
  } catch (e) {
    // toncenter could not be read: tried again in the next step; after the deadline, 3 failures make it unknown
    const errors = (attempt.lateErrors || 0) + (afterDeadline ? 1 : 0);
    if (errors >= 3) {
      await finishWithdrawAutoUnknown(env, row, `toncenter could not be reached (${e?.message || e})`);
      return true;
    }
    await storage.put(key, { ...attempt, lateErrors: errors });
  }
  return false;
}

// WithdrawSender (Durable Object, one instance): the queue of accepted requests, sent one at a time by its alarm,
// one small step per alarm run
export class WithdrawSender {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.running = false;
  }
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== "/enqueue" || request.method !== "POST") return new Response("not found", { status: 404 });
    const { id } = await request.json();
    const queue = (await this.state.storage.get("queue")) || [];
    if (!queue.includes(id)) queue.push(id);
    await this.state.storage.put("queue", queue);
    if (!(await this.state.storage.getAlarm())) await this.state.storage.setAlarm(Date.now());
    return jsonResponse({ ok: true });
  }
  // one step of the first queued request per run (see stepWithdrawAutoSend); the next request starts once it is done
  async alarm() {
    if (this.running) return;
    this.running = true;
    try {
      const storage = this.state.storage;
      const queue = (await storage.get("queue")) || [];
      if (!queue.length) return;
      const id = queue[0];
      // runs of this request that stopped in a row (an error, a restart or a limit; counted before the run, cleared
      // after a normal step). After 3 it is let go: with an attempt saved it may have been sent, so it is marked
      // unknown; without one nothing was sent
      const stops = ((await storage.get("stops:" + id)) || 0) + 1;
      await storage.put("stops:" + id, stops);
      let done;
      if (stops > 3) {
        const row = await this.env.DB.prepare("SELECT * FROM withdrawals WHERE id = ?").bind(id).first().catch(() => null);
        if (row && row.status === "sending") {
          if (await storage.get("attempt:" + id)) {
            await finishWithdrawAutoUnknown(this.env, row, "the send stopped 3 times").catch(() => null);
          } else {
            await finishWithdrawAutoFailed(this.env, row, "the send stopped 3 times").catch(() => null);
          }
        }
        done = true;
      } else {
        try {
          done = await stepWithdrawAutoSend(this.env, storage, id);
          await storage.put("stops:" + id, 0);
        } catch (e) {
          console.error("withdraw auto-send step failed:", id, e?.message || e);
          await storage.setAlarm(Date.now() + 10000);
          return;
        }
      }
      if (!done) {
        await storage.setAlarm(Date.now() + WITHDRAW_AUTO_POLL_MS);
        return;
      }
      const rest = ((await storage.get("queue")) || []).filter((x) => x !== id);
      await storage.put("queue", rest);
      await storage.delete(["attempt:" + id, "stops:" + id]);
      if (rest.length) await storage.setAlarm(Date.now());
    } finally {
      this.running = false;
    }
  }
}

// Broadcast: the admin sends a message to the bot and replies to it with /broadcast; the bot keeps it and, from the
// admin panel (Send Preview, Start), copies it to every user with copyMessage. BroadcastSender (Durable Object, one
// instance) does the sending in batches, one batch per alarm run, so it goes on for hours with no cron and nothing
// left open. Each group of users is saved as done BEFORE it is sent, so nobody gets the message twice: a restart in
// the middle of a group skips the rest of that group instead (counted as "skipped by a restart"). A message is sent
// again only after a 429, when Telegram says it was not sent; a timeout or a network error may have delivered it, so
// it is never repeated. Nothing is written to D1: the progress and the history live in the object's own storage
const BROADCAST_BATCH_SIZE = 20;            // users per alarm run (20 Telegram calls of the 50 a run may make)
const BROADCAST_SAVE_EVERY = 10;            // progress is saved before each group of 10 is sent
const BROADCAST_MAX_PER_SEC = 5;            // starting speed (Telegram allows about 30 a second for the whole bot)
const BROADCAST_MIN_PER_SEC = 3;            // the slowest it gets after repeated 429s
const BROADCAST_SEND_TIMEOUT_MS = 10000;    // one Telegram call; after it the message counts as uncertain
const BROADCAST_429_EXTRA_MS = 2000;        // waited on top of Telegram's retry_after
const BROADCAST_429_SLOWDOWN_EVERY = 3;     // every 3rd 429 halves the speed (never below the minimum)
const BROADCAST_429_MAX_PER_USER = 5;       // 429s in a row on the same user before the broadcast is paused
const BROADCAST_429_NOTIFY_MS = 5 * 60 * 1000; // a wait this long is told to the admin
const BROADCAST_MAX_ERRORS_IN_ROW = 10;     // unexpected / uncertain errors in a row before the broadcast is paused
const BROADCAST_ERROR_RETRY_MS = 10000;     // next run after an alarm run that failed
const BROADCAST_STALLED_MS = 2 * 60 * 1000; // a running broadcast with no activity this long shows as Stalled
const BROADCAST_HISTORY_MAX = 10;
const BROADCAST_TEXT_MAX = 3500;            // a text message (Telegram allows 4096)
const BROADCAST_CAPTION_MAX = 1024;         // the text under a photo / video: Telegram's limit for bots
const BROADCAST_BUTTONS_MAX = 3;
const BROADCAST_BUTTON_TEXT_MAX = 40;
const BROADCAST_CONFIRM_TTL_MS = 10 * 60 * 1000; // Start must be confirmed within this after its user count
const BROADCAST_ACTIONS = ["status", "load", "preview", "prepare", "start", "pause", "resume", "cancel", "history"];
// Paid ads (Promo Orders of type broadcast): kept per order in the object's storage, how far the sending got (the last
// user id done) and how many got it, so a send stopped with Cancel goes on later with only the players not reached
const BROADCAST_ADS_KEPT = 50;

function broadcastStub(env) {
  return env.BROADCAST_SENDER.get(env.BROADCAST_SENDER.idFromName("main"));
}

// One Telegram call with a time limit, sorted into what the broadcast does next:
// ok | rate_limited (429: not sent, sent again after the wait) | blocked (the user blocked the bot, deleted the
// account, never started it...) | fatal (the message itself is refused, so it would fail for everyone: paused at
// once) | unexpected (another refusal) | uncertain (timeout, network, 5xx: it may have arrived)
async function broadcastTelegramCall(env, method, payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), BROADCAST_SEND_TIMEOUT_MS);
  try {
    const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const data = await res.json().catch(() => null);
    if (!data) return { kind: "uncertain", description: `HTTP ${res.status}` };
    if (data.ok) return { kind: "ok", result: data.result };
    const code = Number(data.error_code) || res.status;
    const description = String(data.description || `error ${code}`);
    const d = description.toLowerCase();
    let kind;
    if (code === 429) kind = "rate_limited";
    else if (code === 401 || code === 404) kind = "fatal";
    else if (code === 403) kind = "blocked";
    else if (code === 400 && /chat not found|peer_id_invalid|user not found|user is deactivated|input_user_deactivated|bot can't initiate|chat_write_forbidden/.test(d)) kind = "blocked";
    else if (code === 400 && /message to copy not found|message_id_invalid|message can't be copied|button|url|reply markup|can't parse|too long|web_app|entit|caption|text must be non-empty|wrong file/.test(d)) kind = "fatal";
    else if (code >= 500) kind = "uncertain";
    else kind = "unexpected";
    const retryAfter = Number(data.parameters && data.parameters.retry_after) || 0;
    return { kind, code, description, retryAfter };
  } catch (e) {
    return { kind: "uncertain", description: e && e.name === "AbortError" ? "no answer within 10s" : String((e && e.message) || e) };
  } finally {
    clearTimeout(timer);
  }
}

// The message the admin replied /broadcast to: what it is, or null when it can't be broadcast
function broadcastMessageKind(msg) {
  if (typeof msg.text === "string") return "text";
  if (msg.photo) return "photo";
  if (msg.animation) return "gif";
  if (msg.video) return "video";
  if (msg.audio) return "audio";
  if (msg.voice) return "voice";
  if (msg.document) return "file";
  return null;
}
const BROADCAST_KIND_LABELS = { text: "Text", photo: "Photo", gif: "GIF", video: "Video", audio: "Audio", voice: "Voice", file: "File" };

// The panel's buttons, checked: at most 3, each a https link with 1-40 characters of text
function validateBroadcastButtons(list) {
  if (list == null) return { buttons: [] };
  if (!Array.isArray(list) || list.length > BROADCAST_BUTTONS_MAX) return { error: "invalid_buttons" };
  const buttons = [];
  for (const b of list) {
    const text = b && typeof b.text === "string" ? b.text.trim() : "";
    const length = Array.from(text).length;
    if (!length || length > BROADCAST_BUTTON_TEXT_MAX) return { error: "invalid_button_text" };
    const url = typeof b.url === "string" ? b.url.trim() : "";
    let parsed = null;
    try { parsed = new URL(url); } catch (e) { parsed = null; }
    if (!parsed || parsed.protocol !== "https:" || !parsed.hostname || /\s/.test(url) || url.length > 512) {
      return { error: "invalid_button_url" };
    }
    // the app's own link, with nothing after it, becomes a button that opens the app directly (no extra step); a link
    // with ?startapp= (a tracking or referral link) stays a link, since that button would not pass the code on
    const isAppLink = parsed.hostname.toLowerCase() === "t.me" && !parsed.search && !parsed.hash &&
      parsed.pathname.replace(/\/+$/, "").toLowerCase() === new URL(PLAY_GAME_URL).pathname.toLowerCase();
    buttons.push(isAppLink ? { type: "app", text } : { type: "url", text, url });
  }
  return { buttons };
}
// the broadcast's message to one chat: a paid ad is sent as text (its title, text and #ad), any other message is copied
// from the admin's chat
function broadcastDraftCall(env, chatId, draft, buttons, silent) {
  const common = { chat_id: chatId, reply_markup: broadcastReplyMarkup(buttons), disable_notification: silent ? true : undefined };
  if (draft.promo) {
    return broadcastTelegramCall(env, "sendMessage", { ...common, text: draft.promo.html, parse_mode: "HTML", link_preview_options: { is_disabled: true } });
  }
  return broadcastTelegramCall(env, "copyMessage", { ...common, from_chat_id: draft.chatId, message_id: draft.messageId });
}
// which message a Start was counted for
function broadcastDraftKey(draft) {
  return draft ? (draft.promo ? `promo:${draft.promo.id}` : `msg:${draft.messageId}`) : null;
}
function broadcastReplyMarkup(buttons) {
  if (!buttons || !buttons.length) return undefined;
  return {
    inline_keyboard: buttons.map((b) => [b.type === "app" ? { text: b.text, web_app: { url: WEBAPP_URL } } : { text: b.text, url: b.url }])
  };
}
function broadcastDuration(ms) {
  const minutes = Math.max(0, Math.round(ms / 60000));
  return minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

// The admin replied /broadcast to one of their own messages: it is checked, copied back to them exactly as users
// will get it (Telegram checks it as the bot sends it), then kept as the broadcast's message
async function handleBroadcastCommand(message, env) {
  const reply = (text) => sendMessage(env, ADMIN_TELEGRAM_ID, {
    text,
    reply_parameters: { message_id: message.message_id, allow_sending_without_reply: true }
  }).catch(() => null);
  const src = message.reply_to_message;
  if (!src) {
    await reply("Send the message to the bot first, then reply to it with /broadcast.");
    return;
  }
  if (!src.from || src.from.id !== ADMIN_TELEGRAM_ID) {
    await reply("Reply /broadcast to a message you sent yourself, not to one from the bot.");
    return;
  }
  if (src.media_group_id) {
    await reply("Albums can't carry buttons, so they can't be broadcast. Send a single photo or video instead.");
    return;
  }
  const kind = broadcastMessageKind(src);
  if (!kind) {
    await reply("This type of message can't be broadcast. Use text, a photo, a video, a GIF, a file, audio or a voice message.");
    return;
  }
  const body = kind === "text" ? src.text : (src.caption || "");
  const max = kind === "text" ? BROADCAST_TEXT_MAX : BROADCAST_CAPTION_MAX;
  if (body.length > max) {
    await reply(kind === "text"
      ? `The text is ${body.length} characters; the limit is ${max}. Remove ${body.length - max} characters and try again.`
      : `The text under the ${BROADCAST_KIND_LABELS[kind].toLowerCase()} is ${body.length} characters; bots can send at most ${max}. Remove ${body.length - max} characters and try again.`);
    return;
  }
  const stub = broadcastStub(env);
  const state = await stub.fetch("https://broadcast/status", { method: "POST", body: "{}" }).then((r) => r.json()).catch(() => null);
  if (!state) {
    await reply("Could not save the message, try again.");
    return;
  }
  if (state.run && state.run.promo_id) {
    await reply(`A paid ad (Promo Order #${state.run.promo_id}) is being broadcast: let it finish, or cancel it in the Admin Panel, before sending another message.`);
    return;
  }
  if (state.run && (state.run.status === "running" || state.run.status === "stalled")) {
    await reply("A broadcast is being sent: pause or cancel it in the Admin Panel before changing its message.");
    return;
  }
  const copy = await broadcastTelegramCall(env, "copyMessage", {
    chat_id: ADMIN_TELEGRAM_ID, from_chat_id: ADMIN_TELEGRAM_ID, message_id: src.message_id
  });
  if (copy.kind !== "ok") {
    await reply(`Telegram refused to copy this message, so it can't be broadcast: ${copy.description}`);
    return;
  }
  const firstLine = body.split("\n").map((l) => l.trim()).find((l) => l) || "";
  const excerpt = Array.from(firstLine).slice(0, 60).join("") + (Array.from(firstLine).length > 60 ? "…" : "");
  const saved = await stub.fetch("https://broadcast/draft", {
    method: "POST",
    body: JSON.stringify({ chatId: ADMIN_TELEGRAM_ID, messageId: src.message_id, kind, excerpt })
  }).then((r) => r.json()).catch(() => null);
  if (!saved || !saved.ok) {
    await reply(saved && saved.error === "running"
      ? "A broadcast is being sent: pause or cancel it in the Admin Panel before changing its message."
      : saved && saved.error === "promo_run"
        ? "A paid ad is being broadcast: let it finish, or cancel it in the Admin Panel, before sending another message."
        : "Could not save the message, try again.");
    return;
  }
  await reply(
    "✅ Broadcast message saved. The copy above is exactly what users will get.\n\n" +
    (state.run
      ? "A paused broadcast will use this message: open the Admin Panel → 📢 Broadcast, tap Send Preview, then Resume."
      : "Open the Admin Panel → 📢 Broadcast to add buttons, send a preview and start.") +
    "\n\nDon't delete your original message until the broadcast has finished: every copy is made from it."
  );
}

// the paid ads waiting in the Broadcast screen (approved, or being sent), oldest first, with how many players each one
// reached before a Cancel
async function promoBroadcastAds(env, progress) {
  const { results } = await env.DB.prepare(
    `SELECT o.id, o.telegram_id, o.status, o.title, o.description, o.button_text, o.button_url, o.price, o.created_at, u.username
     FROM promo_orders o LEFT JOIN users u ON u.telegram_id = o.telegram_id
     WHERE o.status IN ('approved', 'sending') AND o.type = 'broadcast' ORDER BY o.id ASC LIMIT 20`
  ).all();
  return (results || []).map((o) => ({ ...o, sent_before: Number(progress && progress[o.id]) || 0 }));
}
// /api/admin/broadcast/<action>: the admin is checked here, then the request goes to BroadcastSender. Load takes a paid
// ad (an approved broadcast order) as the broadcast's message
async function handleAdminBroadcast(request, env, action) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: "invalid_body" }, 400);
  }
  const auth = await authenticateAdmin(request, env, body);
  if (!auth.ok) return auth.response;
  let payload = {};
  if (action === "preview") {
    const checked = validateBroadcastButtons(body.buttons);
    if (checked.error) return jsonResponse({ error: checked.error }, 400);
    payload = { buttons: checked.buttons, silent: body.silent === true };
  }
  if (action === "load") {
    const id = parseInt(body.id, 10);
    if (!Number.isInteger(id)) return jsonResponse({ error: "invalid_id" }, 400);
    const order = await env.DB.prepare("SELECT * FROM promo_orders WHERE id = ? AND type = 'broadcast'").bind(id).first();
    if (!order) return jsonResponse({ error: "order_not_found" }, 404);
    if (order.status !== "approved" && order.status !== "sending") return jsonResponse({ error: "not_approved", order_status: order.status }, 409);
    const checked = validateBroadcastButtons(order.button_text && order.button_url ? [{ text: order.button_text, url: order.button_url }] : []);
    if (checked.error) return jsonResponse({ error: checked.error }, 409);
    const title = Array.from(order.title || "");
    payload = {
      promoId: id, html: promoPostCaption(order), buttons: checked.buttons,
      excerpt: title.slice(0, 60).join("") + (title.length > 60 ? "…" : "")
    };
  }
  const res = await broadcastStub(env).fetch(`https://broadcast/${action}`, { method: "POST", body: JSON.stringify(payload) });
  const data = await res.json().catch(() => null);
  if (!data) return jsonResponse({ error: "failed" }, 502);
  // sent in full already (its order could not be marked sent then): marked now
  if (action === "load" && data.error === "already_sent") {
    await env.DB.prepare(
      "UPDATE promo_orders SET status = 'sent', delivered = ?, resolved_at = ? WHERE id = ? AND status IN ('approved', 'sending')"
    ).bind(Number(data.delivered) || 0, Date.now(), payload.promoId).run();
  }
  if (res.ok && (action === "status" || action === "load" || action === "start" || action === "cancel")) {
    data.ads = await promoBroadcastAds(env, data.ad_progress);
  }
  return jsonResponse(data, res.status);
}

export class BroadcastSender {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.running = false;
    this.st = {};
    state.blockConcurrencyWhile(async () => {
      this.st = (await state.storage.get("bc")) || {};
    });
  }
  save() {
    return this.state.storage.put("bc", this.st);
  }
  notify(text) {
    return sendMessage(this.env, ADMIN_TELEGRAM_ID, { text }).catch(() => null);
  }
  isStalled(run, now) {
    return run.status === "running" && now - Math.max(run.nextRunAt || 0, run.lastActivityAt || 0) > BROADCAST_STALLED_MS;
  }
  // how long it has been sending: from Start, without the time spent paused (Telegram's waits count as sending)
  activeMs(run, now) {
    return Math.max(0, (run.pausedAt || now) - run.startedAt - (run.pausedMs || 0));
  }
  // broadcasts are numbered #1, #2...; the ones in the history from before the numbers get theirs once, oldest first
  async ensureSeq() {
    if (this.st.seq != null) return;
    const history = (await this.state.storage.get("bc_hist")) || [];
    history.forEach((e, i) => { if (e.seq == null) e.seq = history.length - i; });
    this.st.seq = history.length;
    await this.state.storage.put({ bc_hist: history, bc: this.st });
  }
  async nextSeq() {
    await this.ensureSeq();
    this.st.seq += 1;
    return this.st.seq;
  }
  view() {
    const now = Date.now();
    const { draft, run } = this.st;
    return {
      ok: true,
      now,
      draft: draft ? {
        kind: draft.kind, excerpt: draft.excerpt,
        buttons: draft.buttons || [], silent: !!draft.silent, previewed: !!draft.previewed,
        promo_id: draft.promo ? draft.promo.id : null
      } : null,
      run: run ? {
        seq: run.seq,
        promo_id: run.promoId || null,
        status: this.isStalled(run, now) ? "stalled" : run.status,
        waiting_until: run.status === "running" && run.waitingUntil > now ? run.waitingUntil : null,
        pause_reason: run.pauseReason || null,
        audience: run.audience,
        processed: run.sent + run.blocked + run.failed + run.uncertain,
        sent: run.sent, blocked: run.blocked, failed: run.failed, uncertain: run.uncertain, skipped: run.skipped,
        rate: run.rate,
        active_ms: this.activeMs(run, now),
        last_activity_at: run.lastActivityAt
      } : null
    };
  }
  async adsProgress() {
    return (await this.state.storage.get("bc_ads")) || {};
  }
  // the view, with how many players each paid ad stopped by a Cancel has reached so far
  async fullView() {
    const ads = await this.adsProgress();
    const progress = {};
    for (const [id, p] of Object.entries(ads)) if (!p.done) progress[id] = p.sent;
    return { ...this.view(), ad_progress: progress };
  }
  async fetch(request) {
    const action = new URL(request.url).pathname.slice(1);
    let body = {};
    try { body = await request.json(); } catch (e) { body = {}; }
    const st = this.st;
    const active = !!st.run;
    const sending = active && st.run.status === "running";
    if (action === "status") return jsonResponse(await this.fullView());
    if (action === "history") {
      await this.ensureSeq();
      return jsonResponse({ ok: true, history: (await this.state.storage.get("bc_hist")) || [] });
    }
    if (action === "draft") {
      if (sending) return jsonResponse({ error: "running" }, 409);
      // a paid ad's send (even paused) keeps its own message until it ends
      if (active && st.run.promoId) return jsonResponse({ error: "promo_run" }, 409);
      const prev = st.draft || {};
      st.draft = {
        chatId: body.chatId, messageId: body.messageId, kind: body.kind, excerpt: body.excerpt,
        buttons: prev.buttons || [], silent: !!prev.silent, previewed: false
      };
      st.pendingStart = null;
      await this.save();
      return jsonResponse({ ok: true });
    }
    if (action === "load") {
      if (active) return jsonResponse({ error: "active" }, 409);
      const done = (await this.adsProgress())[body.promoId];
      if (done && done.done) return jsonResponse({ error: "already_sent", delivered: done.sent }, 409);
      if (this.st.run) return jsonResponse({ error: "active" }, 409);
      st.draft = {
        promo: { id: body.promoId, html: body.html }, kind: "text", excerpt: body.excerpt,
        buttons: body.buttons || [], silent: false, previewed: false
      };
      st.pendingStart = null;
      await this.save();
      return jsonResponse(await this.fullView());
    }
    if (action === "preview") {
      if (!st.draft) return jsonResponse({ error: "no_message" }, 409);
      if (sending) return jsonResponse({ error: "running" }, 409);
      const draft = st.draft;
      // a paid ad keeps the button it was paid with
      const buttons = draft.promo ? (draft.buttons || []) : (body.buttons || []);
      const copy = await broadcastDraftCall(this.env, ADMIN_TELEGRAM_ID, draft, buttons, body.silent);
      if (st.draft !== draft) return jsonResponse({ error: "changed" }, 409);
      st.draft.buttons = buttons;
      st.draft.silent = !!body.silent;
      st.draft.previewed = copy.kind === "ok";
      st.pendingStart = null;
      await this.save();
      if (copy.kind !== "ok") return jsonResponse({ error: "telegram", description: copy.description, state: this.view() }, 502);
      return jsonResponse(this.view());
    }
    if (action === "prepare") {
      if (active) return jsonResponse({ error: "active" }, 409);
      if (!st.draft || !st.draft.previewed) return jsonResponse({ error: "preview_needed" }, 409);
      // a paid ad stopped by a Cancel goes on after the last user it was sent to
      const draft = st.draft;
      let cursor = 0;
      let sentBefore = 0;
      if (draft.promo) {
        const p = (await this.adsProgress())[draft.promo.id];
        if (p && p.done) return jsonResponse({ error: "already_sent" }, 409);
        if (p) {
          cursor = p.cursor || 0;
          sentBefore = p.sent || 0;
        }
      }
      // the users it goes to: everyone not banned, except the admin (who got the preview), up to the highest id now,
      // so users who join while it runs don't make its end move
      const row = await this.env.DB.prepare(
        "SELECT COUNT(*) AS n, MAX(telegram_id) AS max_id FROM users WHERE banned_at IS NULL AND telegram_id <> ? AND telegram_id > ?"
      ).bind(ADMIN_TELEGRAM_ID, cursor).first();
      if (st.draft !== draft || st.run) return jsonResponse({ error: "changed" }, 409);
      st.pendingStart = { audience: Number(row && row.n) || 0, maxId: Number(row && row.max_id) || 0, at: Date.now(), key: broadcastDraftKey(draft), cursor };
      await this.save();
      return jsonResponse({
        ok: true, audience: st.pendingStart.audience, last_started_at: st.lastStartedAt || null,
        promo_id: draft.promo ? draft.promo.id : null, resumed: cursor > 0, sent_before: sentBefore
      });
    }
    if (action === "start") {
      if (active) return jsonResponse({ error: "active" }, 409);
      if (!st.draft || !st.draft.previewed) return jsonResponse({ error: "preview_needed" }, 409);
      const pending = st.pendingStart;
      if (!pending || Date.now() - pending.at > BROADCAST_CONFIRM_TTL_MS || pending.key !== broadcastDraftKey(st.draft)) {
        return jsonResponse({ error: "expired" }, 409);
      }
      if (!pending.audience) return jsonResponse({ error: "no_users" }, 409);
      const draft = st.draft;
      if (draft.promo) {
        // the order turns sending first (it must still be approved); the Start is used up either way, and a second
        // Start can't slip in while D1 answers
        if (this.starting) return jsonResponse({ error: "active" }, 409);
        this.starting = true;
        st.pendingStart = null;
        let changed = 0;
        try {
          const r = await this.env.DB.prepare(
            "UPDATE promo_orders SET status = 'sending' WHERE id = ? AND type = 'broadcast' AND status IN ('approved', 'sending')"
          ).bind(draft.promo.id).run();
          changed = (r && r.meta && r.meta.changes) || 0;
        } catch (e) {
          console.error("broadcast ad start failed:", e?.message || e);
          await this.save();
          return jsonResponse({ error: "db_error" }, 502);
        } finally {
          this.starting = false;
        }
        if (!changed) {
          // no longer approved: it can't be sent, so it is not kept as the message either
          if (st.draft === draft && !st.run) st.draft = null;
          await this.save();
          return jsonResponse({ error: "ad_unavailable" }, 409);
        }
        if (st.run || st.draft !== draft) {
          await this.env.DB.prepare("UPDATE promo_orders SET status = 'approved' WHERE id = ? AND status = 'sending'")
            .bind(draft.promo.id).run().catch(() => null);
          await this.save();
          return jsonResponse({ error: "changed" }, 409);
        }
      }
      const seq = await this.nextSeq();
      const now = Date.now();
      st.run = {
        id: now, seq, startedAt: now, pausedMs: 0, pausedAt: null, promoId: draft.promo ? draft.promo.id : null,
        maxId: pending.maxId, audience: pending.audience, cursor: pending.cursor || 0, inGroup: 0,
        status: "running", pauseReason: null, rate: BROADCAST_MAX_PER_SEC,
        sent: 0, blocked: 0, failed: 0, uncertain: 0, skipped: 0,
        errorsInRow: 0, count429: 0, rlUser: null, waitingUntil: 0, nextRunAt: now, lastActivityAt: now
      };
      st.pendingStart = null;
      st.lastStartedAt = now;
      await this.save();
      await this.state.storage.setAlarm(now);
      return jsonResponse(await this.fullView());
    }
    if (action === "pause") {
      if (!sending) return jsonResponse({ error: "not_running" }, 409);
      st.run.status = "paused";
      st.run.pauseReason = "Paused by you";
      st.run.pausedAt = Date.now();
      st.run.waitingUntil = 0;
      await this.save();
      await this.state.storage.deleteAlarm();
      return jsonResponse(this.view());
    }
    if (action === "resume") {
      if (!active) return jsonResponse({ error: "not_active" }, 409);
      const run = st.run;
      if (run.status === "running" && !this.isStalled(run, Date.now())) return jsonResponse({ error: "already_running" }, 409);
      if (!st.draft || !st.draft.previewed) return jsonResponse({ error: "preview_needed" }, 409);
      const now = Date.now();
      if (run.pausedAt) {
        run.pausedMs = (run.pausedMs || 0) + Math.max(0, now - run.pausedAt);
        run.pausedAt = null;
      }
      run.status = "running";
      run.pauseReason = null;
      run.errorsInRow = 0;
      run.rlUser = null;
      run.waitingUntil = 0;
      run.nextRunAt = now;
      run.lastActivityAt = now;
      await this.save();
      await this.state.storage.setAlarm(now);
      return jsonResponse(this.view());
    }
    if (action === "cancel") {
      if (!active) return jsonResponse({ error: "not_active" }, 409);
      await this.finish("cancelled");
      return jsonResponse(await this.fullView());
    }
    return jsonResponse({ error: "not_found" }, 404);
  }
  // the run ends (all sent, or cancelled): it goes into the history, the admin gets the report, and the message is
  // forgotten so the same broadcast can't be started again by mistake
  async finish(result) {
    const run = this.st.run;
    if (!run) return;
    const draft = this.st.draft || {};
    const now = Date.now();
    const entry = {
      seq: run.seq, started_at: run.startedAt, finished_at: now, active_ms: this.activeMs(run, now),
      result, kind: draft.kind || null, excerpt: draft.excerpt || "", promo_id: run.promoId || null,
      audience: run.audience, sent: run.sent, blocked: run.blocked, failed: run.failed, uncertain: run.uncertain, skipped: run.skipped
    };
    const history = (await this.state.storage.get("bc_hist")) || [];
    history.unshift(entry);
    this.st.run = null;
    this.st.draft = null;
    this.st.pendingStart = null;
    await this.state.storage.put({ bc_hist: history.slice(0, BROADCAST_HISTORY_MAX), bc: this.st });
    await this.state.storage.deleteAlarm();
    const adLine = run.promoId ? await this.finishAd(run.promoId, run, result) : "";
    // Reach: delivered out of everyone it was tried on, rounded down (never shows more than it was)
    const n = (x) => x.toLocaleString("en-US");
    const attempted = entry.sent + entry.blocked + entry.failed + entry.uncertain;
    await this.notify(
      (result === "done" ? `📢 #${entry.seq} Broadcast finished ✅` : `🛑 #${entry.seq} Broadcast cancelled`) + "\n\n" +
      (entry.excerpt ? `💬 Message: ${entry.excerpt}\n` : "") +
      (adLine ? `${adLine}\n` : "") +
      `📨 Delivered: ${n(entry.sent)}\n` +
      `🚫 Blocked / unreachable: ${n(entry.blocked)}\n` +
      `❌ Failed: ${n(entry.failed)}\n` +
      `❔ Uncertain: ${n(entry.uncertain)}\n` +
      (entry.skipped ? `⏭ Skipped by a restart: up to ${n(entry.skipped)}\n` : "") +
      (attempted ? `📊 Reach: ${Math.floor(entry.sent * 100 / attempted)}% (${n(entry.sent)} of ${n(attempted)})\n` : "") +
      `⏱ Time: ${broadcastDuration(entry.active_ms)}`
    );
  }
  // a paid ad's send ended: how far it got is kept first (so a full send is never repeated), then its order turns sent
  // (and its owner is told how many players got it) or, after a Cancel, approved again. Returns the report's line
  async finishAd(id, run, result) {
    const n = (x) => Number(x || 0).toLocaleString("en-US");
    const ads = await this.adsProgress();
    const total = ((ads[id] && ads[id].sent) || 0) + run.sent;
    ads[id] = { cursor: run.cursor, sent: total, done: result === "done", at: Date.now() };
    const keep = Object.keys(ads).sort((a, b) => (ads[b].at || 0) - (ads[a].at || 0)).slice(0, BROADCAST_ADS_KEPT);
    const kept = {};
    for (const k of keep) kept[k] = ads[k];
    await this.state.storage.put("bc_ads", kept);
    try {
      if (result === "done") {
        const order = await this.env.DB.prepare(
          "UPDATE promo_orders SET status = 'sent', delivered = ?, resolved_at = ? WHERE id = ? AND status IN ('approved', 'sending') RETURNING *"
        ).bind(total, Date.now(), id).first();
        if (order) {
          await Promise.all([
            refreshPromoAdminCopy(this.env, order),
            sendMessage(this.env, order.telegram_id, {
              text: `📢 Promo Order #${order.id} sent\n\nYour message "${order.title}" was delivered to ${n(total)} players.`,
              link_preview_options: { is_disabled: true }
            }).catch(() => null)
          ]);
        }
        return `💰 Paid ad: Promo Order #${id} sent, ${n(total)} delivered in all`;
      }
      await this.env.DB.prepare("UPDATE promo_orders SET status = 'approved' WHERE id = ? AND status = 'sending'").bind(id).run();
      return `💰 Paid ad: Promo Order #${id} is back in Paid ads (${n(total)} delivered so far). Loaded again, it goes only to the players it has not reached.`;
    } catch (e) {
      console.error("broadcast ad finish failed:", e?.message || e);
      return result === "done"
        ? `⚠️ Paid ad: Promo Order #${id} was sent but could not be marked sent. Tap Load on it in Paid ads to mark it.`
        : `⚠️ Paid ad: Promo Order #${id} could not be put back in Paid ads. Tap Refresh in Broadcast: it shows there to load again.`;
    }
  }
  async alarm() {
    if (this.running) return;
    this.running = true;
    try {
      await this.step();
    } catch (e) {
      // never thrown out of the alarm (Cloudflare would give up after a few failed runs): tried again shortly
      console.error("broadcast step failed:", e?.message || e);
      const run = this.st.run;
      if (run && run.status === "running") {
        // a group cut off by the error stays in inGroup, so the next run counts it as skipped
        run.nextRunAt = Date.now() + BROADCAST_ERROR_RETRY_MS;
        await this.save().catch(() => null);
        await this.state.storage.setAlarm(run.nextRunAt).catch(() => null);
      }
    } finally {
      this.running = false;
    }
  }
  // one batch: up to 20 users after the last one done, in 2 groups of 10, each saved as done before it is sent
  async step() {
    const run = this.st.run;
    const draft = this.st.draft;
    if (!run || run.status !== "running") return;
    if (!draft) {
      await this.pause(run, "The message is missing: reply /broadcast to it again, send a preview, then resume");
      return;
    }
    if (run.promoId && (!draft.promo || draft.promo.id !== run.promoId)) {
      await this.pause(run, `The paid ad's message is missing (Promo Order #${run.promoId}): cancel this broadcast, then load the ad again`);
      return;
    }
    // a group saved as being sent but never saved as finished: a restart stopped it, and its users are not sent to
    // again (none of them can get the message twice)
    if (run.inGroup) {
      run.skipped += run.inGroup;
      run.inGroup = 0;
    }
    run.waitingUntil = 0;
    run.lastActivityAt = Date.now();
    const { results } = await this.env.DB.prepare(
      "SELECT telegram_id FROM users WHERE telegram_id > ? AND telegram_id <= ? AND banned_at IS NULL AND telegram_id <> ? ORDER BY telegram_id LIMIT ?"
    ).bind(run.cursor, run.maxId, ADMIN_TELEGRAM_ID, BROADCAST_BATCH_SIZE).all();
    const ids = (results || []).map((r) => r.telegram_id);
    if (!ids.length) {
      await this.finish("done");
      return;
    }
    const batchStart = Date.now();
    let attempted = 0;
    let stop = null; // { pause: reason } | { wait: ms } | { halted: true }
    for (let g = 0; g < ids.length && !stop; g += BROADCAST_SAVE_EVERY) {
      const group = ids.slice(g, g + BROADCAST_SAVE_EVERY);
      const before = run.cursor;
      run.cursor = group[group.length - 1];
      run.inGroup = group.length;
      await this.save();
      for (let i = 0; i < group.length; i++) {
        const userId = group[i];
        const notSentFrom = i ? group[i - 1] : before; // the cursor when this user and the rest are left unsent
        if (this.st.run !== run) return; // cancelled meanwhile: already in the history
        if (run.status !== "running") {
          // paused meanwhile: this user and the rest of the group are sent after the resume
          run.cursor = notSentFrom;
          stop = { halted: true };
          break;
        }
        const r = await broadcastDraftCall(this.env, userId, draft, draft.buttons, draft.silent);
        attempted++;
        run.lastActivityAt = Date.now();
        if (this.st.run !== run) return;
        if (r.kind === "ok") {
          run.sent++;
          run.errorsInRow = 0;
          run.rlUser = null;
        } else if (r.kind === "blocked") {
          run.blocked++;
          run.rlUser = null;
        } else if (r.kind === "rate_limited") {
          // not sent: this user and the rest of the group go again after Telegram's wait, more slowly every 3rd time
          run.cursor = notSentFrom;
          run.count429++;
          if (run.count429 % BROADCAST_429_SLOWDOWN_EVERY === 0) run.rate = Math.max(BROADCAST_MIN_PER_SEC, run.rate / 2);
          run.rlUser = run.rlUser && run.rlUser.id === userId ? { id: userId, n: run.rlUser.n + 1 } : { id: userId, n: 1 };
          if (run.rlUser.n >= BROADCAST_429_MAX_PER_USER) {
            stop = { pause: `Telegram asked the bot to wait ${BROADCAST_429_MAX_PER_USER} times in a row (${r.description})` };
          } else {
            stop = { wait: Math.max(1, r.retryAfter) * 1000 + BROADCAST_429_EXTRA_MS };
          }
          break;
        } else if (r.kind === "fatal") {
          // the message itself is refused, so it would fail for everyone: this user is sent to after the resume
          run.cursor = notSentFrom;
          stop = { pause: `Telegram refused the message: ${r.description}` };
          break;
        } else {
          // may have arrived (uncertain) or refused for an unknown reason: counted, never sent again
          if (r.kind === "uncertain") run.uncertain++;
          else run.failed++;
          run.errorsInRow++;
          if (run.errorsInRow >= BROADCAST_MAX_ERRORS_IN_ROW) {
            run.cursor = userId;
            stop = { pause: `${BROADCAST_MAX_ERRORS_IN_ROW} errors in a row, the last: ${r.description}` };
            break;
          }
        }
      }
      run.inGroup = 0;
    }
    if (this.st.run !== run) return;
    if ((stop && stop.halted) || run.status !== "running") {
      // paused while the batch was being sent: no next run until Resume
      await this.save();
      return;
    }
    if (stop && stop.pause) {
      await this.pause(run, stop.pause);
      return;
    }
    if (stop && stop.wait) {
      run.waitingUntil = Date.now() + stop.wait;
      run.nextRunAt = run.waitingUntil;
      await this.save();
      await this.state.storage.setAlarm(run.nextRunAt);
      if (stop.wait >= BROADCAST_429_NOTIFY_MS) {
        await this.notify(`⏳ #${run.seq} Broadcast: Telegram asked the bot to wait ${broadcastDuration(stop.wait)}. It goes on by itself after it.`);
      }
      return;
    }
    if (ids.length < BROADCAST_BATCH_SIZE) {
      await this.finish("done");
      return;
    }
    // the speed: this batch takes at least attempted / rate seconds
    const delay = Math.max(250, Math.ceil(attempted * 1000 / run.rate) - (Date.now() - batchStart));
    run.nextRunAt = Date.now() + delay;
    await this.save();
    await this.state.storage.setAlarm(run.nextRunAt);
  }
  async pause(run, reason) {
    run.status = "paused";
    run.pauseReason = reason;
    run.pausedAt = Date.now();
    run.waitingUntil = 0;
    run.inGroup = 0;
    await this.save();
    await this.state.storage.deleteAlarm();
    await this.notify(`⏸ #${run.seq} Broadcast paused: ${reason}\n\nOpen the Admin Panel → 📢 Broadcast to resume or cancel it.`);
  }
}

// Withdraw buttons: Approve / Reject on the channel posts of requests made before the private copy existed, or whose
// copy could not be sent. A reject does not touch the channel post: the admin deletes it
async function handleWithdrawCallback(cbq, env) {
  const data = cbq.data || "";
  const autoMatch = data.match(/^wd_(ac|yes|back|rj)_(\d+)$/);
  if (autoMatch) {
    if (cbq.from.id !== ADMIN_TELEGRAM_ID) {
      await answerCallbackQuery(env, cbq.id, "⛔ Not authorized");
      return;
    }
    await handleWithdrawAutoCallback(cbq, env, autoMatch[1], Number(autoMatch[2]));
    return;
  }
  const match = data.match(/^wd_(approve|reject)_(\d+)$/);
  if (!match) return;
  if (cbq.from.id !== ADMIN_TELEGRAM_ID) {
    await answerCallbackQuery(env, cbq.id, "⛔ Not authorized");
    return;
  }
  const action = match[1];
  const withdrawalId = Number(match[2]);
  try {
    if (action === "reject") {
      const w = await rejectWithdrawal(env, withdrawalId);
      if (!w) {
        await answerCallbackQuery(env, cbq.id, "⚠️ Already processed");
        return;
      }
      await sendMessage(env, w.telegram_id, { text: WITHDRAW_REJECTED_DM }).catch(() => null);
      await answerCallbackQuery(env, cbq.id, "❌ Rejected");
      return;
    }
    // approve from an old channel post: no TxID, so the post keeps the address
    const approvedResult = await env.DB.prepare(
      "UPDATE withdrawals SET status = 'approved', resolved_at = ? WHERE id = ? AND status = 'pending' RETURNING *"
    ).bind(Date.now(), withdrawalId).all();
    const w = approvedResult.results && approvedResult.results[0];
    if (!w) {
      await answerCallbackQuery(env, cbq.id, "⚠️ Already processed");
      return;
    }
    if (w.channel_message_id > 0) {
      const editResult = await editMessage(env, ADMIN_CHANNEL_ID, w.channel_message_id, {
        text: buildWithdrawText("approved", withdrawRowArgs(w)),
        parse_mode: "HTML",
        reply_markup: WITHDRAW_APPROVED_KEYBOARD
      }).catch(() => null);
      if (!editResult || !editResult.ok) console.error("withdraw callback editMessage failed:", JSON.stringify(editResult));
    }
    await sendMessage(env, w.telegram_id, {
      text: `✅ Withdrawal Successful\n\nYour withdrawal of ${formatWithdrawGram(w.net_gram)} Gram has been sent to your wallet.`
    }).catch(() => null);
    await answerCallbackQuery(env, cbq.id, "✅ Approved");
  } catch (e) {
    console.error("withdraw callback failed:", e?.message || e);
    await answerCallbackQuery(env, cbq.id, "⚠️ Something went wrong");
  }
}
