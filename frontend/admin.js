// Admin panel: its windows, styles and code. Loaded only when the admin opens the panel (index.html keeps just the
// button and the loader); the server checks the admin on every request anyway
(function(){
  var style = document.createElement('style');
  style.textContent = "#modal-admin, #modal-admin-broadcast{ z-index:200; align-items:flex-start; padding:0; overflow-y:auto; -webkit-overflow-scrolling:touch; }\n#modal-admin .ap-wrap, #modal-admin-broadcast .ap-wrap{\n  width:100%; min-height:100%; box-sizing:border-box; padding:calc(20px * var(--s)) calc(16px * var(--s)) calc(40px * var(--s));\n  background:radial-gradient(calc(600px * var(--s)) calc(380px * var(--s)) at 50% 0%, var(--bg-glow-1), transparent 60%), var(--bg);\n}\n.ap-card{ background:rgba(36,28,56,.75); border:1px solid rgba(196,181,253,.14); border-radius:calc(16px * var(--s)); padding:calc(16px * var(--s)); margin-bottom:calc(14px * var(--s)); }\n/* the task editor opens over the admin panel: a solid card so nothing behind it shows through */\n#modal-admin-task .ap-card{\n  background:linear-gradient(180deg, #2a2142, #1b1530);\n  border-color:rgba(196,181,253,.3);\n  box-shadow:0 calc(18px * var(--s)) calc(40px * var(--s)) rgba(0,0,0,.6);\n}\n.ap-title{ font-family:var(--font-display); font-weight:800; font-size:calc(14px * var(--s)); color:#f0d878; margin:0 0 calc(10px * var(--s)); }\n.ap-label{ font-size:calc(10px * var(--s)); color:var(--ink-dim); text-transform:uppercase; letter-spacing:.3px; margin-bottom:calc(5px * var(--s)); display:block; }\n.ap-input{ width:100%; background:rgba(16,12,26,.6); border:1px solid rgba(196,181,253,.18); border-radius:calc(10px * var(--s)); padding:calc(9px * var(--s)) calc(11px * var(--s)); color:var(--ink); font-size:calc(13px * var(--s)); box-sizing:border-box; }\n.ap-row{ display:flex; align-items:center; gap:calc(8px * var(--s)); }\n.ap-btn{ background:linear-gradient(135deg,#f0d878,#c9973a); color:#100c1a; font-family:var(--font-display); font-weight:800; font-size:calc(12px * var(--s)); border:none; border-radius:calc(10px * var(--s)); padding:calc(9px * var(--s)) calc(14px * var(--s)); cursor:pointer; flex-shrink:0; }\n.ap-btn-outline{ background:transparent; border:1px solid rgba(196,181,253,.3); color:var(--ink); font-size:calc(11px * var(--s)); font-weight:700; border-radius:calc(10px * var(--s)); padding:calc(8px * var(--s)) calc(12px * var(--s)); cursor:pointer; }\n.ap-tab{ flex:1; text-align:center; border:1px solid rgba(196,181,253,.2); color:var(--ink-dim); font-size:calc(11px * var(--s)); font-weight:700; border-radius:calc(20px * var(--s)); padding:calc(7px * var(--s)) 0; cursor:pointer; }\n.ap-tab.is-active{ background:rgba(240,216,120,.16); border-color:rgba(240,216,120,.4); color:#f0d878; }\n.ap-btn-danger{ background:linear-gradient(135deg,#e2725f,#b4402f); color:#fff; }\n.ap-linked-row{ display:flex; justify-content:space-between; gap:calc(8px * var(--s)); padding:calc(6px * var(--s)) 0; border-bottom:1px solid rgba(196,181,253,.08); font-size:calc(12px * var(--s)); }\n.ap-linked-row span:first-child{ color:var(--ink); font-weight:600; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.ap-linked-row span:last-child{ color:var(--ink-dim); flex-shrink:0; }\n.ap-info-row{ display:flex; justify-content:space-between; padding:calc(6px * var(--s)) 0; border-bottom:1px solid rgba(196,181,253,.08); font-size:calc(12px * var(--s)); }\n.ap-info-row span:first-child{ color:var(--ink-dim); }\n.ap-info-row span:last-child{ color:var(--ink); font-weight:600; }\n.ap-task-row{ display:flex; align-items:center; gap:calc(8px * var(--s)); background:rgba(16,12,26,.4); border-radius:calc(10px * var(--s)); padding:calc(8px * var(--s)); margin-bottom:calc(8px * var(--s)); }\n.ap-task-icon{ width:calc(34px * var(--s)); height:calc(34px * var(--s)); border-radius:calc(8px * var(--s)); background:rgba(196,181,253,.14); flex-shrink:0; object-fit:cover; }\n.ap-task-actions{ display:flex; gap:calc(6px * var(--s)); flex-shrink:0; }\n.ap-task-actions span{ cursor:pointer; font-size:calc(14px * var(--s)); color:var(--ink-dim); }\n/* Broadcast */\n.ap-bc-note{ font-size:calc(11px * var(--s)); color:var(--ink-dim); margin-top:calc(8px * var(--s)); line-height:1.4; }\n.ap-bc-btn{ margin-bottom:calc(14px * var(--s)); }\n.ap-bc-btn > .ap-input{ margin-top:calc(8px * var(--s)); }\n.ap-bc-btn .ap-row .ap-input{ flex:1; min-width:0; }\n.ap-bc-del{ cursor:pointer; flex-shrink:0; font-size:calc(15px * var(--s)); padding:0 calc(4px * var(--s)); }\n.ap-bc-add{ display:inline-flex; align-items:center; background:rgba(255,255,255,.04); border:1px solid rgba(196,181,253,.28); color:var(--ink); font-size:calc(12px * var(--s)); font-weight:700; border-radius:999px; padding:calc(9px * var(--s)) calc(16px * var(--s)); cursor:pointer; }\n.ap-bc-check{ display:flex; align-items:center; gap:calc(8px * var(--s)); font-size:calc(12px * var(--s)); color:var(--ink); margin-top:calc(12px * var(--s)); }\n.ap-bc-hist{ font-size:calc(11px * var(--s)); padding:calc(8px * var(--s)) 0; border-bottom:1px solid rgba(196,181,253,.08); }\n.ap-bc-hist-msg{ color:var(--ink); font-weight:600; margin:calc(4px * var(--s)) 0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n/* Users Promo Orders */\n.ap-po-row{ background:rgba(16,12,26,.4); border-radius:calc(10px * var(--s)); padding:calc(10px * var(--s)); margin-bottom:calc(8px * var(--s)); }\n.ap-po-head{ display:flex; justify-content:space-between; gap:calc(8px * var(--s)); font-size:calc(10px * var(--s)); color:var(--ink-dim); }\n.ap-po-user{ cursor:pointer; text-decoration:underline; flex-shrink:0; }\n.ap-po-title{ font-size:calc(12.5px * var(--s)); font-weight:800; color:var(--ink); margin-top:calc(5px * var(--s)); overflow-wrap:anywhere; }\n.ap-po-desc{ font-size:calc(11px * var(--s)); color:var(--ink-dim); margin-top:calc(2px * var(--s)); overflow-wrap:anywhere; }\n.ap-po-link{ display:block; font-size:calc(10.5px * var(--s)); color:#8cc2ff; margin-top:calc(3px * var(--s)); overflow-wrap:anywhere; cursor:pointer; }\n.ap-po-meta{ font-size:calc(10.5px * var(--s)); color:var(--ink-dim); margin-top:calc(6px * var(--s)); }\n.ap-po-meta b{ color:var(--ink); }\n.ap-po-reason{ font-size:calc(10.5px * var(--s)); color:#ef8b7a; margin-top:calc(6px * var(--s)); overflow-wrap:anywhere; }\n.ap-po-actions{ display:flex; gap:calc(6px * var(--s)); margin-top:calc(10px * var(--s)); }\n.ap-po-actions > *{ flex:1; }\n.ap-po-post{ display:flex; gap:calc(9px * var(--s)); margin-top:calc(6px * var(--s)); }\n.ap-po-post img{ width:calc(54px * var(--s)); height:calc(54px * var(--s)); border-radius:calc(8px * var(--s)); object-fit:cover; flex-shrink:0; background:rgba(196,181,253,.1); }\n.ap-po-post-body{ flex:1; min-width:0; }\n.ap-po-post .ap-po-title{ margin-top:0; }\n.ap-po-clamp{ display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; white-space:pre-line; }\n.ap-po-note{ font-size:calc(10.5px * var(--s)); color:#f3c95a; margin-top:calc(6px * var(--s)); }\n#modal-admin .ap-po-reject-input{ margin-top:calc(10px * var(--s)); }\n#modal-admin button:disabled, #modal-admin-broadcast button:disabled{ opacity:.45; cursor:default; }\n#modal-admin-broadcast{ z-index:205; }\n/* the Admin Panel is one long list: this arrow shows after a screen of scrolling and goes back to the start */\n#ap-top-btn{\n  position:fixed; right:calc(16px * var(--s)); bottom:calc(20px * var(--s) + env(safe-area-inset-bottom, 0px)); z-index:1;\n  width:calc(46px * var(--s)); height:calc(46px * var(--s)); padding:0; border-radius:50%; cursor:pointer;\n  display:flex; align-items:center; justify-content:center;\n  color:#f0d878; background:#1b1530; border:1px solid rgba(240,216,120,.6); box-shadow:0 calc(4px * var(--s)) calc(14px * var(--s)) rgba(0,0,0,.45);\n  opacity:0; visibility:hidden; transition:opacity .2s, visibility .2s;\n}\n#ap-top-btn.is-visible{ opacity:1; visibility:visible; }\n#ap-top-btn svg{ width:calc(22px * var(--s)); height:calc(22px * var(--s)); }\n/* room under the last card, so the arrow does not cover it */\n#modal-admin .ap-wrap{ padding-bottom:calc(84px * var(--s)); }\n#modal-admin .ap-back{ display:inline-flex; align-items:center; gap:calc(6px * var(--s)); }\n#modal-admin .ap-back svg{ width:calc(18px * var(--s)); height:calc(18px * var(--s)); flex-shrink:0; color:#f0d878; margin:calc(-3px * var(--s)) 0; }\n";
  document.head.appendChild(style);
  var holder = document.createElement('div');
  holder.innerHTML = "  <!-- Admin Panel -->\n  <div class=\"modal-overlay\" id=\"modal-admin\" data-no-i18n>\n    <button id=\"ap-top-btn\" type=\"button\" aria-label=\"Back to top\" onclick=\"adminScrollToTop()\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 20V4\"/><path d=\"m5 11 7-7 7 7\"/></svg></button>\n    <div class=\"ap-wrap\">\n      <div style=\"display:flex;align-items:center;justify-content:space-between;margin-bottom:calc(16px * var(--s));\">\n        <button class=\"ap-btn-outline ap-back\" onclick=\"closeModal('modal-admin')\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 12H4\"/><path d=\"m11 5-7 7 7 7\"/></svg>Back</button>\n        <div style=\"font-family:var(--font-display);font-weight:800;font-size:calc(16px * var(--s));color:#f0d878;\">Admin</div>\n        <span style=\"width:calc(60px * var(--s));\"></span>\n      </div>\n\n      <!-- Admin: Find User -->\n      <div class=\"ap-card\">\n        <h2 class=\"ap-title\">\ud83d\udd0d Find User</h2>\n        <div class=\"ap-row\">\n          <input class=\"ap-input\" id=\"ap-find-input\" placeholder=\"Telegram ID\" inputmode=\"numeric\">\n          <button class=\"ap-btn\" onclick=\"adminFindUser()\">Search</button>\n        </div>\n        <div id=\"ap-find-result\" style=\"display:none;margin-top:calc(14px * var(--s));padding-top:calc(14px * var(--s));border-top:1px solid rgba(196,181,253,.1);\">\n          <div id=\"ap-find-name\" style=\"font-weight:700;font-size:calc(13px * var(--s));color:var(--ink);margin-bottom:calc(10px * var(--s));\">\u2014</div>\n          <div class=\"ap-row\">\n            <div style=\"flex:1;\">\n              <label class=\"ap-label\">Coins (Exchangeable)</label>\n              <input class=\"ap-input\" id=\"ap-find-coins\" inputmode=\"decimal\" oninput=\"adminRenderTotalCoins()\">\n            </div>\n          </div>\n          <div class=\"ap-row\" style=\"margin-top:calc(8px * var(--s));\">\n            <div style=\"flex:1;\">\n              <label class=\"ap-label\">Locked Coins (Deposited)</label>\n              <input class=\"ap-input\" id=\"ap-find-locked\" inputmode=\"decimal\" oninput=\"adminRenderTotalCoins()\">\n            </div>\n          </div>\n          <div class=\"ap-row\" style=\"margin-top:calc(8px * var(--s));\">\n            <div style=\"flex:1;\">\n              <label class=\"ap-label\">Gram</label>\n              <input class=\"ap-input\" id=\"ap-find-gram\" inputmode=\"decimal\">\n            </div>\n          </div>\n          <div class=\"ap-info-row\" style=\"border-bottom:none;margin-top:calc(4px * var(--s));\"><span>Total Coins</span><span id=\"ap-find-total-coins\">0</span></div>\n          <button class=\"ap-btn\" style=\"width:100%;margin-top:calc(10px * var(--s));box-sizing:border-box;\" onclick=\"adminSaveBalance()\">Save Balance</button>\n          <div style=\"margin-top:calc(14px * var(--s));\">\n            <div class=\"ap-info-row\"><span>Registered</span><span id=\"ap-find-registered\">\u2014</span></div>\n            <div class=\"ap-info-row\"><span>Invited by</span><span id=\"ap-find-invited-by\">\u2014</span></div>\n            <div class=\"ap-info-row\"><span>Ads Watched</span><span id=\"ap-find-ads\">0</span></div>\n            <div class=\"ap-info-row\"><span>Invites</span><span id=\"ap-find-invites\">0</span></div>\n            <div class=\"ap-info-row\"><span>Active Invites</span><span id=\"ap-find-active-invites\">0</span></div>\n            <div class=\"ap-info-row\"><span>Ads by Active Referrals</span><span id=\"ap-find-ref-ads-active\">0</span></div>\n            <div class=\"ap-info-row\"><span>Ads by Inactive Referrals</span><span id=\"ap-find-ref-ads-inactive\">0</span></div>\n            <div class=\"ap-info-row\"><span>Ads by All Referrals</span><span id=\"ap-find-ref-ads-all\">0</span></div>\n            <div class=\"ap-info-row\"><span>Referrals Commission</span><span id=\"ap-find-referral-commission\">0</span></div>\n            <div class=\"ap-info-row\"><span>Total Speed</span><span id=\"ap-find-speed\">+0 Coins/hr</span></div>\n            <div class=\"ap-info-row\"><span>Total Deposit</span><span id=\"ap-find-deposit\">0 Gram</span></div>\n            <div class=\"ap-info-row\"><span>Total Withdraw</span><span id=\"ap-find-withdraw\">0 Gram</span></div>\n            <div class=\"ap-info-row\" style=\"border-bottom:none;\"><span>Status</span><span id=\"ap-find-status\">\u2014</span></div>\n            <label class=\"ap-label\" style=\"margin-top:calc(12px * var(--s));\">Linked Accounts</label>\n            <div id=\"ap-find-linked\"></div>\n            <button class=\"ap-btn ap-btn-danger\" id=\"ap-find-ban-linked\" style=\"display:none;width:100%;margin-top:calc(10px * var(--s));box-sizing:border-box;\" onclick=\"adminBanLinked()\">Ban All Linked</button>\n          </div>\n        </div>\n      </div>\n\n      <!-- Admin: Ban User -->\n      <div class=\"ap-card\">\n        <h2 class=\"ap-title\">\ud83d\udeab Ban User</h2>\n        <label class=\"ap-label\">Telegram ID</label>\n        <input class=\"ap-input\" id=\"ap-ban-id\" placeholder=\"Telegram ID\" inputmode=\"numeric\">\n        <div class=\"ap-row\" style=\"margin-top:calc(12px * var(--s));\">\n          <button class=\"ap-btn ap-btn-danger\" style=\"flex:1;\" onclick=\"adminSetBan(true)\">Ban</button>\n          <button class=\"ap-btn-outline\" style=\"flex:1;\" onclick=\"adminSetBan(false)\">Unban</button>\n        </div>\n        <button class=\"ap-btn-outline\" id=\"ap-ban-history-btn\" style=\"width:100%;margin-top:calc(8px * var(--s));box-sizing:border-box;\" onclick=\"adminToggleBannedList()\">Banned Users</button>\n        <div id=\"ap-ban-list\" style=\"margin-top:calc(14px * var(--s));display:none;\"></div>\n      </div>\n\n      <!-- Admin: Tasks -->\n      <div class=\"ap-card\">\n        <h2 class=\"ap-title\">\ud83d\uddc2 Tasks \u2014 Special / Partner</h2>\n        <button class=\"ap-btn\" style=\"width:100%;margin-top:calc(12px * var(--s));box-sizing:border-box;\" onclick=\"adminOpenTaskModal(null)\">+ Add A Task</button>\n        <button class=\"ap-btn-outline\" id=\"ap-tasks-history-btn\" style=\"width:100%;margin-top:calc(8px * var(--s));box-sizing:border-box;\" onclick=\"adminToggleTasksList()\">Show Tasks</button>\n        <div id=\"ap-tasks-section\" style=\"display:none;margin-top:calc(14px * var(--s));\">\n          <div class=\"ap-row\">\n            <div class=\"ap-tab ap-task-tab is-active\" data-section=\"special\" onclick=\"adminSwitchTaskTab('special')\">Special</div>\n            <div class=\"ap-tab ap-task-tab\" data-section=\"partner\" onclick=\"adminSwitchTaskTab('partner')\">Partner</div>\n          </div>\n          <div id=\"ap-tasks-list\" style=\"margin-top:calc(12px * var(--s));\"></div>\n        </div>\n      </div>\n\n      <!-- Admin: Promo Code -->\n      <div class=\"ap-card\">\n        <h2 class=\"ap-title\">\ud83c\udff7 Create Promo Code</h2>\n        <label class=\"ap-label\">Code</label>\n        <input class=\"ap-input\" id=\"ap-promo-code\" placeholder=\"e.g. MINERX2026\">\n        <div class=\"ap-row\" style=\"margin-top:calc(10px * var(--s));\">\n          <div style=\"flex:1;\">\n            <label class=\"ap-label\">Reward</label>\n            <input class=\"ap-input\" id=\"ap-promo-reward\" inputmode=\"decimal\" placeholder=\"e.g. 500\">\n          </div>\n          <div style=\"flex:1;\">\n            <label class=\"ap-label\">Currency</label>\n            <select class=\"ap-input\" id=\"ap-promo-currency\">\n              <option value=\"coins\">Coins</option>\n              <option value=\"gram\">Gram</option>\n            </select>\n          </div>\n        </div>\n        <label class=\"ap-label\" style=\"margin-top:calc(10px * var(--s));\">Usage Limit (blank = unlimited)</label>\n        <input class=\"ap-input\" id=\"ap-promo-maxuses\" inputmode=\"numeric\" placeholder=\"e.g. 500\">\n        <button class=\"ap-btn\" style=\"width:100%;margin-top:calc(12px * var(--s));box-sizing:border-box;\" onclick=\"adminCreatePromo()\">Create</button>\n        <button class=\"ap-btn-outline\" id=\"ap-promo-history-btn\" style=\"width:100%;margin-top:calc(8px * var(--s));box-sizing:border-box;\" onclick=\"adminTogglePromoHistory()\">Show History</button>\n        <div id=\"ap-promo-list\" style=\"margin-top:calc(14px * var(--s));display:none;\"></div>\n      </div>\n\n      <!-- Admin: Tracking Links -->\n      <div class=\"ap-card\">\n        <h2 class=\"ap-title\">\ud83d\udd17 Tracking Links</h2>\n        <label class=\"ap-label\">Name</label>\n        <input class=\"ap-input\" id=\"ap-trk-name\" placeholder=\"For Example: MinerXRealm Ads\" maxlength=\"60\">\n        <button class=\"ap-btn\" style=\"width:100%;margin-top:calc(12px * var(--s));box-sizing:border-box;\" onclick=\"adminCreateTrackingLink()\">Create Link</button>\n        <button class=\"ap-btn-outline\" id=\"ap-trk-list-btn\" style=\"width:100%;margin-top:calc(8px * var(--s));box-sizing:border-box;\" onclick=\"adminToggleTrackingList()\">Show Links</button>\n        <div id=\"ap-trk-list\" style=\"margin-top:calc(14px * var(--s));display:none;\"></div>\n      </div>\n\n      <!-- Admin: Deposit Bonus -->\n      <div class=\"ap-card\">\n        <h2 class=\"ap-title\">\ud83c\udf81 Deposit Bonus</h2>\n        <div class=\"ap-info-row\"><span>Status</span><span id=\"ap-bonus-status\">\u2014</span></div>\n        <div class=\"ap-info-row\" style=\"border-bottom:none;\"><span>Ends (UTC)</span><span id=\"ap-bonus-ends\">\u2014</span></div>\n        <div class=\"ap-row\" style=\"margin-top:calc(10px * var(--s));\">\n          <div style=\"flex:1;\">\n            <label class=\"ap-label\">Bonus (%)</label>\n            <input class=\"ap-input\" id=\"ap-bonus-percent\" inputmode=\"numeric\" placeholder=\"5 to 200\">\n          </div>\n          <div style=\"flex:1;\">\n            <label class=\"ap-label\">Duration (days)</label>\n            <input class=\"ap-input\" id=\"ap-bonus-days\" inputmode=\"numeric\" value=\"7\">\n          </div>\n        </div>\n        <div class=\"ap-row\" style=\"margin-top:calc(12px * var(--s));\">\n          <button class=\"ap-btn\" style=\"flex:1;\" onclick=\"adminStartDepositBonus()\">Start</button>\n          <button class=\"ap-btn-outline\" style=\"flex:1;\" onclick=\"adminStopDepositBonus()\">Stop</button>\n        </div>\n      </div>\n\n      <!-- Admin: The Ambassador -->\n      <div class=\"ap-card\">\n        <h2 class=\"ap-title\">\u2b50 The Ambassador</h2>\n        <label class=\"ap-label\">Telegram ID</label>\n        <input class=\"ap-input\" id=\"ap-amb-id\" placeholder=\"Telegram ID\" inputmode=\"numeric\">\n        <label class=\"ap-label\" style=\"margin-top:calc(10px * var(--s));\">Speed (Coins/hr)</label>\n        <input class=\"ap-input\" id=\"ap-amb-speed\" inputmode=\"numeric\" placeholder=\"e.g. 1000\">\n        <label class=\"ap-label\" style=\"margin-top:calc(10px * var(--s));\">Value ($)</label>\n        <input class=\"ap-input\" id=\"ap-amb-value\" inputmode=\"decimal\" placeholder=\"e.g. 50 (empty = unchanged)\">\n        <div class=\"ap-row\" style=\"margin-top:calc(12px * var(--s));\">\n          <button class=\"ap-btn\" style=\"flex:1;\" onclick=\"adminAmbassadorGrant()\">Grant / Update Speed</button>\n          <button class=\"ap-btn-outline\" style=\"flex:1;\" onclick=\"adminAmbassadorRevoke()\">Revoke</button>\n        </div>\n        <button class=\"ap-btn-outline\" id=\"ap-amb-history-btn\" style=\"width:100%;margin-top:calc(8px * var(--s));box-sizing:border-box;\" onclick=\"adminToggleAmbassadorHistory()\">Show History</button>\n        <div id=\"ap-amb-list\" style=\"margin-top:calc(14px * var(--s));display:none;\"></div>\n      </div>\n\n      <!-- Admin: Stuck Withdrawals -->\n      <div class=\"ap-card\">\n        <h2 class=\"ap-title\">\ud83d\udcb8 Stuck Withdrawals</h2>\n        <div style=\"font-size:calc(11px * var(--s));color:var(--ink-dim);\">Pending requests that never reached you are sent to you again with their buttons.</div>\n        <button class=\"ap-btn\" id=\"ap-wd-resend-btn\" style=\"width:100%;margin-top:calc(12px * var(--s));box-sizing:border-box;\" onclick=\"adminResendStuckWithdrawals()\">Resend Stuck Withdrawals</button>\n      </div>\n\n      <!-- Admin: Users Promo Orders (from the Promotion page) -->\n      <div class=\"ap-card\">\n        <h2 class=\"ap-title\">\ud83d\udce3 Users Promo Orders</h2>\n        <div class=\"ap-bc-note\" style=\"margin-top:0;\">Orders from the Promotion page. Approve puts a task live in Special, publishes a post in MinerXRealm News, or puts a bot broadcast in \ud83d\udce2 Broadcast \u2192 Paid ads; Reject refunds the user in full.</div>\n        <button class=\"ap-btn-outline\" id=\"ap-po-btn\" style=\"width:100%;margin-top:calc(12px * var(--s));box-sizing:border-box;\" onclick=\"adminTogglePromoOrders()\">Show Orders</button>\n        <div id=\"ap-po-section\" style=\"display:none;margin-top:calc(14px * var(--s));\">\n          <div class=\"ap-row\">\n            <div class=\"ap-tab ap-po-tab is-active\" data-tab=\"pending\" onclick=\"adminSwitchPromoOrdersTab('pending')\">Pending</div>\n            <div class=\"ap-tab ap-po-tab\" data-tab=\"approved\" onclick=\"adminSwitchPromoOrdersTab('approved')\">Approved</div>\n            <div class=\"ap-tab ap-po-tab\" data-tab=\"rejected\" onclick=\"adminSwitchPromoOrdersTab('rejected')\">Rejected</div>\n          </div>\n          <div id=\"ap-po-list\" style=\"margin-top:calc(12px * var(--s));\"></div>\n        </div>\n      </div>\n\n      <!-- Admin: Broadcast (opens the Broadcast screen) -->\n      <div class=\"ap-card\">\n        <h2 class=\"ap-title\">\ud83d\udce2 Broadcast</h2>\n        <div class=\"ap-bc-note\" style=\"margin-top:0;\">Send a message from the bot to every user.</div>\n        <button class=\"ap-btn\" style=\"width:100%;margin-top:calc(12px * var(--s));box-sizing:border-box;\" onclick=\"adminOpenBroadcast()\">Open Broadcast</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- Admin Task Editor Modal -->\n  <div class=\"modal-overlay\" id=\"modal-admin-task\" style=\"z-index:210;\" data-no-i18n>\n    <div class=\"ap-card\" style=\"width:100%;max-width:calc(360px * var(--s));max-height:88vh;overflow-y:auto;\">\n      <div style=\"display:flex;align-items:center;justify-content:space-between;margin-bottom:calc(10px * var(--s));\">\n        <div class=\"ap-title\" id=\"ap-task-modal-title\" style=\"margin:0;\">Add A Task</div>\n        <button class=\"ap-btn-outline\" onclick=\"closeModal('modal-admin-task')\">\u2715</button>\n      </div>\n      <label class=\"ap-label\">Task Name</label>\n      <input class=\"ap-input\" id=\"ap-task-title\" placeholder=\"e.g. Follow our X account\">\n      <label class=\"ap-label\" style=\"margin-top:calc(10px * var(--s));\">Description</label>\n      <input class=\"ap-input\" id=\"ap-task-desc\" placeholder=\"Short text shown under the title\">\n      <label class=\"ap-label\" style=\"margin-top:calc(10px * var(--s));\">Link</label>\n      <input class=\"ap-input\" id=\"ap-task-link\" placeholder=\"https://...\">\n      <label class=\"ap-label\" style=\"margin-top:calc(10px * var(--s));\">Show In</label>\n      <div class=\"ap-row\">\n        <div class=\"ap-tab\" id=\"ap-task-section-special\" onclick=\"adminSetTaskFormSection('special')\">Special</div>\n        <div class=\"ap-tab\" id=\"ap-task-section-partner\" onclick=\"adminSetTaskFormSection('partner')\">Partner</div>\n      </div>\n      <div class=\"ap-row\" style=\"margin-top:calc(10px * var(--s));\">\n        <div style=\"flex:1;\">\n          <label class=\"ap-label\">Reward (Coins)</label>\n          <input class=\"ap-input\" id=\"ap-task-reward\" inputmode=\"numeric\" placeholder=\"e.g. 20\">\n        </div>\n        <div style=\"flex:1;\">\n          <label class=\"ap-label\">Max Claims (blank = \u221e)</label>\n          <input class=\"ap-input\" id=\"ap-task-maxclaims\" inputmode=\"numeric\" placeholder=\"e.g. 1000\">\n        </div>\n      </div>\n      <label class=\"ap-label\" style=\"margin-top:calc(10px * var(--s));\">Task Image</label>\n      <div class=\"ap-row\">\n        <div id=\"ap-task-icon-preview\" style=\"width:calc(56px * var(--s));height:calc(56px * var(--s));border-radius:calc(12px * var(--s));background-size:cover;background-position:center;border:calc(1.5px * var(--s)) dashed rgba(196,181,253,.35);flex-shrink:0;\"></div>\n        <label class=\"ap-btn-outline\" style=\"flex:1;text-align:center;\">\n          Upload\n          <input type=\"file\" accept=\"image/*\" style=\"display:none;\" onchange=\"adminHandleTaskImageInput(this)\">\n        </label>\n      </div>\n      <div class=\"ap-row\" style=\"margin-top:calc(16px * var(--s));\">\n        <button class=\"ap-btn-outline\" style=\"flex:1;\" onclick=\"closeModal('modal-admin-task')\">Cancel</button>\n        <button class=\"ap-btn\" style=\"flex:1;\" onclick=\"adminSaveTask()\">Save Task</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- Admin Broadcast screen (opened from the Admin Panel; Back returns to it) -->\n  <div class=\"modal-overlay\" id=\"modal-admin-broadcast\" data-no-i18n>\n    <div class=\"ap-wrap\">\n      <div style=\"display:flex;align-items:center;justify-content:space-between;margin-bottom:calc(16px * var(--s));\">\n        <button class=\"ap-btn-outline\" onclick=\"closeModal('modal-admin-broadcast')\">\u2190 Back</button>\n        <div style=\"font-family:var(--font-display);font-weight:800;font-size:calc(16px * var(--s));color:#f0d878;\">\ud83d\udce2 Broadcast</div>\n        <span style=\"width:calc(60px * var(--s));\"></span>\n      </div>\n      <div class=\"ap-card\">\n        <div class=\"ap-bc-note\" style=\"margin-top:0;\">Send your message to the bot, reply to it with /broadcast, then tap Refresh. Or load a paid ad from Paid ads below.</div>\n        <div id=\"ap-bc-state\" style=\"margin-top:calc(10px * var(--s));\"></div>\n        <div id=\"ap-bc-compose\" style=\"display:none;margin-top:calc(12px * var(--s));\">\n          <label class=\"ap-label\" id=\"ap-bc-buttons-label\">Buttons</label>\n          <div id=\"ap-bc-buttons\"></div>\n          <button class=\"ap-bc-add\" id=\"ap-bc-add-btn\" onclick=\"adminBroadcastAddButton()\">+ Add a button (optional)</button>\n          <div class=\"ap-bc-note\" id=\"ap-bc-ad-button\" style=\"display:none;margin-top:0;\"></div>\n          <label class=\"ap-bc-check\"><input type=\"checkbox\" id=\"ap-bc-silent\" onchange=\"adminBroadcastEdited()\"> Silent (no notification sound)</label>\n          <button class=\"ap-btn-outline\" id=\"ap-bc-preview-btn\" style=\"width:100%;margin-top:calc(12px * var(--s));box-sizing:border-box;\" onclick=\"adminBroadcastPreview()\">Send Preview</button>\n          <button class=\"ap-btn\" id=\"ap-bc-start-btn\" style=\"width:100%;margin-top:calc(8px * var(--s));box-sizing:border-box;\" onclick=\"adminBroadcastStart()\">Start</button>\n          <div class=\"ap-bc-note\" id=\"ap-bc-start-hint\" style=\"display:none;\"></div>\n        </div>\n        <div class=\"ap-row\" id=\"ap-bc-controls\" style=\"display:none;margin-top:calc(12px * var(--s));\">\n          <button class=\"ap-btn-outline\" id=\"ap-bc-pause-btn\" style=\"flex:1;\" onclick=\"adminBroadcastControl('pause')\">Pause</button>\n          <button class=\"ap-btn\" id=\"ap-bc-resume-btn\" style=\"flex:1;\" onclick=\"adminBroadcastControl('resume')\">Resume</button>\n          <button class=\"ap-btn ap-btn-danger\" id=\"ap-bc-cancel-btn\" style=\"flex:1;\" onclick=\"adminBroadcastControl('cancel')\">Cancel</button>\n        </div>\n        <button class=\"ap-btn-outline\" id=\"ap-bc-refresh-btn\" style=\"width:100%;margin-top:calc(8px * var(--s));box-sizing:border-box;\" onclick=\"adminBroadcastRefresh()\">Refresh</button>\n        <button class=\"ap-btn-outline\" id=\"ap-bc-history-btn\" style=\"width:100%;margin-top:calc(8px * var(--s));box-sizing:border-box;\" onclick=\"adminToggleBroadcastHistory()\">Show History</button>\n        <div id=\"ap-bc-history\" style=\"display:none;margin-top:calc(14px * var(--s));\"></div>\n      </div>\n      <div class=\"ap-card\" id=\"ap-bc-ads-card\" style=\"display:none;\">\n        <h2 class=\"ap-title\">\ud83d\udcb0 Paid ads</h2>\n        <div class=\"ap-bc-note\" style=\"margin-top:0;margin-bottom:calc(10px * var(--s));\">Approved Bot broadcast orders, oldest first. Load one, send a preview, then Start.</div>\n        <div id=\"ap-bc-ads\"></div>\n      </div>\n    </div>\n  </div>";
  // the windows go where they were in the page, before the Upgrade Storage window
  var before = document.getElementById('modal-upgrade-storage');
  while (holder.firstChild) before.parentNode.insertBefore(holder.firstChild, before);
  // like every other window (set up at start, before these existed): a tap outside closes it
  ['modal-admin', 'modal-admin-task', 'modal-admin-broadcast'].forEach(function(id){
    var overlay = document.getElementById(id);
    overlay.addEventListener('click', function(e){
      if (e.target === overlay){ overlay.classList.remove('is-open'); }
    });
  });
  var panel = document.getElementById('modal-admin');
  var topBtn = document.getElementById('ap-top-btn');
  panel.addEventListener('scroll', function(){
    topBtn.classList.toggle('is-visible', panel.scrollTop > panel.clientHeight);
  }, { passive: true });
})();
function adminScrollToTop(){
  document.getElementById('modal-admin').scrollTo({ top: 0, behavior: areAnimationsEnabled() ? 'smooth' : 'auto' });
}

// Admin Panel
var adminPanelState = {
  currentTaskTab: 'special',
  tasks: { special: [], partner: [] },
  tasksFetched: { special: false, partner: false },
  tasksListShown: false,
  editingTaskId: null,
  taskIconDataUrl: null,
  taskFormSection: 'special',
  taskChannelId: null,
  foundUser: null,
  promoListFetched: false,
  trackingListFetched: false,
  ambListFetched: false,
  bannedListFetched: false
};
function adminApiPost(path, extraBody, onSuccess, onError){
  var initData = getTelegramInitData();
  if (!initData) return;
  var body = { initData: initData };
  for (var k in extraBody){ if (extraBody.hasOwnProperty(k)) body[k] = extraBody[k]; }
  fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  .then(function(res){ return res.json().then(function(data){ return { ok: res.ok, data: data }; }); })
  .then(function(r){
    if (!r.ok){
      if (onError) onError(r.data || {});
      // the server takes the admin's login for 24 hours after the app was opened: shown last, over the action's own message
      if (r.data && r.data.error === 'init_data_expired') adminToast('Session expired: close and reopen the app');
      return;
    }
    if (onSuccess) onSuccess(r.data || {});
  })
  .catch(function(){ if (onError) onError({ error: 'network_error' }); });
}
function adminToast(message){
  showAppToast({ title: 'Admin', amount: message });
}

// Admin: Find User
function adminFindUser(){
  var idInput = document.getElementById('ap-find-input');
  var id = parseInt(idInput.value, 10);
  if (!Number.isInteger(id)){ adminToast('Enter a valid Telegram ID'); return; }
  adminApiPost('/api/admin/user/find', { target_id: id }, function(data){
    adminPanelState.foundUser = data;
    document.getElementById('ap-find-result').style.display = '';
    document.getElementById('ap-find-name').textContent = data.username ? ('@' + data.username) : ('Player ' + data.telegram_id);
    var locked = Number(data.locked_coins) || 0;
    document.getElementById('ap-find-coins').value = Math.round(Math.max(0, data.coins - locked));
    document.getElementById('ap-find-locked').value = Math.round(locked);
    adminRenderTotalCoins();
    document.getElementById('ap-find-gram').value = Number(data.gram).toFixed(3);
    document.getElementById('ap-find-registered').textContent = data.registered_date;
    // tapping the inviter's ID opens that account in Find User; an account from a tracking link shows the link's code
    var invitedByEl = document.getElementById('ap-find-invited-by');
    var inviterId = Number(data.invited_by) || 0;
    invitedByEl.textContent = inviterId ? String(inviterId) : (data.tracking_code ? 'trk_' + data.tracking_code : 'None');
    invitedByEl.style.cursor = inviterId ? 'pointer' : '';
    invitedByEl.style.textDecoration = inviterId ? 'underline' : '';
    invitedByEl.onclick = inviterId ? function(){ idInput.value = inviterId; adminFindUser(); } : null;
    document.getElementById('ap-find-ads').textContent = Number(data.ads_watched || 0).toLocaleString('en-US');
    document.getElementById('ap-find-invites').textContent = data.invites;
    document.getElementById('ap-find-active-invites').textContent = data.active_invites;
    var refAdsActive = Number(data.referral_ads_active || 0), refAdsInactive = Number(data.referral_ads_inactive || 0);
    document.getElementById('ap-find-ref-ads-active').textContent = refAdsActive.toLocaleString('en-US');
    document.getElementById('ap-find-ref-ads-inactive').textContent = refAdsInactive.toLocaleString('en-US');
    document.getElementById('ap-find-ref-ads-all').textContent = (refAdsActive + refAdsInactive).toLocaleString('en-US');
    document.getElementById('ap-find-referral-commission').textContent = Number(data.referral_commission_total).toLocaleString('en-US', { maximumFractionDigits: 0 });
    document.getElementById('ap-find-speed').textContent = '+' + Number(data.total_speed).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' Coins/hr';
    document.getElementById('ap-find-deposit').textContent = Number(data.total_deposit_gram).toFixed(3) + ' Gram';
    document.getElementById('ap-find-withdraw').textContent = formatWithdrawGram(data.total_withdraw_gram) + ' Gram';
    renderAdminFoundUserBan(data);
  }, function(){
    adminPanelState.foundUser = null;
    document.getElementById('ap-find-result').style.display = 'none';
    adminToast('User not found');
  });
}
function renderAdminFoundUserBan(data){
  var statusEl = document.getElementById('ap-find-status');
  statusEl.textContent = data.banned_date ? ('🚫 Banned (' + data.banned_date + ')') : '✅ Active';
  statusEl.style.color = data.banned_date ? '#e2725f' : '';
  var linked = data.linked_accounts || [];
  var list = document.getElementById('ap-find-linked');
  list.innerHTML = linked.length ? linked.map(function(a){
    var name = a.username ? ('@' + a.username) : ('Player ' + a.telegram_id);
    return '<div class="ap-linked-row"><span>' + escapeHtmlClient(name) + ' · ' + Number(a.telegram_id) + '</span><span>' + Number(a.ads_watched).toLocaleString('en-US') + ' Ads</span></div>';
  }).join('') : '<div style="font-size:calc(12px * var(--s));color:var(--ink-dim);">—</div>';
  document.getElementById('ap-find-ban-linked').style.display = linked.length ? '' : 'none';
}
// re-reads the found user so Status and Linked Accounts show the result of a ban
function adminRefreshFoundUser(telegramId){
  var found = adminPanelState.foundUser;
  if (!found || (telegramId !== undefined && found.telegram_id !== telegramId && !(found.linked_accounts || []).some(function(a){ return a.telegram_id === telegramId; }))) return;
  adminApiPost('/api/admin/user/find', { target_id: found.telegram_id }, function(data){
    adminPanelState.foundUser = data;
    renderAdminFoundUserBan(data);
  });
}
// Coins (exchangeable) + Locked Coins (deposited) = the user's coin balance
function adminRenderTotalCoins(){
  var free = Number(document.getElementById('ap-find-coins').value) || 0;
  var locked = Number(document.getElementById('ap-find-locked').value) || 0;
  document.getElementById('ap-find-total-coins').textContent = Math.round(free + locked).toLocaleString('en-US');
}
function adminSaveBalance(){
  if (!adminPanelState.foundUser) return;
  var coins = Number(document.getElementById('ap-find-coins').value);
  var locked = Number(document.getElementById('ap-find-locked').value);
  var gram = Number(document.getElementById('ap-find-gram').value);
  if (!Number.isFinite(coins) || coins < 0 || !Number.isFinite(locked) || locked < 0 || !Number.isFinite(gram) || gram < 0){ adminToast('Invalid amount'); return; }
  adminApiPost('/api/admin/user/edit_balance', { target_id: adminPanelState.foundUser.telegram_id, coins: coins, locked_coins: locked, gram: gram }, function(){
    adminToast('Balance updated');
  }, function(){
    adminToast('Failed to update balance');
  });
}

// Admin: Ban User
function adminSetBan(ban){
  var id = parseInt(document.getElementById('ap-ban-id').value, 10);
  if (!Number.isInteger(id)){ adminToast('Enter a valid Telegram ID'); return; }
  adminApiPost('/api/admin/user/ban', { target_id: id, banned: ban }, function(){
    adminToast(ban ? 'User banned' : 'User unbanned');
    if (adminPanelState.bannedListFetched) adminFetchBannedList();
    adminRefreshFoundUser(id);
  }, function(err){
    adminToast(err.error === 'user_not_found' ? 'User not found' : (ban ? 'Failed to ban' : 'Failed to unban'));
  });
}
function adminBanLinked(){
  var found = adminPanelState.foundUser;
  if (!found) return;
  adminApiPost('/api/admin/user/ban_linked', { target_id: found.telegram_id }, function(data){
    adminToast(data.banned_count + ' account(s) banned');
    if (adminPanelState.bannedListFetched) adminFetchBannedList();
    adminRefreshFoundUser();
  }, function(){
    adminToast('Failed to ban linked accounts');
  });
}
function adminToggleBannedList(){
  var list = document.getElementById('ap-ban-list');
  var btn = document.getElementById('ap-ban-history-btn');
  if (!list) return;
  var showing = list.style.display !== 'none';
  if (showing){
    list.style.display = 'none';
    if (btn) btn.textContent = 'Banned Users';
    return;
  }
  list.style.display = '';
  if (btn) btn.textContent = 'Hide Banned Users';
  if (!adminPanelState.bannedListFetched){
    adminPanelState.bannedListFetched = true;
    adminFetchBannedList();
  }
}
function adminFetchBannedList(){
  adminApiPost('/api/admin/banned/list', {}, function(data){
    renderAdminBannedList(data.banned || []);
  });
}
function renderAdminBannedList(banned){
  var list = document.getElementById('ap-ban-list');
  if (!list) return;
  if (!banned.length){
    list.innerHTML = '<div style="font-size:calc(11px * var(--s));color:var(--ink-dim);text-align:center;padding:calc(10px * var(--s)) 0;">No banned users</div>';
    return;
  }
  list.innerHTML = banned.map(function(b){
    var name = b.username ? ('@' + b.username) : ('Player ' + b.telegram_id);
    return (
      '<div class="ap-task-row" style="cursor:pointer;" onclick="document.getElementById(\'ap-ban-id\').value=' + Number(b.telegram_id) + '">' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:calc(12px * var(--s));font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtmlClient(name) + '</div>' +
          '<div style="font-size:calc(10px * var(--s));color:var(--ink-dim);">ID: ' + Number(b.telegram_id) + ' · Banned ' + escapeHtmlClient(b.banned_date) + '</div>' +
        '</div>' +
      '</div>'
    );
  }).join('');
}

// Admin: Tasks
function adminToggleTasksList(){
  var section = document.getElementById('ap-tasks-section');
  var btn = document.getElementById('ap-tasks-history-btn');
  if (!section) return;
  var showing = section.style.display !== 'none';
  if (showing){
    section.style.display = 'none';
    adminPanelState.tasksListShown = false;
    if (btn) btn.textContent = 'Show Tasks';
    return;
  }
  section.style.display = '';
  adminPanelState.tasksListShown = true;
  if (btn) btn.textContent = 'Hide Tasks';
  if (!adminPanelState.tasksFetched[adminPanelState.currentTaskTab]){
    adminPanelState.tasksFetched[adminPanelState.currentTaskTab] = true;
    adminFetchTasks(adminPanelState.currentTaskTab);
  }
}
function adminSwitchTaskTab(section){
  adminPanelState.currentTaskTab = section;
  document.querySelectorAll('.ap-task-tab').forEach(function(t){
    t.classList.toggle('is-active', t.getAttribute('data-section') === section);
  });
  if (!adminPanelState.tasksFetched[section]){
    adminPanelState.tasksFetched[section] = true;
    adminFetchTasks(section);
  } else {
    renderAdminPanelTasks(section);
  }
}
function adminFetchTasks(section){
  adminApiPost('/api/admin/tasks/list', { section: section }, function(data){
    adminPanelState.tasks[section] = data.tasks || [];
    renderAdminPanelTasks(section);
  });
}
function renderAdminPanelTasks(section){
  if (adminPanelState.currentTaskTab !== section) return;
  var list = document.getElementById('ap-tasks-list');
  if (!list) return;
  var tasks = adminPanelState.tasks[section] || [];
  if (!tasks.length){
    list.innerHTML = '<div style="font-size:calc(11px * var(--s));color:var(--ink-dim);text-align:center;padding:calc(10px * var(--s)) 0;">No tasks yet</div>';
    return;
  }
  list.innerHTML = tasks.map(function(t){
    var iconHtml = t.icon_url
      ? '<img class="ap-task-icon" src="' + escapeHtmlClient(t.icon_url) + '" alt="">'
      : '<div class="ap-task-icon"></div>';
    var limitText = t.max_claims ? (t.claims_count + '/' + t.max_claims + ' claims') : (t.claims_count + ' claims');
    var isPinned = !!t.pinned_at;
    return (
      '<div class="ap-task-row">' + iconHtml +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:calc(12px * var(--s));font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (isPinned ? '📌 ' : '') + escapeHtmlClient(t.title) + '</div>' +
          '<div style="font-size:calc(10px * var(--s));color:var(--ink-dim);">+' + Number(t.reward_coins) + ' Coins · ' + limitText + '</div>' +
        '</div>' +
        '<div class="ap-task-actions">' +
          '<span onclick="adminTogglePinTask(' + Number(t.id) + ', ' + (!isPinned) + ')" title="' + (isPinned ? 'Unpin' : 'Pin to top') + '">' + (isPinned ? '📍' : '📌') + '</span>' +
          '<span onclick="adminOpenTaskModal(' + Number(t.id) + ')">✎</span>' +
          '<span onclick="adminDeleteTask(' + Number(t.id) + ')">🗑</span>' +
        '</div>' +
      '</div>'
    );
  }).join('');
}
function adminTogglePinTask(id, pin){
  adminApiPost('/api/admin/tasks/pin', { id: id, pin: pin }, function(){
    adminPanelState.tasksFetched[adminPanelState.currentTaskTab] = false;
    adminFetchTasks(adminPanelState.currentTaskTab);
  }, function(){
    adminToast('Failed to update pin');
  });
}
function adminDeleteTask(id){
  if (!window.confirm('Delete this task?')) return;
  adminApiPost('/api/admin/tasks/delete', { id: id }, function(){
    adminPanelState.tasksFetched[adminPanelState.currentTaskTab] = false;
    adminFetchTasks(adminPanelState.currentTaskTab);
  }, function(){
    adminToast('Failed to delete task');
  });
}
function adminSetTaskFormSection(section){
  adminPanelState.taskFormSection = section;
  var specialTab = document.getElementById('ap-task-section-special');
  var partnerTab = document.getElementById('ap-task-section-partner');
  if (specialTab) specialTab.classList.toggle('is-active', section === 'special');
  if (partnerTab) partnerTab.classList.toggle('is-active', section === 'partner');
}
function adminOpenTaskModal(id){
  adminPanelState.editingTaskId = id || null;
  adminPanelState.taskIconDataUrl = null;
  var task = id ? (adminPanelState.tasks[adminPanelState.currentTaskTab] || []).find(function(t){ return t.id === id; }) : null;
  adminPanelState.taskChannelId = task ? (task.channel_id || null) : null;
  document.getElementById('ap-task-modal-title').textContent = task ? 'Edit Task' : 'Add A Task';
  document.getElementById('ap-task-title').value = task ? task.title : '';
  document.getElementById('ap-task-desc').value = task ? (task.description || '') : '';
  document.getElementById('ap-task-link').value = task ? task.link : '';
  document.getElementById('ap-task-reward').value = task ? task.reward_coins : '';
  document.getElementById('ap-task-maxclaims').value = (task && task.max_claims) ? task.max_claims : '';
  adminSetTaskFormSection(adminPanelState.currentTaskTab);
  var preview = document.getElementById('ap-task-icon-preview');
  if (task && task.icon_url){
    preview.style.backgroundImage = 'url(' + task.icon_url + ')';
    adminPanelState.taskIconDataUrl = task.icon_url;
  } else {
    preview.style.backgroundImage = '';
  }
  openModal('modal-admin-task');
}
function adminHandleTaskImageInput(input){
  var file = input.files && input.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e){
    var img = new Image();
    img.onload = function(){
      var maxSize = 128;
      var scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      var w = Math.max(1, Math.round(img.width * scale));
      var h = Math.max(1, Math.round(img.height * scale));
      var canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      var dataUrl = canvas.toDataURL('image/jpeg', 0.7);
      adminPanelState.taskIconDataUrl = dataUrl;
      document.getElementById('ap-task-icon-preview').style.backgroundImage = 'url(' + dataUrl + ')';
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}
function adminSaveTask(){
  var title = document.getElementById('ap-task-title').value.trim();
  var description = document.getElementById('ap-task-desc').value.trim();
  var link = document.getElementById('ap-task-link').value.trim();
  var reward = parseInt(document.getElementById('ap-task-reward').value, 10);
  var maxClaimsRaw = document.getElementById('ap-task-maxclaims').value.trim();
  var maxClaims = maxClaimsRaw ? parseInt(maxClaimsRaw, 10) : null;
  var section = adminPanelState.taskFormSection || adminPanelState.currentTaskTab;
  if (!title || !link || !Number.isInteger(reward) || reward <= 0){
    adminToast('Fill title, link and a valid reward');
    return;
  }
  var isEditingTask = adminPanelState.editingTaskId != null;
  adminApiPost('/api/admin/tasks/save', {
    id: adminPanelState.editingTaskId,
    section: section,
    title: title,
    description: description,
    link: link,
    channel_id: adminPanelState.taskChannelId,
    reward_coins: reward,
    max_claims: maxClaims,
    icon_url: adminPanelState.taskIconDataUrl
  }, function(){
    // read before the request was sent, so opening another task meanwhile cannot change the message
    adminToast(isEditingTask ? 'Task updated' : 'Task created');
    closeModal('modal-admin-task');
    adminPanelState.tasksFetched.special = false;
    adminPanelState.tasksFetched.partner = false;
    if (adminPanelState.tasksListShown){
      adminPanelState.tasksFetched[adminPanelState.currentTaskTab] = true;
      adminFetchTasks(adminPanelState.currentTaskTab);
    }
  }, function(){
    adminToast('Failed to save task');
  });
}

// Admin: Stuck Withdrawals
function adminResendStuckWithdrawals(){
  var btn = document.getElementById('ap-wd-resend-btn');
  if (btn && btn.disabled) return;
  if (btn) btn.disabled = true;
  var done = function(){ if (btn) btn.disabled = false; };
  adminApiPost('/api/admin/withdraw/resend_stuck', {}, function(data){
    done();
    if (!data.found){ adminToast('No stuck withdrawals'); return; }
    adminToast('Sent ' + data.sent + ' of ' + data.found + (data.found >= 10 ? ' (press again for more)' : ''));
  }, function(){
    done();
    adminToast('Failed to resend');
  });
}
// Admin: Users Promo Orders. Each tab is read when it is opened (Pending oldest first, the others newest first)
var adminPromoOrders = { tab: 'pending', orders: [], rejecting: null, request: 0 };
var ADMIN_PROMO_STATE = {
  review: 'Under review', active: 'Active', completed: 'Completed', rejected: 'Rejected', ended: 'Ended (task deleted)', published: 'Published',
  approved: 'Approved · waiting to be sent', sending: 'Sending', sent: 'Sent'
};
var ADMIN_PROMO_TYPE = { task: 'Task', post: 'Channel post', broadcast: 'Bot broadcast' };
function adminTogglePromoOrders(){
  var section = document.getElementById('ap-po-section');
  var btn = document.getElementById('ap-po-btn');
  if (section.style.display !== 'none'){
    section.style.display = 'none';
    btn.textContent = 'Show Orders';
    return;
  }
  section.style.display = '';
  btn.textContent = 'Hide Orders';
  adminFetchPromoOrders();
}
function adminSwitchPromoOrdersTab(tab){
  adminPromoOrders.tab = tab;
  adminPromoOrders.rejecting = null;
  document.querySelectorAll('.ap-po-tab').forEach(function(t){
    t.classList.toggle('is-active', t.getAttribute('data-tab') === tab);
  });
  adminFetchPromoOrders();
}
function adminFetchPromoOrders(){
  var list = document.getElementById('ap-po-list');
  var tab = adminPromoOrders.tab;
  var request = ++adminPromoOrders.request;
  list.innerHTML = '<div class="ap-bc-note" style="text-align:center;">Loading…</div>';
  adminApiPost('/api/admin/promo_orders/list', { tab: tab }, function(data){
    if (request !== adminPromoOrders.request) return;
    adminPromoOrders.orders = data.orders || [];
    adminRenderPromoOrders();
  }, function(){
    if (request !== adminPromoOrders.request) return;
    list.innerHTML = '<div class="ap-bc-note" style="text-align:center;">Failed to load orders</div>';
  });
}
function adminPromoNumber(n){
  return Math.round(Number(n) || 0).toLocaleString('en-US');
}
function adminRenderPromoOrders(){
  var list = document.getElementById('ap-po-list');
  var orders = adminPromoOrders.orders;
  if (!orders.length){
    list.innerHTML = '<div class="ap-bc-note" style="text-align:center;">No orders</div>';
    return;
  }
  list.innerHTML = orders.map(function(o){
    var id = Number(o.id);
    var date = new Date(Number(o.created_at)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
    var who = (o.username ? escapeHtmlClient(o.username) + ' · ' : '') + Number(o.telegram_id);
    var isPost = o.type === 'post' || o.type === 'broadcast';
    var head =
      '<div class="ap-po-row">' +
        '<div class="ap-po-head"><span>#' + id + ' · ' + (ADMIN_PROMO_TYPE[o.type] || 'Task') + ' · ' + date + '</span>' +
          '<span class="ap-po-user" onclick="adminPromoFindUser(' + Number(o.telegram_id) + ')">' + who + '</span></div>';
    var html = isPost ? head + adminPromoPostBody(o) : head +
        '<div class="ap-po-title">' + escapeHtmlClient(o.title) + '</div>' +
        (o.description ? '<div class="ap-po-desc">' + escapeHtmlClient(o.description) + '</div>' : '') +
        '<span class="ap-po-link" onclick="adminPromoOpenLink(' + id + ')">' + escapeHtmlClient(o.link || '') + '</span>' +
        '<div class="ap-po-meta">' +
          (o.state === 'active' || o.state === 'completed'
            ? '<b>' + adminPromoNumber(o.done) + '</b> / ' + adminPromoNumber(o.executions) + ' executions'
            : '<b>' + adminPromoNumber(o.executions) + '</b> executions') +
          ' · ' + adminPromoNumber(o.price) + ' coins' +
          (o.state !== 'review' ? ' · ' + (ADMIN_PROMO_STATE[o.state] || o.state) : '') +
        '</div>';
    if (o.state === 'rejected'){
      html += '<div class="ap-po-reason">' + (o.reason ? 'Reason: ' + escapeHtmlClient(o.reason) : 'No reason given') + ' · refunded</div>';
    }
    if (o.state === 'review' && o.status === 'publishing'){
      // Telegram did not answer while it was being published: it can be approved again two minutes later
      html += '<div class="ap-po-note">⏳ Publishing… check the channel. If the post is not there, approve it again in 2 minutes.</div>' +
        '<div class="ap-po-actions"><button class="ap-btn" id="ap-po-do-' + id + '" onclick="adminResolvePromoOrder(' + id + ', \'approve\')">✅ Approve again</button></div>';
    } else if (o.state === 'review'){
      if (adminPromoOrders.rejecting === id){
        html +=
          '<input class="ap-input ap-po-reject-input" id="ap-po-reason-' + id + '" maxlength="200" placeholder="Reason (the user sees it)">' +
          '<div class="ap-po-actions">' +
            '<button class="ap-btn-outline" onclick="adminPromoRejectForm(null)">Cancel</button>' +
            '<button class="ap-btn ap-btn-danger" id="ap-po-do-' + id + '" onclick="adminResolvePromoOrder(' + id + ', \'reject\')">Reject &amp; Refund</button>' +
          '</div>';
      } else {
        html +=
          '<div class="ap-po-actions">' +
            '<button class="ap-btn" id="ap-po-do-' + id + '" onclick="adminResolvePromoOrder(' + id + ', \'approve\')">✅ Approve</button>' +
            '<button class="ap-btn ap-btn-danger" onclick="adminPromoRejectForm(' + id + ')">❌ Reject</button>' +
          '</div>';
      }
    }
    return html + '</div>';
  }).join('');
  if (adminPromoOrders.rejecting){
    var input = document.getElementById('ap-po-reason-' + adminPromoOrders.rejecting);
    if (input) input.focus();
  }
}
// a channel post or a bot broadcast: its small image (post), title, text and button (its link opens), the price, and
// View post once published
function adminPromoPostBody(o){
  var id = Number(o.id);
  var image = /^\/api\/promo\/image\//.test(o.image_url || '') ? '<img loading="lazy" src="' + escapeHtmlClient(o.image_url) + '" alt="">' : '';
  var html =
    '<div class="ap-po-post">' + image +
      '<div class="ap-po-post-body">' +
        '<div class="ap-po-title">' + escapeHtmlClient(o.title) + '</div>' +
        '<div class="ap-po-desc ap-po-clamp">' + escapeHtmlClient(o.description || '') + '</div>' +
      '</div>' +
    '</div>' +
    (o.button_text && o.button_url
      ? '<span class="ap-po-link" onclick="adminPromoOpenLink(' + id + ')">🔘 ' + escapeHtmlClient(o.button_text) + ' → ' + escapeHtmlClient(o.button_url) + '</span>'
      : '<div class="ap-po-meta">🔘 No button</div>') +
    '<div class="ap-po-meta">' + adminPromoNumber(o.price) + ' coins' +
      (o.state !== 'review' ? ' · ' + (ADMIN_PROMO_STATE[o.state] || o.state) : '') +
      (o.post_url ? ' · <span class="ap-po-user" onclick="adminPromoOpenLink(' + id + ', true)">View post</span>' : '') +
      (o.type === 'broadcast' && o.state === 'sent' ? ' · delivered to ' + adminPromoNumber(o.delivered) : '') +
    '</div>';
  if (o.type === 'broadcast' && o.state === 'approved') html += '<div class="ap-po-note">📤 Send it from 📢 Broadcast → Paid ads.</div>';
  return html;
}
function adminPromoRejectForm(id){
  adminPromoOrders.rejecting = id;
  adminRenderPromoOrders();
}
function adminPromoFindUser(telegramId){
  var input = document.getElementById('ap-find-input');
  input.value = telegramId;
  adminFindUser();
  document.getElementById('modal-admin').scrollTop = 0;
}
// a task's link, a post's button link, or (post) the published post
function adminPromoOpenLink(id, post){
  var order = adminPromoOrders.orders.find(function(o){ return Number(o.id) === id; });
  if (!order) return;
  var link = post ? order.post_url : (order.type === 'task' ? order.link : order.button_url);
  if (!/^https:\/\//i.test(link || '')) return;
  var tg = window.Telegram && window.Telegram.WebApp;
  if (/^https:\/\/(t|telegram)\.me\//i.test(link) && tg && tg.openTelegramLink) tg.openTelegramLink(link);
  else if (tg && tg.openLink) tg.openLink(link);
  else window.open(link, '_blank');
}
function adminResolvePromoOrder(id, action){
  var order = adminPromoOrders.orders.find(function(o){ return Number(o.id) === id; });
  var isPost = !!order && order.type === 'post';
  var isBroadcast = !!order && order.type === 'broadcast';
  if (action === 'approve' && !window.confirm(isPost
    ? 'Publish order #' + id + ' in MinerXRealm News now?'
    : isBroadcast
      ? 'Approve order #' + id + '?\nIt waits in 📢 Broadcast → Paid ads until you send it.'
      : 'Approve order #' + id + '?\nIts task goes live in Special.')) return;
  var reasonEl = document.getElementById('ap-po-reason-' + id);
  var reason = action === 'reject' && reasonEl ? reasonEl.value.trim() : '';
  var btn = document.getElementById('ap-po-do-' + id);
  if (btn) btn.disabled = true;
  adminApiPost('/api/admin/promo_orders/resolve', { id: id, action: action, reason: reason }, function(){
    adminPromoOrders.rejecting = null;
    adminToast(action === 'approve'
      ? 'Order #' + id + (isPost ? ' published' : isBroadcast ? ' approved: send it from Broadcast' : ' approved')
      : 'Order #' + id + ' rejected and refunded');
    adminFetchPromoOrders();
  }, function(err){
    if (btn) btn.disabled = false;
    if (err.error === 'publish_failed'){
      adminToast('Not published. Telegram: ' + (err.detail || 'no reason given'));
    } else if (err.error === 'publish_unknown'){
      adminToast('Telegram did not answer: check the channel before approving again');
      adminFetchPromoOrders();
    } else if (err.error === 'not_pending' && err.order_status === 'publishing'){
      adminToast('Order #' + id + ' is being published: try again in 2 minutes if it is not in the channel');
    } else if (err.error === 'not_pending'){
      adminToast('Order #' + id + ' was already ' + (err.order_status === 'rejected' ? 'rejected' : 'approved'));
      adminPromoOrders.rejecting = null;
      adminFetchPromoOrders();
    } else if (err.error !== 'init_data_expired'){
      adminToast('Failed to update the order');
    }
  });
}
// Admin: Tracking Links
var ADMIN_TRACKING_LINK_PREFIX = 'https://t.me/MinerXRealmBot/app?startapp=trk_';
function adminCreateTrackingLink(){
  var nameInput = document.getElementById('ap-trk-name');
  var name = nameInput.value.trim();
  if (!name){ adminToast('Enter a name'); return; }
  adminApiPost('/api/admin/tracking/create', { name: name }, function(data){
    adminToast('Link created: trk_' + data.code);
    nameInput.value = '';
    if (adminPanelState.trackingListFetched) adminFetchTrackingList();
  }, function(err){
    adminToast(err.error === 'code_exists' ? 'A link with this name already exists' : 'Failed to create link');
  });
}
function adminToggleTrackingList(){
  var list = document.getElementById('ap-trk-list');
  var btn = document.getElementById('ap-trk-list-btn');
  if (!list) return;
  if (list.style.display !== 'none'){
    list.style.display = 'none';
    if (btn) btn.textContent = 'Show Links';
    return;
  }
  list.style.display = '';
  if (btn) btn.textContent = 'Hide Links';
  // the numbers are counted when the list is opened, so each opening reads them again
  adminPanelState.trackingListFetched = true;
  adminFetchTrackingList();
}
function adminFetchTrackingList(){
  adminApiPost('/api/admin/tracking/list', {}, function(data){
    renderAdminTrackingList(data.links || []);
  }, function(){
    adminToast('Failed to load links');
  });
}
function renderAdminTrackingList(links){
  var list = document.getElementById('ap-trk-list');
  if (!list) return;
  if (!links.length){
    list.innerHTML = '<div style="font-size:calc(11px * var(--s));color:var(--ink-dim);text-align:center;padding:calc(10px * var(--s)) 0;">No tracking links yet</div>';
    return;
  }
  var num = function(n){ return Number(n || 0).toLocaleString('en-US'); };
  var line = 'font-size:calc(10px * var(--s));color:var(--ink-dim);';
  list.innerHTML = links.map(function(l){
    var code = escapeHtmlClient(l.code);
    return (
      '<div class="ap-task-row">' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:calc(12px * var(--s));font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtmlClient(l.name) + '</div>' +
          '<div data-code="' + code + '" onclick="adminCopyTrackingLink(this.dataset.code)" style="' + line + 'cursor:pointer;text-decoration:underline;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">t.me/MinerXRealmBot/app?startapp=trk_' + code + '</div>' +
          '<div style="' + line + '">New Users: ' + num(l.users) + ' · Active: ' + num(l.active) + '</div>' +
          '<div style="' + line + '">Ads by Active: ' + num(l.active_ads) + ' · Ads by Inactive: ' + num(l.inactive_ads) + '</div>' +
          '<div style="' + line + '">Total Ads: ' + num(l.total_ads) + '</div>' +
        '</div>' +
        '<div class="ap-task-actions">' +
          '<span data-code="' + code + '" onclick="adminCopyTrackingLink(this.dataset.code)" title="Copy">📋</span>' +
          '<span data-code="' + code + '" onclick="adminDeleteTrackingLink(this.dataset.code)" title="Delete">🗑</span>' +
        '</div>' +
      '</div>'
    );
  }).join('');
}
function adminCopyTrackingLink(code){
  var link = ADMIN_TRACKING_LINK_PREFIX + code;
  var done = function(){ adminToast('Link copied'); };
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(link).then(done).catch(function(){ copyTelegramIdFallback(link, done); });
  } else {
    copyTelegramIdFallback(link, done);
  }
}
function adminDeleteTrackingLink(code){
  if (!window.confirm('Delete the link trk_' + code + '?\nIts numbers are removed. The accounts themselves are not touched.')) return;
  adminApiPost('/api/admin/tracking/delete', { code: code }, function(){
    adminToast('Link deleted');
    adminFetchTrackingList();
  }, function(err){
    adminToast(err.error === 'not_found' ? 'Link not found' : 'Failed to delete link');
  });
}
// Admin: Promo Code
function adminTogglePromoHistory(){
  var list = document.getElementById('ap-promo-list');
  var btn = document.getElementById('ap-promo-history-btn');
  if (!list) return;
  var showing = list.style.display !== 'none';
  if (showing){
    list.style.display = 'none';
    if (btn) btn.textContent = 'Show History';
    return;
  }
  list.style.display = '';
  if (btn) btn.textContent = 'Hide History';
  if (!adminPanelState.promoListFetched){
    adminPanelState.promoListFetched = true;
    adminFetchPromoList();
  }
}
function adminFetchPromoList(){
  adminApiPost('/api/admin/promo/list', {}, function(data){
    renderAdminPromoList(data.codes || []);
  });
}
function renderAdminPromoList(codes){
  var list = document.getElementById('ap-promo-list');
  if (!list) return;
  if (!codes.length){
    list.innerHTML = '<div style="font-size:calc(11px * var(--s));color:var(--ink-dim);text-align:center;padding:calc(10px * var(--s)) 0;">No promo codes yet</div>';
    return;
  }
  list.innerHTML = codes.map(function(c){
    var usesText = c.max_uses ? (c.uses_count + '/' + c.max_uses + ' uses') : (c.uses_count + ' uses');
    return (
      '<div class="ap-task-row">' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:calc(12px * var(--s));font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtmlClient(c.code) + '</div>' +
          '<div style="font-size:calc(10px * var(--s));color:var(--ink-dim);">+' + Number(c.reward) + ' ' + (c.currency === 'gram' ? 'Gram' : 'Coins') + ' · ' + usesText + '</div>' +
        '</div>' +
        '<div class="ap-task-actions">' +
          '<span data-code="' + escapeHtmlClient(c.code) + '" onclick="adminDeletePromo(this.dataset.code)" title="Delete">🗑</span>' +
        '</div>' +
      '</div>'
    );
  }).join('');
}
function adminDeletePromo(code){
  if (!window.confirm('Delete the code ' + code + '?\nUsers who already used it keep their reward.')) return;
  adminApiPost('/api/admin/promo/delete', { code: code }, function(){
    adminToast('Code deleted');
    adminFetchPromoList();
  }, function(err){
    adminToast(err.error === 'not_found' ? 'Code not found' : 'Failed to delete code');
  });
}
function adminCreatePromo(){
  var code = document.getElementById('ap-promo-code').value.trim();
  var reward = Number(document.getElementById('ap-promo-reward').value);
  var currency = document.getElementById('ap-promo-currency').value;
  var maxUsesRaw = document.getElementById('ap-promo-maxuses').value.trim();
  var maxUses = maxUsesRaw ? parseInt(maxUsesRaw, 10) : null;
  if (!code || !Number.isFinite(reward) || reward <= 0){ adminToast('Fill code and a valid reward'); return; }
  adminApiPost('/api/admin/promo/create', {
    code: code, reward: reward, currency: currency, max_uses: maxUses
  }, function(data){
    adminToast('Promo code created: ' + data.code);
    document.getElementById('ap-promo-code').value = '';
    document.getElementById('ap-promo-reward').value = '';
    document.getElementById('ap-promo-maxuses').value = '';
    if (adminPanelState.promoListFetched) adminFetchPromoList();
  }, function(err){
    adminToast(err.error === 'code_exists' ? 'Code already exists' : 'Failed to create code');
  });
}

// Admin: Deposit Bonus (a new one starts only once the running one has ended or been stopped)
function adminFetchDepositBonus(){
  adminApiPost('/api/admin/deposit_bonus/get', {}, renderAdminDepositBonus);
}
function renderAdminDepositBonus(data){
  var status = document.getElementById('ap-bonus-status');
  var ends = document.getElementById('ap-bonus-ends');
  if (!status || !ends) return;
  status.textContent = data.active ? ('Active \u00b7 +' + data.percent + '%') : (data.ends_at ? 'Ended' : 'Not started');
  status.style.color = data.active ? '#7fe3a0' : '';
  ends.textContent = data.ends_at ? new Date(data.ends_at).toISOString().slice(0, 16).replace('T', ' ') : '\u2014';
}
function adminStartDepositBonus(){
  var percent = Number(document.getElementById('ap-bonus-percent').value);
  var days = Number(document.getElementById('ap-bonus-days').value);
  if (!(Number.isInteger(percent) && percent >= 5 && percent <= 200)){ adminToast('Enter a whole number from 5% to 200%'); return; }
  if (!(Number.isInteger(days) && days >= 1 && days <= 30)){ adminToast('Enter 1 to 30 days'); return; }
  if (!window.confirm('Start a +' + percent + '% deposit bonus for ' + days + ' day' + (days === 1 ? '' : 's') + '?')) return;
  adminApiPost('/api/admin/deposit_bonus/start', { percent: percent, days: days }, function(data){
    renderAdminDepositBonus(data);
    adminToast('Deposit bonus started');
  }, function(err){
    if (err.error === 'already_active'){
      renderAdminDepositBonus(err);
      adminToast('A bonus is running: stop it first');
    } else {
      adminToast('Failed to start the bonus');
    }
  });
}
function adminStopDepositBonus(){
  if (!window.confirm('Stop the deposit bonus now?\nDeposits sent before now keep their bonus.')) return;
  adminApiPost('/api/admin/deposit_bonus/stop', {}, function(data){
    renderAdminDepositBonus(data);
    adminToast('Deposit bonus stopped');
  }, function(){
    adminToast('Failed to stop the bonus');
  });
}

// Admin: The Ambassador
function adminToggleAmbassadorHistory(){
  var list = document.getElementById('ap-amb-list');
  var btn = document.getElementById('ap-amb-history-btn');
  if (!list) return;
  var showing = list.style.display !== 'none';
  if (showing){
    list.style.display = 'none';
    if (btn) btn.textContent = 'Show History';
    return;
  }
  list.style.display = '';
  if (btn) btn.textContent = 'Hide History';
  if (!adminPanelState.ambListFetched){
    adminPanelState.ambListFetched = true;
    adminFetchAmbassadorList();
  }
}
function adminFetchAmbassadorList(){
  adminApiPost('/api/admin/ambassador/list', {}, function(data){
    renderAdminAmbassadorList(data.ambassadors || []);
  });
}
function renderAdminAmbassadorList(ambassadors){
  var list = document.getElementById('ap-amb-list');
  if (!list) return;
  if (!ambassadors.length){
    list.innerHTML = '<div style="font-size:calc(11px * var(--s));color:var(--ink-dim);text-align:center;padding:calc(10px * var(--s)) 0;">No ambassadors yet</div>';
    return;
  }
  list.innerHTML = ambassadors.map(function(a){
    var name = a.username ? ('@' + a.username) : ('Player ' + a.telegram_id);
    var statusText = a.status === 'pending' ? 'Pending claim' : 'Claimed';
    var hasValue = a.value !== null && a.value !== undefined;
    var valueText = hasValue ? (' · Value ' + formatAmbassadorValue(a.value) + '$') : '';
    return (
      '<div class="ap-task-row" style="cursor:pointer;" onclick="adminFillAmbassadorFields(' + Number(a.telegram_id) + ', ' + Number(a.speed) + ', ' + (hasValue ? Number(a.value) : 'null') + ')">' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:calc(12px * var(--s));font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtmlClient(name) + '</div>' +
          '<div style="font-size:calc(10px * var(--s));color:var(--ink-dim);">ID: ' + Number(a.telegram_id) + ' · +' + Number(a.speed) + ' Coins/hr' + valueText + ' · ' + statusText + '</div>' +
        '</div>' +
      '</div>'
    );
  }).join('');
}
function adminFillAmbassadorFields(telegramId, speed, value){
  document.getElementById('ap-amb-id').value = telegramId;
  document.getElementById('ap-amb-speed').value = speed;
  document.getElementById('ap-amb-value').value = value === null ? '' : value;
}
function adminAmbassadorGrant(){
  var id = parseInt(document.getElementById('ap-amb-id').value, 10);
  var speed = parseInt(document.getElementById('ap-amb-speed').value, 10);
  var valueRaw = document.getElementById('ap-amb-value').value.trim();
  var value = valueRaw === '' ? null : Number(valueRaw);
  if (!Number.isInteger(id) || !Number.isInteger(speed) || speed <= 0){ adminToast('Fill Telegram ID and a valid speed'); return; }
  if (value !== null && (!Number.isFinite(value) || value < 0)){ adminToast('Value must be a number (0 or more)'); return; }
  adminApiPost('/api/admin/ambassador/grant', { target_id: id, speed: speed, value: value }, function(data){
    adminToast(data.mode === 'pending' ? 'Grant pending — user can claim it now' : 'Ambassador speed updated');
    if (adminPanelState.ambListFetched) adminFetchAmbassadorList();
  }, function(err){
    adminToast(err.error === 'user_not_found' ? 'User not found' : err.error === 'invalid_value' ? 'Invalid value' : 'Failed to grant');
  });
}
function adminAmbassadorRevoke(){
  var id = parseInt(document.getElementById('ap-amb-id').value, 10);
  if (!Number.isInteger(id)){ adminToast('Fill a valid Telegram ID'); return; }
  if (!window.confirm('Revoke Ambassador for this user?')) return;
  adminApiPost('/api/admin/ambassador/revoke', { target_id: id }, function(){
    adminToast('Ambassador revoked');
    if (adminPanelState.ambListFetched) adminFetchAmbassadorList();
  }, function(err){
    adminToast(err.error === 'not_found' ? 'Nothing to revoke for this user' : 'Failed to revoke');
  });
}

// Admin: Broadcast. The message is made in the bot (reply /broadcast to it); its own screen (Admin Panel → Open
// Broadcast) has the buttons, Send Preview, Start and the controls. The state is loaded once when the screen opens;
// after that only Refresh (or an action) loads it, nothing reloads by itself
adminPanelState.bc = { data: null, buttons: [], silent: false, historyFetched: false, busy: false, receivedAt: 0, timer: null, ads: [] };
// "1h 12m" / "35m", like the report in the bot
function adminBroadcastDuration(ms){
  var minutes = Math.max(0, Math.round(ms / 60000));
  return minutes < 60 ? minutes + 'm' : Math.floor(minutes / 60) + 'h ' + (minutes % 60) + 'm';
}
// Running for: the sending time the server gave (pauses left out), counted on here every second while it is sending;
// only this text changes, nothing is asked from the server
function adminBroadcastRunningFor(){
  var bc = adminPanelState.bc;
  var run = bc.data && bc.data.run;
  if (!run) return '';
  var ms = (run.active_ms || 0) + ((run.status === 'running' || run.status === 'stalled') ? Math.max(0, Date.now() - bc.receivedAt) : 0);
  var total = Math.floor(ms / 1000);
  return Math.floor(total / 3600) + 'h ' + Math.floor(total % 3600 / 60) + 'm ' + (total % 60) + 's';
}
function adminBroadcastTimer(){
  var bc = adminPanelState.bc;
  if (bc.timer){ clearInterval(bc.timer); bc.timer = null; }
  var run = bc.data && bc.data.run;
  if (!run || (run.status !== 'running' && run.status !== 'stalled')) return;
  bc.timer = setInterval(function(){
    var el = document.getElementById('ap-bc-running-for');
    var screen = document.getElementById('modal-admin-broadcast');
    if (!el || !screen || !screen.classList.contains('is-open')){ clearInterval(bc.timer); bc.timer = null; return; }
    el.textContent = adminBroadcastRunningFor();
  }, 1000);
}
var ADMIN_BC_KIND_LABELS = { text: 'Text', photo: 'Photo', gif: 'GIF', video: 'Video', audio: 'Audio', voice: 'Voice', file: 'File' };
var ADMIN_BC_BUTTONS_MAX = 3;
var ADMIN_BC_BUTTON_TEXT_MAX = 40;
function adminOpenBroadcast(){
  openModal('modal-admin-broadcast');
  adminBroadcastRefresh();
}
// every button is text + link; the server turns the app's own link into a button that opens the app directly (it
// comes back as type "app" and shows here as that link)
var ADMIN_BC_APP_LINK = 'https://t.me/MinerXRealmBot/app';
function adminBroadcastCleanButtons(list){
  return (list || []).map(function(b){
    return { text: String(b.text || '').trim(), url: b.type === 'app' ? ADMIN_BC_APP_LINK : String(b.url || '').trim() };
  });
}
// the buttons / Silent here differ from the ones last previewed
function adminBroadcastDirty(){
  var bc = adminPanelState.bc;
  var draft = bc.data && bc.data.draft;
  if (!draft) return false;
  return JSON.stringify(adminBroadcastCleanButtons(bc.buttons)) !== JSON.stringify(adminBroadcastCleanButtons(draft.buttons)) ||
    !!bc.silent !== !!draft.silent;
}
function adminBroadcastApply(data, keepEdits){
  var bc = adminPanelState.bc;
  bc.data = data;
  bc.receivedAt = Date.now();
  // the paid ads come with Refresh, Load, Start and Cancel; any other answer keeps the list as it was
  if (data.ads) bc.ads = data.ads;
  if (!keepEdits){
    var draft = data.draft;
    bc.buttons = draft ? adminBroadcastCleanButtons(draft.buttons) : [];
    bc.silent = draft ? !!draft.silent : false;
  }
  adminBroadcastRender();
  adminBroadcastRenderButtons();
  adminBroadcastRenderAds();
}
// Paid ads: approved Bot broadcast orders. Load makes one the broadcast's message (only while nothing is being sent);
// one stopped with Cancel shows how many players it reached, and goes on with the rest
function adminBroadcastRenderAds(){
  var bc = adminPanelState.bc;
  var card = document.getElementById('ap-bc-ads-card');
  var list = document.getElementById('ap-bc-ads');
  if (!card || !list) return;
  var ads = bc.ads || [];
  card.style.display = ads.length ? '' : 'none';
  var data = bc.data || {};
  var run = data.run, draft = data.draft;
  list.innerHTML = ads.map(function(o){
    var id = Number(o.id);
    var date = new Date(Number(o.created_at)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
    var who = (o.username ? escapeHtmlClient(o.username) + ' · ' : '') + Number(o.telegram_id);
    var html =
      '<div class="ap-po-row">' +
        '<div class="ap-po-head"><span>#' + id + ' · ' + date + '</span><span>' + who + '</span></div>' +
        '<div class="ap-po-title">' + escapeHtmlClient(o.title) + '</div>' +
        '<div class="ap-po-desc ap-po-clamp">' + escapeHtmlClient(o.description || '') + '</div>' +
        (o.button_text && o.button_url
          ? '<span class="ap-po-link" onclick="adminBroadcastOpenAdLink(' + id + ')">🔘 ' + escapeHtmlClient(o.button_text) + ' → ' + escapeHtmlClient(o.button_url) + '</span>'
          : '<div class="ap-po-meta">🔘 No button</div>') +
        '<div class="ap-po-meta">' + adminPromoNumber(o.price) + ' coins' +
          (o.sent_before ? ' · reached <b>' + adminPromoNumber(o.sent_before) + '</b> before, goes on with the rest' : '') +
        '</div>';
    if (run && run.promo_id === id){
      html += '<div class="ap-po-note">📤 This ad is the broadcast above (' + (run.status === 'running' ? 'sending' : run.status) + ').</div>';
    } else if (draft && draft.promo_id === id){
      html += '<div class="ap-po-note">✓ Loaded: send a preview above, then Start.</div>';
    } else if (run){
      html += '<div class="ap-po-note">Finish or cancel the broadcast above to load this ad.</div>';
    } else {
      html += '<div class="ap-po-actions"><button class="ap-btn" id="ap-bc-load-' + id + '" onclick="adminBroadcastLoadAd(' + id + ')">Load</button></div>';
    }
    return html + '</div>';
  }).join('');
}
function adminBroadcastOpenAdLink(id){
  var ad = (adminPanelState.bc.ads || []).find(function(o){ return Number(o.id) === id; });
  var link = ad && ad.button_url;
  if (!/^https:\/\//i.test(link || '')) return;
  var tg = window.Telegram && window.Telegram.WebApp;
  if (/^https:\/\/(t|telegram)\.me\//i.test(link) && tg && tg.openTelegramLink) tg.openTelegramLink(link);
  else if (tg && tg.openLink) tg.openLink(link);
  else window.open(link, '_blank');
}
function adminBroadcastLoadAd(id){
  var draft = adminPanelState.bc.data && adminPanelState.bc.data.draft;
  if (draft && draft.promo_id !== id && !window.confirm('Load paid ad #' + id + '?\nIt replaces the message waiting in Broadcast.')) return;
  adminBroadcastCall('load', { id: id }, 'ap-bc-load-' + id, function(data){
    adminBroadcastApply(data, false);
    adminToast('Paid ad #' + id + ' loaded: send a preview');
    document.getElementById('modal-admin-broadcast').scrollTop = 0;
  }, function(err){
    adminToast(adminBroadcastError(err, 'Failed to load the ad'));
    if (err.error === 'already_sent' || err.error === 'not_approved' || err.error === 'order_not_found') adminBroadcastRefresh();
  });
}
function adminBroadcastAgo(ms){
  var s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return s + 's ago';
  var m = Math.round(s / 60);
  if (m < 60) return m + 'm ago';
  return Math.floor(m / 60) + 'h ' + (m % 60) + 'm ago';
}
// for a value="" attribute (escapeHtmlClient leaves quotes as they are)
function adminBroadcastAttr(text){
  return escapeHtmlClient(text).replace(/"/g, '&quot;');
}
function adminBroadcastRow(label, value, color){
  return '<div class="ap-info-row"><span>' + label + '</span><span' + (color ? ' style="color:' + color + ';"' : '') + '>' + value + '</span></div>';
}
function adminBroadcastRender(){
  var bc = adminPanelState.bc;
  var data = bc.data;
  var stateEl = document.getElementById('ap-bc-state');
  if (!stateEl) return;
  var compose = document.getElementById('ap-bc-compose');
  var controls = document.getElementById('ap-bc-controls');
  if (!data){
    stateEl.innerHTML = '';
    compose.style.display = 'none';
    controls.style.display = 'none';
    return;
  }
  var draft = data.draft, run = data.run;
  var fmt = function(n){ return Number(n || 0).toLocaleString('en-US'); };
  var html = adminBroadcastRow('Message', draft
    ? (draft.promo_id ? 'Paid ad #' + Number(draft.promo_id) : escapeHtmlClient(ADMIN_BC_KIND_LABELS[draft.kind] || draft.kind)) +
      (draft.excerpt ? ' · ' + escapeHtmlClient(draft.excerpt) : '')
    : 'None yet');
  var previewOk = !!(draft && draft.previewed && !adminBroadcastDirty());
  if (draft && (!run || run.status !== 'running')){
    html += adminBroadcastRow('Preview', previewOk ? 'Sent ✓' : 'Needed', previewOk ? '#7fe3a0' : '#f0b45a');
  }
  if (run){
    var statusText = { running: 'Running', paused: 'Paused', stalled: 'Stalled' }[run.status] || run.status;
    var statusColor = run.status === 'running' ? '#7fe3a0' : (run.status === 'stalled' ? '#e2725f' : '#f0b45a');
    if (run.status === 'running' && run.waiting_until) statusText = 'Waiting (Telegram limit)';
    statusText = '#' + run.seq + ' Broadcast \u00b7 ' + (run.promo_id ? 'Paid ad #' + Number(run.promo_id) + ' \u00b7 ' : '') + statusText;
    var pct = run.audience ? Math.min(100, Math.floor(run.processed * 100 / run.audience)) : 0;
    html += adminBroadcastRow('Status', statusText, statusColor);
    if (run.pause_reason && run.status === 'paused') html += '<div class="ap-bc-note" style="color:#f0b45a;">' + escapeHtmlClient(run.pause_reason) + '</div>';
    html += adminBroadcastRow('Progress', fmt(run.processed) + ' / ' + fmt(run.audience) + ' (' + pct + '%)');
    html += adminBroadcastRow('Delivered', fmt(run.sent));
    html += adminBroadcastRow('Blocked / Unreachable', fmt(run.blocked));
    html += adminBroadcastRow('Failed', fmt(run.failed));
    html += adminBroadcastRow('Uncertain', fmt(run.uncertain));
    if (run.skipped) html += adminBroadcastRow('Skipped by a restart', 'up to ' + fmt(run.skipped));
    html += adminBroadcastRow('Speed', run.rate + ' msg/s');
    html += '<div class="ap-info-row"><span>Running for</span><span id="ap-bc-running-for">' + adminBroadcastRunningFor() + '</span></div>';
    html += adminBroadcastRow('Last activity', adminBroadcastAgo(data.now - run.last_activity_at));
    if (run.status === 'running') html += '<div class="ap-bc-note" style="color:#f0b45a;">⚠️ Don’t merge updates while it’s sending.</div>';
    if (run.status === 'stalled') html += '<div class="ap-bc-note" style="color:#e2725f;">No activity for over 2 minutes: tap Resume to continue from where it stopped.</div>';
  }
  stateEl.innerHTML = html;
  adminBroadcastTimer();
  // buttons and the preview: before a start, or while paused (a paused one can get a new message / buttons)
  var canCompose = !!draft && (!run || run.status === 'paused');
  compose.style.display = canCompose ? '' : 'none';
  // a paid ad keeps the button the user paid for: shown, not edited
  var isAd = !!(draft && draft.promo_id);
  document.getElementById('ap-bc-buttons-label').style.display = isAd ? 'none' : '';
  document.getElementById('ap-bc-buttons').style.display = isAd ? 'none' : '';
  var adButton = document.getElementById('ap-bc-ad-button');
  adButton.style.display = isAd ? '' : 'none';
  if (isAd){
    var b = (draft.buttons || [])[0];
    adButton.innerHTML = 'Paid ad: the message and its button are the ones the user paid for.<br>' +
      (b ? '🔘 ' + escapeHtmlClient(b.text) + ' → ' + escapeHtmlClient(b.type === 'app' ? ADMIN_BC_APP_LINK : (b.url || '')) : '🔘 No button');
  }
  var startBtn = document.getElementById('ap-bc-start-btn');
  startBtn.style.display = run ? 'none' : '';
  startBtn.disabled = !previewOk;
  var hint = document.getElementById('ap-bc-start-hint');
  hint.textContent = previewOk ? '' : (run ? 'Send a preview before Resume.' : 'Send a preview first: Start sends exactly what you previewed.');
  hint.style.display = previewOk ? 'none' : '';
  document.getElementById('ap-bc-silent').checked = !!bc.silent;
  controls.style.display = run ? '' : 'none';
  if (run){
    document.getElementById('ap-bc-pause-btn').style.display = run.status === 'running' ? '' : 'none';
    var resumeBtn = document.getElementById('ap-bc-resume-btn');
    resumeBtn.style.display = run.status === 'running' ? 'none' : '';
    resumeBtn.disabled = !previewOk;
  }
}
function adminBroadcastRenderButtons(){
  var bc = adminPanelState.bc;
  var list = document.getElementById('ap-bc-buttons');
  if (!list) return;
  list.innerHTML = bc.buttons.map(function(b, i){
    return '<div class="ap-bc-btn">' +
      '<div class="ap-row">' +
        '<input class="ap-input" placeholder="Button text, e.g. «Open»" maxlength="80" value="' + adminBroadcastAttr(b.text || '') + '" oninput="adminBroadcastSetField(' + i + ',\'text\',this.value)">' +
        '<span class="ap-bc-del" onclick="adminBroadcastRemoveButton(' + i + ')">🗑</span>' +
      '</div>' +
      '<input class="ap-input" placeholder="https://t.me/your_link" inputmode="url" autocapitalize="off" value="' + adminBroadcastAttr(b.url || '') + '" oninput="adminBroadcastSetField(' + i + ',\'url\',this.value)">' +
    '</div>';
  }).join('');
  var draft = bc.data && bc.data.draft;
  document.getElementById('ap-bc-add-btn').style.display = bc.buttons.length >= ADMIN_BC_BUTTONS_MAX || (draft && draft.promo_id) ? 'none' : '';
}
function adminBroadcastEdited(){
  adminPanelState.bc.silent = document.getElementById('ap-bc-silent').checked;
  adminBroadcastRender();
}
function adminBroadcastAddButton(){
  var bc = adminPanelState.bc;
  if (bc.buttons.length >= ADMIN_BC_BUTTONS_MAX) return;
  bc.buttons.push({ text: '', url: '' });
  adminBroadcastRenderButtons();
  adminBroadcastRender();
}
function adminBroadcastRemoveButton(i){
  adminPanelState.bc.buttons.splice(i, 1);
  adminBroadcastRenderButtons();
  adminBroadcastRender();
}
// typing keeps the field (no re-render of the buttons), only the preview state changes
function adminBroadcastSetField(i, field, value){
  var b = adminPanelState.bc.buttons[i];
  if (!b) return;
  b[field] = value;
  adminBroadcastRender();
}
// one request at a time; the button pressed is disabled until the answer
function adminBroadcastCall(action, extra, btnId, onSuccess, onError){
  var bc = adminPanelState.bc;
  if (bc.busy) return;
  bc.busy = true;
  var btn = btnId ? document.getElementById(btnId) : null;
  if (btn) btn.disabled = true;
  adminApiPost('/api/admin/broadcast/' + action, extra || {}, function(data){
    bc.busy = false;
    if (btn) btn.disabled = false;
    onSuccess(data);
  }, function(err){
    bc.busy = false;
    if (btn) btn.disabled = false;
    if (onError) onError(err || {});
  });
}
var ADMIN_BC_ERRORS = {
  no_message: 'Reply /broadcast to your message in the bot first',
  running: 'Pause the broadcast first',
  active: 'A broadcast is already running',
  preview_needed: 'Send a preview first',
  expired: 'Took too long: tap Start again',
  no_users: 'No users to send to',
  not_running: 'The broadcast is not running',
  not_active: 'No broadcast to control',
  already_running: 'It is already running',
  invalid_buttons: 'At most 3 buttons',
  invalid_button_text: 'Button text: 1 to 40 characters',
  invalid_button_url: 'Links must start with https://',
  promo_run: 'A paid ad is being sent: finish or cancel it first',
  ad_unavailable: 'This ad is no longer approved: tap Refresh',
  already_sent: 'This ad was already sent in full',
  not_approved: 'This ad is no longer approved: tap Refresh',
  order_not_found: 'Order not found',
  changed: 'The message changed meanwhile: tap Refresh',
  db_error: 'Could not update the order: try Start again',
  failed: 'Failed'
};
function adminBroadcastError(err, fallback){
  if (err.error === 'telegram') return 'Telegram refused: ' + (err.description || 'unknown error');
  return ADMIN_BC_ERRORS[err.error] || fallback;
}
function adminBroadcastRefresh(){
  adminBroadcastCall('status', {}, 'ap-bc-refresh-btn', function(data){
    adminBroadcastApply(data, adminBroadcastDirty());
    if (adminPanelState.bc.historyFetched && document.getElementById('ap-bc-history').style.display !== 'none') adminFetchBroadcastHistory();
  }, function(err){
    adminToast(adminBroadcastError(err, 'Failed to load'));
  });
}
function adminBroadcastPreview(){
  var bc = adminPanelState.bc;
  var buttons = adminBroadcastCleanButtons(bc.buttons);
  for (var i = 0; i < buttons.length; i++){
    var len = Array.from(buttons[i].text).length;
    if (!len || len > ADMIN_BC_BUTTON_TEXT_MAX){ adminToast('Button ' + (i + 1) + ': text must be 1 to 40 characters'); return; }
    if (!/^https:\/\/\S+$/i.test(buttons[i].url)){ adminToast('Button ' + (i + 1) + ': the link must start with https://'); return; }
  }
  adminBroadcastCall('preview', { buttons: buttons, silent: !!bc.silent }, 'ap-bc-preview-btn', function(data){
    adminBroadcastApply(data, false);
    adminToast('Preview sent to the bot');
  }, function(err){
    if (err.state) adminBroadcastApply(err.state, true);
    adminToast(adminBroadcastError(err, 'Failed to send the preview'));
  });
}
function adminBroadcastStart(){
  var data = adminPanelState.bc.data;
  if (!data || !data.draft || !data.draft.previewed || adminBroadcastDirty() || data.run){ adminToast('Send a preview first'); return; }
  adminBroadcastCall('prepare', {}, 'ap-bc-start-btn', function(info){
    var minutes = Math.max(1, Math.ceil(info.audience / 5 / 60));
    var text = (info.promo_id ? 'Send paid ad #' + Number(info.promo_id) : 'Send this message') + ' to ' + Number(info.audience).toLocaleString('en-US') + ' users?' +
      (info.resumed ? '\n\nIt already reached ' + Number(info.sent_before || 0).toLocaleString('en-US') + ' players: it goes on with the ones it has not reached.' : '') +
      '\n\nIt takes about ' +
      (minutes < 60 ? minutes + ' min' : Math.floor(minutes / 60) + 'h ' + (minutes % 60) + 'm') + '. You can close the app meanwhile.';
    if (info.last_started_at && Date.now() - info.last_started_at < 24 * 60 * 60 * 1000){
      var hours = Math.max(1, Math.round((Date.now() - info.last_started_at) / 3600000));
      text += '\n\n⚠️ The last broadcast started ' + hours + 'h ago. Sending often makes users report the bot as spam.';
    }
    if (!window.confirm(text)) return;
    adminBroadcastCall('start', {}, 'ap-bc-start-btn', function(state){
      adminBroadcastApply(state, false);
      adminToast('Broadcast started');
    }, function(err){
      adminToast(adminBroadcastError(err, 'Failed to start'));
    });
  }, function(err){
    adminToast(adminBroadcastError(err, 'Failed to start'));
  });
}
function adminBroadcastControl(action){
  var run = adminPanelState.bc.data && adminPanelState.bc.data.run;
  var adId = run && run.promo_id;
  if (action === 'cancel' && !window.confirm(adId
    ? 'Stop paid ad #' + adId + '?\nIt goes back to Paid ads. Loaded again, it goes only to the players it has not reached.'
    : 'Cancel this broadcast?\nUsers not reached yet won’t get it, and it can’t be resumed.')) return;
  var btnId = { pause: 'ap-bc-pause-btn', resume: 'ap-bc-resume-btn', cancel: 'ap-bc-cancel-btn' }[action];
  adminBroadcastCall(action, {}, btnId, function(state){
    adminBroadcastApply(state, false);
    adminToast(action === 'cancel' && adId ? 'Paid ad #' + adId + ' stopped: back in Paid ads' : { pause: 'Broadcast paused', resume: 'Broadcast resumed', cancel: 'Broadcast cancelled' }[action]);
    if (action === 'cancel' && adminPanelState.bc.historyFetched) adminFetchBroadcastHistory();
  }, function(err){
    adminToast(adminBroadcastError(err, 'Failed'));
  });
}
function adminToggleBroadcastHistory(){
  var list = document.getElementById('ap-bc-history');
  var btn = document.getElementById('ap-bc-history-btn');
  var show = list.style.display === 'none';
  list.style.display = show ? '' : 'none';
  btn.textContent = show ? 'Hide History' : 'Show History';
  if (show) adminFetchBroadcastHistory();
}
function adminFetchBroadcastHistory(){
  adminApiPost('/api/admin/broadcast/history', {}, function(data){
    adminPanelState.bc.historyFetched = true;
    var list = document.getElementById('ap-bc-history');
    var items = data.history || [];
    var fmt = function(n){ return Number(n || 0).toLocaleString('en-US'); };
    list.innerHTML = items.length ? items.map(function(h){
      var when = new Date(h.started_at).toISOString().slice(0, 16).replace('T', ' ');
      // the sending time (pauses left out); older entries only have start and end
      var took = adminBroadcastDuration(h.active_ms != null ? h.active_ms : (h.finished_at - h.started_at));
      var result = h.result === 'done' ? '<span style="color:#7fe3a0;">Done</span>' : '<span style="color:#e2725f;">Cancelled</span>';
      return '<div class="ap-bc-hist">' +
        '<div class="ap-row" style="justify-content:space-between;"><span style="color:var(--ink-dim);">#' + Number(h.seq) + ' Broadcast \u00b7 ' + when + ' UTC \u00b7 ' + took + '</span>' + result + '</div>' +
        '<div class="ap-bc-hist-msg">' + escapeHtmlClient((h.promo_id ? 'Paid ad #' + Number(h.promo_id) : (ADMIN_BC_KIND_LABELS[h.kind] || '')) + (h.excerpt ? ' · ' + h.excerpt : '')) + '</div>' +
        '<div style="color:var(--ink-dim);">Delivered ' + fmt(h.sent) + ' · Blocked ' + fmt(h.blocked) + ' · Failed ' + fmt(h.failed) + ' · Uncertain ' + fmt(h.uncertain) +
        (h.skipped ? ' · Skipped ' + fmt(h.skipped) : '') + '</div>' +
      '</div>';
    }).join('') : '<div style="font-size:calc(12px * var(--s));color:var(--ink-dim);">No broadcasts yet</div>';
  }, function(){
    adminToast('Failed to load history');
  });
}
