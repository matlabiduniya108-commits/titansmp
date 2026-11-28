/* Service layer. Replace the bodies later; the UI only calls these three. */
const API = {
  async status() {                       // returns {online,players,max} or null if unreachable (never faked)
    const c = TITAN, host = c.SERVER_PORT == 25565 ? c.SERVER_IP : c.SERVER_IP + ":" + c.SERVER_PORT;
    try { const r = await fetch(c.STATUS_API + host); if (!r.ok) throw 0; const d = await r.json();
      return { online: !!d.online, players: d.players ? d.players.online : 0, max: d.players ? d.players.max : c.MAX_PLAYERS };
    } catch (e) { return null; }
  },
  async leaderboard() {                  // {sample:true} means demo data is being shown
    if (TITAN.LEADERBOARD_API) { try { const r = await fetch(TITAN.LEADERBOARD_API); return { sample: false, data: await r.json() }; } catch (e) {} }
    return { sample: true, data: TITAN.sampleLeaderboard };
  },
  async discord() {                      // online member count or null
    if (!TITAN.DISCORD_GUILD_ID) return null;
    try { const r = await fetch("https://discord.com/api/guilds/" + TITAN.DISCORD_GUILD_ID + "/widget.json"); return (await r.json()).presence_count; } catch (e) { return null; }
  }
};
