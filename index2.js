const {
    Client,
    Collection,
    MessageActionRow,
    MessageButton,
    MessageEmbed,
    MessageSelectMenu,
    Modal,
    TextInputComponent,
} = require("discord.js");
const fs = require("node:fs");
const { joinVoiceChannel } = require("@discordjs/voice");
const axios = require("axios");
const db = require("pro.db");
const ms = require("ms");
const path = require('path');

// --- 💻 EXPRESS DASHBOARD SERVER IMPORTS ---
const express = require('express');
const session = require('express-session');
const app = express();
const port = process.env.PORT || 3000;
require('dotenv').config();
const ClientSecret = process.env.CLIENT_SECRET;
const ClientID = process.env.CLIENT_ID || "1446159637962424431";

// --- ⚙️ DASHBOARD SETTINGS ENGINE ---
function getGuildConfig(guildId) {
    if (!guildId) return null;
    return db.get(`dashboard_config_${guildId}`) || {
        prefix: "!",
        line_url: "https://g.top4top.io/p_35106hm2b1.gif",
        activity_room_id: "",
        welcome_channel_id: "",
        log_tickets_id: "",
        log_timeout_id: "",
        log_ban_id: "",
        log_join_leave_id: "",
        log_roles_id: "",
        log_channels_id: "",
        status_channel_id: "",
        rank_logs_id: "",
        youtube_channel_id: "",
        staff_app_enabled: false,
        staff_app_channel_id: "",
        staff_app_results_id: "",
        staff_app_role_id: "",
        trivia_bank: ""
    };
}

function setGuildConfig(guildId, config) {
    db.set(`dashboard_config_${guildId}`, config);
    console.log(`✅ Config Updated for ${guildId}:`, config.prefix);
}

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.set('trust proxy', 1);
app.use(session({
    secret: 'systemy-secret-123',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

// Dashboard Routes
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Systemy | The Ultimate Discord Bot</title>
            <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Cairo:wght@400;700;800&display=swap" rel="stylesheet">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
            <style>
                :root {
                    --bg-overlay: rgba(10, 15, 30, 0.8);
                    --card: rgba(20, 30, 50, 0.4);
                    --accent: #00f0ff;
                    --accent-secondary: #7000ff;
                    --accent-glow: rgba(0, 240, 255, 0.5);
                    --text: #ffffff;
                    --text-muted: #94a3b8;
                    --transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    background: var(--bg-overlay) url('/bg.png') no-repeat center center fixed;
                    background-size: cover;
                    background-blend-mode: overlay;
                    color: var(--text);
                    font-family: 'Outfit', 'Cairo', sans-serif;
                    overflow-x: hidden;
                }
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                    100% { transform: translateY(0px); }
                }
                .navbar {
                    padding: 1.5rem 5%;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    background: rgba(10, 15, 30, 0.5);
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    position: fixed;
                    width: 100%;
                    top: 0;
                    z-index: 100;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                }
                .logo {
                    font-size: 2.2rem;
                    font-weight: 800;
                    background: linear-gradient(to right, var(--accent), var(--accent-secondary));
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                }
                .hero {
                    height: 100vh;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    padding: 0 5%;
                    position: relative;
                }
                .hero h1 {
                    font-size: 5rem;
                    margin-bottom: 1.5rem;
                    max-width: 900px;
                    line-height: 1.1;
                    font-weight: 800;
                    text-shadow: 0 5px 20px rgba(0,0,0,0.5);
                    animation: float 6s ease-in-out infinite;
                }
                .hero p {
                    font-size: 1.4rem;
                    color: var(--text-muted);
                    margin-bottom: 3.5rem;
                    max-width: 700px;
                    font-weight: 500;
                }
                .btn-group { display: flex; gap: 2rem; z-index: 10; flex-wrap: wrap; justify-content: center; }
                .btn {
                    padding: 1.2rem 3rem;
                    border-radius: 60px;
                    font-weight: 700;
                    text-decoration: none;
                    transition: var(--transition);
                    font-size: 1.2rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }
                .btn-primary {
                    background: linear-gradient(135deg, var(--accent-secondary), var(--accent));
                    color: #fff;
                    box-shadow: 0 10px 30px var(--accent-glow);
                    border: none;
                }
                .btn-primary:hover {
                    transform: translateY(-8px) scale(1.05);
                    box-shadow: 0 20px 50px rgba(0, 240, 255, 0.7);
                }
                .btn-secondary {
                    background: rgba(255,255,255,0.05);
                    color: #fff;
                    border: 1px solid rgba(255,255,255,0.1);
                    backdrop-filter: blur(10px);
                }
                .btn-secondary:hover {
                    background: rgba(255,255,255,0.1);
                    border-color: var(--accent);
                    transform: translateY(-8px);
                    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                }
                .features {
                    padding: 8rem 5% 5rem;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
                    gap: 3rem;
                    position: relative;
                    z-index: 5;
                }
                .feature-card {
                    background: var(--card);
                    padding: 3rem 2.5rem;
                    border-radius: 30px;
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(20px);
                    transition: var(--transition);
                    text-align: center;
                }
                .feature-card:hover {
                    border-color: var(--accent);
                    transform: translateY(-15px);
                    box-shadow: 0 20px 50px rgba(0,0,0,0.5), inset 0 0 20px rgba(0, 240, 255, 0.1);
                }
                .feature-card i {
                    font-size: 3rem;
                    color: var(--accent);
                    margin-bottom: 1.5rem;
                    text-shadow: 0 0 15px var(--accent-glow);
                }
                .feature-card h3 { margin-bottom: 1rem; font-size: 1.8rem; font-weight: 700; }
                .feature-card p { color: var(--text-muted); font-size: 1.1rem; line-height: 1.6; }
            </style>
        </head>
        <body>
            <nav class="navbar">
                <div class="logo">Systemy</div>
                <a href="/login" class="btn btn-secondary" style="padding: 0.8rem 2rem; font-size: 1rem;"><i class="fas fa-sign-in-alt"></i> لوحة التحكم</a>
            </nav>
            <section class="hero">
                <h1>ارتقِ بسيرفرك إلى المستوى التالي</h1>
                <p>البوت المتكامل لإدارة وتنظيم وتطوير مجتمعك على ديسكورد. نظام حماية، فعاليات، واقتصاد في مكان واحد بتصميم مستقبلي.</p>
                <div class="btn-group">
                    <a href="https://discord.com/api/oauth2/authorize?client_id=${ClientID}&permissions=8&scope=bot%20applications.commands" class="btn btn-primary"><i class="fab fa-discord"></i> إضافة البوت</a>
                    <a href="/login" class="btn btn-secondary"><i class="fas fa-cogs"></i> لوحة التحكم</a>
                </div>
            </section>
            <section class="features">
                <div class="feature-card">
                    <i class="fas fa-shield-alt"></i>
                    <h3>حماية متطورة</h3>
                    <p>نظام مانع تكرار وحماية من السبام مع عقوبات تصاعدية ذكية تبقي مجتمعك آمناً.</p>
                </div>
                <div class="feature-card">
                    <i class="fas fa-gamepad"></i>
                    <h3>نظام فعاليات ديناميكي</h3>
                    <p>أوامر ترفيهية مثل تخمين الخرائط والأسئلة العامة مع نظام جوائز وحساب نقاط متقدم.</p>
                </div>
                <div class="feature-card">
                    <i class="fas fa-chart-line"></i>
                    <h3>سجلات دقيقة</h3>
                    <p>عمليات تسجيل شاملة (Logs) لكل ما يحدث في السيرفر لجميع الأحداث لحظة بلحظة.</p>
                </div>
            </section>
        </body>
        </html>
    `);
});
app.get('/success', (req, res) => res.sendFile(path.join(__dirname, 'public', 'success.html')));
app.get('/login', (req, res) => {
    const redirectUri = encodeURIComponent(`https://${req.get('host')}/callback`);
    res.redirect(`https://discord.com/api/oauth2/authorize?client_id=${ClientID}&redirect_uri=${redirectUri}&response_type=code&scope=identify%20guilds`);
});
app.get('/callback', async (req, res) => {
    const code = req.query.code;
    const redirectUri = `https://${req.get('host')}/callback`;
    try {
        const params = new URLSearchParams();
        params.append('client_id', ClientID);
        params.append('client_secret', ClientSecret);
        params.append('grant_type', 'authorization_code');
        params.append('code', code);
        params.append('redirect_uri', redirectUri);

        const response = await axios.post('https://discord.com/api/oauth2/token', params);
        const accessToken = response.data.access_token;
        const userRes = await axios.get('https://discord.com/api/users/@me', { headers: { Authorization: `Bearer ${accessToken}` } });
        const guildsRes = await axios.get('https://discord.com/api/users/@me/guilds', { headers: { Authorization: `Bearer ${accessToken}` } });
        req.session.user = userRes.data;
        req.session.guilds = guildsRes.data.filter(g => (g.permissions & 0x8) === 0x8);
        res.redirect('/dashboard');
    } catch (e) { res.send('Login Failed'); }
});
app.get('/dashboard', (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});
app.get('/api/user-info', (req, res) => res.json({ user: req.session.user, guilds: req.session.guilds }));
app.get('/api/config/:guildId', (req, res) => res.json(getGuildConfig(req.params.guildId)));
app.post('/api/update-config', (req, res) => {
    setGuildConfig(req.body.guildId, req.body.config);
    res.json({ success: true });
    
    // Restart logic
    setTimeout(() => {
        console.log("Restarting bot to apply changes...");
        process.exit(1); 
    }, 1500);
});
app.get('/api/guild-data/:guildId', async (req, res) => {
    try {
        const guild = await client.guilds.fetch(req.params.guildId).catch(() => null);
        if (!guild) return res.status(404).json({ error: 'Not in guild' });
        
        const channels = await guild.channels.fetch();
        const roles = await guild.roles.fetch();
        
        res.json({
            channels: channels.map(c => ({ id: c.id, name: c.name, type: c.type })),
            roles: roles.map(r => ({ id: r.id, name: r.name }))
        });
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch Discord data" });
    }
});
app.listen(port, () => console.log(`🚀 Dashboard on port ${port}`));


// --- Game Data Loading ---
let gameData = { csMaps: [], weaponList: [], csTriviaList: [], scrambleList: [] };
try {
    gameData = JSON.parse(fs.readFileSync("./gameData.json", "utf8"));
} catch (err) {
    console.error("Error loading gameData.json, using empty defaults.", err);
}

function saveGameData() {
    fs.writeFileSync("./gameData.json", JSON.stringify(gameData, null, 2));
}

let configData = {};
try {
    configData = require("./config.json");
} catch (e) {
    configData = {
        prefix: process.env.PREFIX || "!",
        Token: process.env.TOKEN || "",
        VoiceChannelID: process.env.VOICE_CHANNEL_ID || "1445463116241440941",
        GuildID: process.env.GUILD_ID || "1445463116241440941"
    };
}
const { prefix, Token, VoiceChannelID, GuildID } = configData;
// --- بيانات السكنات والأسعار المتغيرة ---
const skinsData = [
    { name: "AK-47 | Safari Mesh", rarity: "Common (Blue)", weight: 3949, basePrice: 5 },
    { name: "M4A4 | Poly Mag", rarity: "Common (Blue)", weight: 3949, basePrice: 5 },
    { name: "AWP | Mortis", rarity: "Mythical (Purple)", weight: 1000, basePrice: 40 },
    { name: "AK-47 | Slate", rarity: "Mythical (Purple)", weight: 1000, basePrice: 40 },
    { name: "M4A4 | Neo-Noir", rarity: "Legendary (Pink)", weight: 50, basePrice: 150 },
    { name: "AK-47 | Neon Rider", rarity: "Legendary (Pink)", weight: 50, basePrice: 150 },
    { name: "AWP | Dragon Lore", rarity: "Ancient (Gold/Red)", weight: 1, basePrice: 250 },
    { name: "Karambbit | Doppler", rarity: "Ancient (Gold/Red)", weight: 1, basePrice: 370 }
];

let currentMarketPrices = {};
skinsData.forEach(s => { currentMarketPrices[s.name] = s.basePrice; });

// تحديث الأسعار كل 10 ثوانٍ
setInterval(() => {
    skinsData.forEach(s => {
        // احتمال 50% ينزل السعر و 50% يطلع (سوق متعادل)
        const isDown = Math.random() < 0.5;
        const changePercent = Math.random() * 0.05; // التذبذب بحد أقصى 5%
        
        const currentPrice = currentMarketPrices[s.name];
        let newPrice = isDown 
            ? Math.floor(currentPrice * (1 - changePercent)) 
            : Math.ceil(currentPrice * (1 + changePercent));
        
        // حدود للأسعار لضمان البقاء بين 5 و 500
        let min = 5;
        let max = 500;
        if (newPrice < min) newPrice = min;
        if (newPrice > max) newPrice = max;
        
        currentMarketPrices[s.name] = newPrice;
    });
}, 10000);

const client = new Client({
    intents: [3276799],
});
client.setMaxListeners(0);

// --- VEXON SYSTEM PROTO PATCH: MULTI_ID SUPPORT ---
// This allows admins to define configs like: const TAX_ROLE_ID = "ID1, ID2, ID3";
const originalHas = Collection.prototype.has;
Collection.prototype.has = function (key) {
    if (typeof key === 'string' && key.includes(',')) {
        return key.split(',').some(k => originalHas.call(this, k.trim()));
    }
    if (Array.isArray(key)) return key.some(k => originalHas.call(this, k));
    return originalHas.call(this, key);
};

const originalGet = Collection.prototype.get;
Collection.prototype.get = function (key) {
    if (typeof key === 'string' && key.includes(',')) {
        const validItems = key.split(',').map(k => originalGet.call(this, k.trim())).filter(Boolean);
        if (validItems.length === 0) return undefined;
        if (validItems.length === 1) return validItems[0];

        // If these are channels (they have a send method), return a proxy that broadcasts
        if (validItems[0] && typeof validItems[0].send === 'function') {
            return {
                id: validItems[0].id,
                name: validItems[0].name || "Broadcast Proxy",
                parentId: validItems[0].parentId,
                guild: validItems[0].guild,
                isText: () => typeof validItems[0].isText === 'function' ? validItems[0].isText() : true,
                send: async (content) => {
                    for (const item of validItems) {
                        if (typeof item.send === 'function') await item.send(content).catch(() => { });
                    }
                    return true;
                }
            };
        }
        return validItems[0];
    }
    return originalGet.call(this, key);
};
// ------------------------------------------------
client.commands = new Collection();
client.cache = {
    guilds: {},
    channels: {},
};

const DEFAULT_VOICE_CHANNEL = VoiceChannelID || "1393984404950351872"; // [Id Voice]
const DEFAULT_GUILD_ID = GuildID || "1385929353421914297"; // [Id Server]

// Room Line
var Channels = [
    ``, // 1
    ``, // 2
    ``, // 3
    ``, // 4
    ``, // 5
];
var line = `https://g.top4top.io/p_35106hm2b1.gif`;
var color = "#ff0000";
process.on("unhandledRejection", (reason, p) => {
    console.error("Unhandled Rejection at:", p, "reason:", reason);
});
process.on("uncaughtException", (err) => {
    console.error("Uncaught Exception:", err);
});

// [Console] >> Start Bot
client.on("ready", async () => {
    try {
        console.log(`✅ Logged in as ${client.user.tag}`);

        // [Console] >> Join Voice Room
        try {
            const guild = client.guilds.cache.get(DEFAULT_GUILD_ID);
            if (!guild) {
                console.log("السيرفر غير موجود او البوت مش فيه");
            } else {
                const channel = guild.channels.cache.get(DEFAULT_VOICE_CHANNEL);
                if (!channel) {
                    console.log("روم الفويس غير موجود");
                } else {
                    try {
                        joinVoiceChannel({
                            channelId: channel.id,
                            guildId: guild.id,
                            adapterCreator: guild.voiceAdapterCreator,
                            selfDeaf: true,
                            selfMute: false,
                        });
                        console.log(`Joining Voice Channel: ${channel.name}`);
                    } catch (err) {
                        console.error("Error joining voice channel:", err);
                    }
                }
            }
        } catch (err) {
            console.error("Error while trying to join voice channel:", err);
        }

        // [Bot] >> Left Voice
        setInterval(async () => {
            try {
                const guild = client.guilds.cache.get(DEFAULT_GUILD_ID);
                if (!guild) return;

                const channel = guild.channels.cache.get(DEFAULT_VOICE_CHANNEL);
                if (!channel) return;

                // [Bot] >> Bot Not Any Voice Room
                const connection = guild.members.me.voice;
                if (!connection || !connection.channelId) {
                    console.log("البوت خرج من روم الفويس، بيحاول يدخل تاني...");
                    joinVoiceChannel({
                        channelId: channel.id,
                        guildId: guild.id,
                        adapterCreator: guild.voiceAdapterCreator,
                        selfDeaf: true,
                        selfMute: false,
                    });
                    console.log(`رجع لروم الفويس: ${channel.name}`);
                }
            } catch (err) {
                console.error("خطأ أثناء محاولة إعادة الاتصال بالفويس:", err);
            }
        }, 60 * 1000); // دقيقة

        // [Bot] >> Status 1
        const statuses = [`!helped`, `CS2 ARAB`, `DEV BY [VEXON]`];

        const updateIntervalInSeconds = 10;
        const updateIntervalInMilliseconds = updateIntervalInSeconds * 1000;

        const updateStatus = () => {
            const randomIndex = Math.floor(Math.random() * statuses.length);
            const selectedStatus = statuses[randomIndex];
            client.user.setActivity(selectedStatus, {
                type: "STREAMING",
                url: "https://www.youtube.com/@pixez007/",
            });
        };

        client.once("ready", () => {
            updateStatus();
            setInterval(updateStatus, updateIntervalInMilliseconds);
        });
        updateStatus();
        setInterval(updateStatus, updateIntervalInMilliseconds);

        // [Console] >> Logs
        console.log(`================`);
        console.log(`Bot Name : ${client.user.username}`);
        console.log(`Bot Tag : ${client.user.tag}`);
        console.log(`Bot Id : ${client.user.id}`);
        console.log(`Servers Count : ${client.guilds.cache.size}`);
        console.log(`Users Count : ${client.guilds.cache.reduce((total, g) => total + (g.memberCount || 0), 0).toLocaleString()}`);
        console.log(`Start With >> VEXON >> [IDK SHOP] <<`);
        console.log(`================`);
    } catch (err) {
        console.error("Error in ready handler:", err);
    }
});

// [Server] >> Auto Line In Room
client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (Channels.includes(message.channel.id)) {
        message.channel.send(line).catch(console.error);
    }
});

client.on("messageCreate", (message) => {
    if (message.content.includes("has transferred")) {
        const TransformEmbed = new MessageEmbed().setImage(line).setColor(color);
        message.channel.send({ embeds: [TransformEmbed] }).catch(console.error);
    }
});

client.on("messageCreate", (message) => {
    if (message.content.includes("قام بتحويل")) {
        const TransformEmbed = new MessageEmbed().setImage(line).setColor(color);
        message.channel.send({ embeds: [TransformEmbed] }).catch(console.error);
    }
});

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (
        message.content === "line" ||
        message.content === "Line" ||
        message.content === "LINE" ||
        message.content === "خط"
    ) {
        if (message.member && message.member.permissions.has("ADMINISTRATOR")) {
            try {
                await message.delete();
            } catch { }
            message.channel.send({
                embeds: [
                    new MessageEmbed()
                        .setTitle("CS2 SYSTEM")
                        .setTimestamp()
                        .setColor(color)
                        .setImage(line),
                ],
            });
        } else {
            message.channel.send("> ** ليس لديك الصلاحية لاستخدام هذا الأمر.**");
        }
    }
});

// [Bot] >> Status 2
const statusChannelID = "1393984420498767954"; // [Id Room]
let statusMessage;

async function updateBotStatus() {
    const channel = client.channels.cache.get(statusChannelID);
    if (!channel) return console.log("لم يتم العثور على الروم المحددة لحالة البوت.");

    const isOnline = client.ws.ping < 500;
    const status = isOnline
        ? "**ONLINE** <:time:1391012321345671229>"
        : "**OFFLINE** <:closed:1391012332896784528>";

    const color = isOnline ? "#00ff88" : "#ff4444";

    const embed = new MessageEmbed()
        .setAuthor({
            name: "CS2 SYSTEM • Bot",
            iconURL: client.user.displayAvatarURL(),
        })
        .setColor(color)
        .setTitle("<:__:1391012330992701531>〡CS2 Bot Status")
        .setDescription(`
> <:speed_connect:1391012316497186886>〡**Status:** ${status}
> <:time_play:1391012323430371338>〡**Bot Time:** <t:${Math.floor(client.readyTimestamp / 1000)}:R>
> <:1362527219381047526:1391023613158756465>〡**Ping:** \`${client.ws.ping}ms\`
    `)
        .addFields(
            {
                name: "<:ip:1391012335140868096>〡Last Update",
                value: `<t:${Math.floor(Date.now() / 1000)}:R>`,
                inline: true,
            },
            {
                name: "<:veh:1391012325603151953>〡Version",
                value: `v${require("./package.json").version || "1.3.2"}`,
                inline: true,
            },
            {
                name: "<:__:1391012330992701531>〡Developer",
                value: "<@668562397274832896>",
                inline: false,
            }
        )
        .setThumbnail(client.user.displayAvatarURL({ size: 1024 }))
        .setImage("https://l.top4top.io/p_3577xvti91.jpg")
        .setFooter({
            text: "VEXON CS2 BOT • BOT STATUS",
            iconURL: client.user.displayAvatarURL(),
        })
        .setTimestamp();

    try {
        if (!statusMessage) {
            const messages = await channel.messages.fetch({ limit: 10 });
            const existing = messages.find((msg) => msg.author.id === client.user.id);
            if (existing) statusMessage = existing;
            else statusMessage = await channel.send({ embeds: [embed] });
        } else {
            await statusMessage.edit({ embeds: [embed] });
        }
    } catch (err) {
        console.error("خطأ أثناء تحديث الحالة:", err);
    }
}
client.once("ready", async () => {
    await updateBotStatus();
    setInterval(updateBotStatus, 60 * 1000); // دقيقة

    // YouTube Monitor
    checkYouTube();
    setInterval(checkYouTube, 30 * 60 * 1000); // 30 mins
});

// 0 - Level System
const voiceCheckInterval = 30 * 60 * 1000; //  نص ساعة
const baseWordXP = 10; // XP Chat
const baseVoiceXP = 10; // XP Voice
const baseWordGoal = 20; // أول هدف كلمات
const maxLevel = 100; // الحد الأقصى للمستوى
const levelChannelId = ""; // [Id Log Room]

client.on("messageCreate", async (message) => {
    if (message.author.bot || !message.guild) return;

    const userId = message.author.id;
    const guildId = message.guild.id;
    const wordCount = message.content.split(/\s+/).length;

    let userData;
    try {
        userData = db.get(`user_${guildId}_${userId}`);
    } catch (err) {
        console.error("Database Error (Level System):", err);
        userData = null;
    }
    
    if (!userData)
        userData = {
            xp: 0,
            level: 0,
            totalWords: 0,
            totalMessages: 0,
            voiceMinutes: 0,
            lastDaily: 0,
            inventory: [],
            steamId: null,
            nextGoal: baseWordGoal,
        };

    userData.totalWords += wordCount;
    userData.totalMessages = (userData.totalMessages || 0) + 1;

    // Award 10 coins every 300 messages
    if (userData.totalMessages % 300 === 0) {
        const coinKey = `cscoins_${guildId}_${userId}`;
        const currentCoins = db.get(coinKey) || 0;
        db.set(coinKey, currentCoins + 10);
        message.reply(`> 🎉 **تهانينا! لقد أكملت 300 رسالة وحصلت على 10 عملات CS2 هدية!** 💰`).catch(() => { });
    }

    if (userData.totalWords >= userData.nextGoal) {
        userData.xp += baseWordXP;
        userData.totalWords = 0;
        userData.nextGoal = Math.round(userData.nextGoal * 1.5);

        const embed = new MessageEmbed()
            .setColor("#00ff99")
            .setDescription(
                `💬 **${message.author.username}** حصل على **${baseWordXP} XP** بعد كتابة ${userData.nextGoal} كلمة!`
            );
        message.channel.send({ embeds: [embed] });
    }

    const neededXP = getXPForNextLevel(userData.level);
    if (userData.xp >= neededXP && userData.level < maxLevel) {
        userData.level += 1;
        userData.xp -= neededXP;

        const levelEmbed = new MessageEmbed()
            .setColor("#ff4444")
            .setTitle("🎉 مستوى جديد!")
            .setDescription(
                `🚀 ${message.author.username} وصل للمستوى **${userData.level}** من **${maxLevel}** 🎯`
            )
            .setThumbnail(message.author.displayAvatarURL())
            .setTimestamp();

        const levelChannel = message.guild.channels.cache.get(levelChannelId);
        if (levelChannel) levelChannel.send({ embeds: [levelEmbed] });
    }

    db.set(`user_${guildId}_${userId}`, userData);
});

setInterval(async () => {
    client.guilds.cache.forEach((guild) => {
        const levelChannel = guild.channels.cache.get(levelChannelId);

        guild.members.cache.forEach((member) => {
            if (
                member.voice.channel &&
                !member.user.bot &&
                member.voice.channel.members.has(member.id)
            ) {
                const userId = member.id;
                const guildId = guild.id;

                let userData = db.get(`user_${guildId}_${userId}`);
                if (!userData)
                    userData = {
                        xp: 0,
                        level: 0,
                        totalWords: 0,
                        voiceMinutes: 0,
                        lastDaily: 0,
                        inventory: [],
                        steamId: null,
                        nextGoal: baseWordGoal,
                    };

                userData.xp += baseVoiceXP;
                userData.voiceMinutes = (userData.voiceMinutes || 0) + 30;

                // Award 5 coins every 5 hours (300 minutes)
                if (userData.voiceMinutes >= 300) {
                    userData.voiceMinutes = 0;
                    const coinKey = `cscoins_${guildId}_${userId}`;
                    const currentCoins = db.get(coinKey) || 0;
                    db.set(coinKey, currentCoins + 5);
                    const coinEmbed = new MessageEmbed()
                        .setColor("#ffaa00")
                        .setDescription(`🎧 <@${member.id}> حصل على **5 كوينس** لتواجده في الفويس 5 ساعات!`);
                    if (levelChannel) levelChannel.send({ embeds: [coinEmbed] });
                }

                const embed = new MessageEmbed()
                    .setColor("#ffaa00")
                    .setDescription(
                        `🎧 <@${member.id}> حصل على **${baseVoiceXP} XP** لتواجده في الفويس نص ساعة!`
                    );

                if (levelChannel) levelChannel.send({ embeds: [embed] });

                const neededXP = getXPForNextLevel(userData.level);
                if (userData.xp >= neededXP && userData.level < maxLevel) {
                    userData.level += 1;
                    userData.xp -= neededXP;

                    const levelEmbed = new MessageEmbed()
                        .setColor("#ff4444")
                        .setTitle("🎉 مستوى جديد!")
                        .setDescription(
                            `🚀 <@${member.id}> وصل للمستوى **${userData.level}** من **${maxLevel}** 🎯`
                        )
                        .setThumbnail(member.user.displayAvatarURL())
                        .setTimestamp();

                    if (levelChannel) levelChannel.send({ embeds: [levelEmbed] });
                }

                db.set(`user_${guildId}_${userId}`, userData);
            }
        });
    });
}, voiceCheckInterval);

client.on("messageCreate", async (message) => {
    if (message.author.bot || !message.guild) return;

    if (message.content.toLowerCase().startsWith("!rank")) {
        const user = message.mentions.users.first() || message.author;
        const guildId = message.guild.id;
        const userData = db.get(`user_${guildId}_${user.id}`);

        if (!userData)
            return message.reply("هذا المستخدم لا يملك بيانات بعد.");

        const neededXP = getXPForNextLevel(userData.level);

        const embed = new MessageEmbed()
            .setColor("#0099ff")
            .setTitle(`📈〡Level System - User > ${user.username}`)
            .setThumbnail(user.displayAvatarURL())
            .addFields(
                { name: "> **💰〡Current level**", value: `**${userData.level}**`, inline: true },
                { name: "> **🎟️〡Xp**", value: `**${userData.xp}/${neededXP}**`, inline: true },
                { name: "> **💬〡Total Messages**", value: `**${userData.totalMessages || 0}**`, inline: true },
                { name: "> **🎐〡Written words**", value: `**${userData.totalWords}**`, inline: true },
                { name: "> **🃏〡Next Level**", value: `**${userData.nextGoal} كلمة**`, inline: true }
            );

        if (userData.steamId) {
            let steamUrl = userData.steamId.startsWith("http") ? userData.steamId : `https://steamcommunity.com/profiles/${userData.steamId}`;
            embed.addFields({ name: "> **🎮〡Steam Profile**", value: `[اضغط هنا للوصول](${steamUrl})`, inline: true });
        }

        embed.setFooter({ text: `VEXON CS2 BOT | Dev By VEXON` })
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
});

function getXPForNextLevel(level) {
    return 100 + level * 50; // مثال: ليفل 0 = 100 XP، ليفل 1 = 150 XP، ليفل 2 = 200 XP...
}

// 1 - Quran
const {
    createAudioPlayer,
    createAudioResource,
    NoSubscriberBehavior,
} = require("@discordjs/voice");

const ALLOWED_TEXT_CHANNEL = "1445463116241440941"; // [Id Quran Room]
const quranList = [
    { name: "سورة الحاقة", url: "https://h.top4top.io/m_35675uims1.mp3" },
    { name: "سورة الضحى", url: "https://c.top4top.io/m_3567p7mi21.mp3" },
    { name: "سورة الفلق", url: "https://h.top4top.io/m_3567rv7h11.mp3" },
    { name: "سورة الكافرون", url: "https://d.top4top.io/m_3567qr64j1.mp3" },
    { name: "سورة الرعد", url: "https://i.top4top.io/m_3568a0hb61.mp3" },
    { name: "سورة الكهف", url: "https://e.top4top.io/m_3568sbwr51.mp3" },
    { name: "سورة الفرقان", url: "https://d.top4top.io/m_3568sry5j1.mp3" },
    { name: "سورة العنكبوت", url: "https://d.top4top.io/m_356840vhr1.mp3" },
    { name: "سورة يس", url: "https://g.top4top.io/m_3568acke81.mp3" },
    { name: "سورة النازعات", url: "https://f.top4top.io/m_3568prcxo1.mp3" },
];

let connection;
const player = createAudioPlayer({
    behaviors: { noSubscriber: NoSubscriberBehavior.Play },
});

let currentVolume = 1.0;

async function sendFixedEmbed(channel) {
    const embed = new MessageEmbed()
        .setAuthor({
            name: "📖〡التحكم بأستماع القرآن الكريم",
            iconURL: "https://a.top4top.io/p_3568acrc01.png"
        })
        .setDescription(
            "🕌 **استمع إلى آيات من الذكر الحكيم**\n\n" +
            "🎧 يمكنك التحكم في التشغيل عبر الأزرار :\n" +
            "› ▶️ لتشغيل القرأن\n" +
            "› ⏸️ للإيقاف\n\n" +
            "💫 *«رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ».*"
        )
        .setColor("#009E60")
        .setThumbnail("https://a.top4top.io/p_3568acrc01.png")
        .setImage("https://i.top4top.io/p_3568xttt71.png")
        .setFooter({
            text: "اللهم اجعل القرآن ربيع قلوبنا 🌿",
            iconURL: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        })
        .setTimestamp();

    const row = new MessageActionRow().addComponents(
        new MessageButton().setCustomId("play_quran").setLabel("▶️ تشغيل").setStyle("SUCCESS"),
        new MessageButton().setCustomId("stop_quran").setLabel("⏹️ إيقاف").setStyle("DANGER")
    );

    await channel.send({ embeds: [embed], components: [row] });
}

// Play Quran
async function playSura(sura, interaction) {
    const member = interaction.member;
    const voiceChannel = member.voice.channel;

    if (!voiceChannel) {
        return interaction.reply({
            content: "> **يجب أن تكون في روم صوتي لتشغيل القرآن الكريم.**",
            ephemeral: true,
        });
    }

    if (!connection) {
        connection = joinVoiceChannel({
            channelId: voiceChannel.id,
            guildId: interaction.guild.id,
            adapterCreator: interaction.guild.voiceAdapterCreator,
            selfDeaf: true,
        });
    }

    const resource = createAudioResource(sura.url, { inlineVolume: true });
    resource.volume.setVolume(currentVolume);
    player.play(resource);
    connection.subscribe(player);
}

client.once("ready", async () => {
    const channel = await client.channels.fetch(ALLOWED_TEXT_CHANNEL);
    await channel.bulkDelete(5).catch(() => { });
    await sendFixedEmbed(channel);
});

client.on("interactionCreate", async (interaction) => {
    if (!interaction.isButton()) return;
    const { customId, channel } = interaction;

    // Start
    if (customId === "play_quran") {
        const embed = new MessageEmbed()
            .setTitle("اختر السورة لتشغيلها")
            .setColor("#00ff99");

        const rows = [];
        for (let i = 0; i < quranList.length; i += 5) {
            const row = new MessageActionRow();
            quranList.slice(i, i + 5).forEach((sura) => {
                row.addComponents(
                    new MessageButton()
                        .setCustomId(`sura_${sura.name}`)
                        .setLabel(sura.name)
                        .setStyle("PRIMARY")
                );
            });
            rows.push(row);
        }

        await interaction.reply({ embeds: [embed], components: rows, ephemeral: true });
    }

    // Stop
    if (customId === "stop_quran") {
        player.stop();
        await interaction.reply({ content: "> **⏹️ تم إيقاف التشغيل.**", ephemeral: true });
    }

    // Choose Quran
    if (customId.startsWith("sura_")) {
        const suraName = customId.replace("sura_", "");
        const sura = quranList.find((s) => s.name === suraName);
        if (!sura) return;

        await playSura(sura, interaction);

        const volumeRow = new MessageActionRow().addComponents(
            new MessageButton().setCustomId("vol_up").setLabel("🔊 رفع الصوت").setStyle("SUCCESS"),
            new MessageButton().setCustomId("vol_down").setLabel("🔉 خفض الصوت").setStyle("PRIMARY")
        );

        await interaction.update({
            content: `يتم الآن تشغيل **${sura.name}**`,
            components: [volumeRow],
            embeds: [],
        });
    }

    // Volum +
    if (customId === "vol_up") {
        currentVolume = Math.min(currentVolume + 0.1, 2.0);
        player.state.resource.volume.setVolume(currentVolume);
        await interaction.reply({ content: `🔊 الصوت الآن: ${(currentVolume * 100).toFixed(0)}%`, ephemeral: true });
    }

    // Vplum -
    if (customId === "vol_down") {
        currentVolume = Math.max(currentVolume - 0.1, 0.1);
        player.state.resource.volume.setVolume(currentVolume);
        await interaction.reply({ content: `🔉 الصوت الآن: ${(currentVolume * 100).toFixed(0)}%`, ephemeral: true });
    }
});


client.on("interactionCreate", async (interaction) => {
    if (!interaction.isButton()) return;
    if (!interaction.customId.startsWith("quran_")) return;

    const suraName = interaction.customId.replace("quran_", "");
    const sura = quranList.find((s) => s.name === suraName);
    if (!sura) return;

    autoMode = false;
    await interaction.reply({
        content: `يتم الآن تشغيل **${sura.name}**...`,
        ephemeral: true,
    });

    const guild = interaction.guild;
    const channel = guild.channels.cache.get(DEFAULT_VOICE_CHANNEL);
    if (!channel) return interaction.followUp("لم أجد روم الصوت المحدد.");

    connection = joinVoiceChannel({
        channelId: channel.id,
        guildId: guild.id,
        adapterCreator: guild.voiceAdapterCreator,
        selfDeaf: true,
        selfMute: false,
    });

    try {
        const resource = createAudioResource(sura.url);
        player.play(resource);
        connection.subscribe(player);
    } catch (err) {
        console.error("خطأ أثناء التشغيل:", err);
        interaction.followUp("حدث خطأ أثناء تشغيل السورة.");
    }
});


// 2 - Auto Reaction
const AUTO_REACT_CHANNEL = "1393984399422390423"; // [Id React Room]
const AUTO_EMOJI = "❤️";

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (message.channel.id === AUTO_REACT_CHANNEL) {
        try {
            await message.react(AUTO_EMOJI);
        } catch (err) {
            console.error("خطأ في إضافة الرياكشن:", err);
        }
    }
});

// 2.1 - YouTube Announcement (Automated)
async function checkYouTube() {
    const YT_CHANNEL_ID = "UChYPEOQRZyRZg1UWHFiZWRg";
    const DISCORD_CHANNEL_ID = "1394254464818479146";
    const RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YT_CHANNEL_ID}`;

    try {
        const response = await axios.get(RSS_URL);
        const xml = response.data;

        const entryMatch = xml.match(/<entry>([\s\S]*?)<\/entry>/);
        if (!entryMatch) return;

        const entry = entryMatch[1];
        const videoIdMatch = entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/);
        const titleMatch = entry.match(/<title>(.*?)<\/title>/);
        const linkMatch = entry.match(/<link rel="alternate" href="(.*?)"\/>/);

        if (!videoIdMatch || !linkMatch) return;

        const videoId = videoIdMatch[1];
        const title = titleMatch ? titleMatch[1] : "فيديو جديد";
        const videoLink = linkMatch[1];

        const lastId = db.get("last_yt_video_id");
        if (videoId !== lastId) {
            db.set("last_yt_video_id", videoId);

            const channel = client.channels.cache.get(DISCORD_CHANNEL_ID);
            if (channel) {
                channel.send(`@here @everyone فيديو جديد على اليوتيوب\n**${title}**\n${videoLink}`).catch(() => { });
            }
        }
    } catch (err) {
        console.error("Error checking YouTube RSS:", err.message);
    }
}

// 3 - tax
const TAX_ROLE_ID = "1393984340509200404"; // [Acces Role]

client.on("messageCreate", async (message) => {
    if (!message.content.startsWith(prefix) || message.author.bot) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === "tax") {
        if (TAX_ROLE_ID && TAX_ROLE_ID !== "" && !message.member.roles.cache.has(TAX_ROLE_ID)) {
            return message.reply("> ** ليس لديك الصلاحية لاستخدام هذا الأمر.**");
        }

        let args1 = message.content.split(" ").slice(1).join(" ");
        if (args1.endsWith("m")) args1 = args1.replace(/m/gi, "") * 1000000;
        else if (args1.endsWith("k")) args1 = args1.replace(/k/gi, "") * 1000;
        else if (args1.endsWith("M")) args1 = args1.replace(/M/gi, "") * 1000000;
        else if (args1.endsWith("K")) args1 = args1.replace(/K/gi, "") * 1000;
        else if (args1.endsWith("b")) args1 = args1.replace(/b/gi, "") * 1000000000;
        else if (args1.endsWith("B")) args1 = args1.replace(/B/gi, "") * 1000000000;

        let args2 = parseInt(args1);
        let tax = Math.floor((args2 * 20) / 19 + 1);
        let tax2 = Math.floor((args2 * 20) / 19 + 1 - args2);
        let tax3 = Math.floor((tax2 * 20) / 19 + 1);
        let tax4 = Math.floor(tax2 + tax3 + args2);

        if (!args2 || isNaN(args2) || args2 < 1) {
            return message.reply("> ** Error: Input Must Be A Valid Number Greater Than 1 ⚠⚠ **");
        }

        let row = new MessageActionRow().addComponents(
            new MessageButton()
                .setCustomId("tax_mediator")
                .setLabel("الضرايب بالوسيط")
                .setEmoji("👮")
                .setStyle("SUCCESS")
        );

        let row2 = new MessageActionRow().addComponents(
            new MessageButton()
                .setCustomId("tax_back")
                .setLabel("الرجوع للضرايب العاديه")
                .setEmoji("↩️")
                .setStyle("DANGER")
        );

        let m = await message.reply({
            content: `> **  Your Tax Is: __${tax}__**`,
            components: [row],
        });

        let collector = m.createMessageComponentCollector({
            filter: (i) => i.user.id === message.author.id,
            time: 3600000,
            max: 2,
        });

        collector.on("collect", async (i) => {
            if (i.customId === "tax_mediator") {
                await m.edit({
                    content: `> **  Your Tax Is: __${tax4}__**`,
                    components: [row2],
                });
                await i.deferUpdate();
            }
            if (i.customId === "tax_back") {
                await m.edit({
                    content: `> **  Your Tax Is: __${tax}__**`,
                    components: [row],
                });
                await i.deferUpdate();
            }
        });
    }
});

// 4 - Azkar System
const AZKAR_CHANNEL_ID = "1394275582807642266"; // [Id Azkar Room]
const azkarList = [
    "> 🌿 **سبحان الله وبحمده، سبحان الله العظيم**",
    "> 🌿 **لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير**",
    "> 🌿 **استغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه**",
    "> 🌿 **اللهم صل وسلم على نبينا محمد ﷺ**",
    "> 🌿 **سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر**",
    "> 🌿 **اللهم اجعلنا من الذاكرين الشاكرين**",
    "> 🌿 **اللهم اجعل القرآن ربيع قلوبنا ونور صدورنا وجلاء أحزاننا**",
    "> 🌿 **حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم**",
    "> 🌿 **لا حول ولا قوة إلا بالله العلي العظيم**",
    "> 🌿 **رب اغفر لي ولوالدي وللمؤمنين يوم يقوم الحساب**",
    "> 🌿 **اللهم اغفر للمسلمين والمسلمات، الأحياء منهم والأموات**",
    "> 🌿 **اللهم ارزقنا حسن الخاتمة**",
    "> 🌿 **اللهم اجعل آخر كلامنا من الدنيا شهادة أن لا إله إلا الله**",
    "> 🌿 **اللهم إني أعوذ بك من الهم والحَزَن وأعوذ بك من العجز والكسل**",
    "> 🌿 **اللهم يا مقلب القلوب ثبت قلبي على دينك**",
    "> 🌿 **رضيت بالله ربًا، وبالإسلام دينًا، وبمحمد ﷺ نبيًا ورسولًا**",
    "> 🌿 **اللهم إنك عفو تحب العفو فاعفُ عني**",
    "> 🌿 **ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار**",
    "> 🌿 **اللهم اجعلنا من أهل القرآن الذين هم أهلك وخاصتك**",
    "> 🌿 **اللهم اشفِ مرضانا ومرضى المسلمين وارحم موتانا وموتى المسلمين**",
    "> 🌿 **اللهم ارزقنا توبةً نصوحًا قبل الموت، وشهادة عند الموت، وجنّة بعد الموت**",
    "> 🌿 **اللهم اجعلنا من الذين لا خوف عليهم ولا هم يحزنون**",
    "> 🌿 **اللهم اجعلنا من المصلين المحافظين على صلواتهم بخشوع**",
    "> 🌿 **اللهم اجعلنا من عبادك الصالحين الفائزين برضاك وجنّتك**",
    "> 🌿 **اللهم تقبّل صلاتنا وصيامنا وقيامنا وسائر أعمالنا**",
];

client.on("ready", () => {
    setInterval(() => {
        try {
            const channel = client.channels.cache.get(AZKAR_CHANNEL_ID);
            if (!channel) return console.log("لم أجد روم الأذكار");

            const randomZikr = azkarList[Math.floor(Math.random() * azkarList.length)];

            const embed = new MessageEmbed()
                .setTitle("📖〡Azkar")
                .setDescription(randomZikr)
                .setColor("#00ff99")
                .setFooter({ text: "🕌 تذكر الله يطمئن قلبك" })
                .setTimestamp();

            channel.send({ embeds: [embed] }).catch(console.error);
        } catch (err) {
            console.error("خطأ في إرسال الأذكار:", err);
        }
    }, 15 * 60 * 1000); // ربع ساعة
});

// 5 - info
client.on("messageCreate", async (message) => {
    if (!message.content.startsWith(prefix) || message.author.bot) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === "info") {
        const embed = new MessageEmbed()
            .setTitle("> ** 🤖〡Information To Bot CS2**")
            .setThumbnail(client.user.displayAvatarURL({ dynamic: true }))
            .setColor("#ff9900")
            .addFields(
                { name: "> **😊〡Bot Name :**", value: `**${client.user.username}**`, inline: true },
                { name: "> **💠〡Bot Made :**", value: "**VEXON CS2 **", inline: true },
                { name: "> **🕐〡Bot Made Date :**", value: "**31/9/2025**", inline: true },
                { name: "> **🔘〡Bot Info :**", value: "**بوت لإدارة السيرفر، إرسال أذكار، حساب الضريبة، والعديد من الأوامر الأخرى.**" }
            )
            .setFooter({ text: `Requested by ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp()
            .setImage(line);

        message.channel.send({ embeds: [embed] });
    }
});

// 6 - sendall 
client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith(prefix + "sendall")) return;

    const allowedRoleId = "1393984340509200404"; // [Acces Role]

    if (!message.member.roles.cache.has(allowedRoleId)) {
        return message.reply("> ** ليس لديك الصلاحية لاستخدام هذا الأمر.**");
    }

    const msgContent = message.content.split(" ").slice(1).join(" ");
    if (!msgContent) return message.reply("> ** من فضلك اكتب رسالة**");

    await message.delete().catch(() => { });

    let sentCount = 0;
    let failedCount = 0;

    for (const guild of client.guilds.cache.values()) {
        const members = guild.members.cache.filter(m => !m.user.bot);

        for (const member of members.values()) {
            try {
                await member.send(msgContent);
                sentCount++;
            } catch {
                failedCount++;
            }
        }
    }

    message.channel.send(
        ` تم إرسال الرسالة لـ **${sentCount}** عضو في كل السيرفرات، وفشل الإرسال لـ **${failedCount}** عضو.`
    );
});

// 7 - Welcome
client.on("guildMemberAdd", async (member) => {
    try {
        const welcomeChannelId = ""; // [Id Welcome Room]
        const mentionChannels = [
            "", // [Script Free]
            "", // [Script Sell]
            "", // [Anti Cheat]
        ];

        const channel = member.guild.channels.cache.get(welcomeChannelId);
        if (!channel) return console.log("لم أجد روم الترحيب");

        const memberCount = member.guild.memberCount;
        const embed = new MessageEmbed()
            .setTitle("👋〡Welcome In Server CS2 arab!")
            .setDescription(
                `> Welcome to the server, ${member}! 🎉\n\n> You are the member number **${memberCount}** ✨`
            )
            .setColor("#00ffcc")
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .setFooter({
                text: `welcome to have you here in ${member.guild.name}`,
                iconURL: member.guild.iconURL(),
            })
            .setTimestamp();

        await channel.send({ embeds: [embed] });

        // WELCOME DM
        try {
            await member.send({ embeds: [embed] });
        } catch (dmError) {
            console.log(`لم أستطع إرسال رسالة ترحيب في الخاص إلى <@${member.id}>`);
        }

        for (const roomId of mentionChannels) {
            const room = member.guild.channels.cache.get(roomId);
            if (!room) continue;
            const msg = await room.send({
                content: `> 👋 ${member} شيك هنا ⬇️`,
            });
            setTimeout(() => {
                msg.delete().catch(() => { });
            }, 9000); // 9 ثواني
        }

    } catch (err) {
        console.error("خطأ في رسالة الترحيب:", err);
    }
});

// 8 - remind
function parseTime(str) {
    const match = str.match(/^(\d+)(s|m|h|d)$/);
    if (!match) return null;
    const value = parseInt(match[1]);
    const unit = match[2];
    switch (unit) {
        case "s": return value * 1000;
        case "m": return value * 60 * 1000;
        case "h": return value * 60 * 60 * 1000;
        case "d": return value * 24 * 60 * 60 * 1000;
        default: return null;
    }
}

client.on("messageCreate", async (message) => {
    if (message.author.bot || !message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift()?.toLowerCase();

    if (command === "remind") {
        const allowedRoleID = "1393984340509200404"; // [Acces Role]
        if (!message.member.roles.cache.has(allowedRoleID)) {
            return message.reply("ليس لديك صلاحية لاستخدام هذا الأمر.");
        }

        const timeStr = args[0];
        const target = message.mentions.members.first();
        const reminder = args.slice(target ? 2 : 1).join(" ");

        if (!timeStr || !reminder)
            return message.reply("> ** Use : `!remind <Time> [@Member] <Message>`\nمثلاً: `!remind 30m @Soufian تعال بليل`**");

        const ms = parseTime(timeStr);
        if (!ms)
            return message.reply("صيغة الوقت غير صحيحة. استخدم `s`, `m`, `h`, أو `d` فقط.\nمثلاً: `10m`, `2h`, `1d`");

        const embed = new MessageEmbed()
            .setColor("#00ff99")
            .setTitle("✅〡Access Set Your Time !")
            .setDescription(
                `> **⏰〡Time :** ${timeStr}\n> **💬〡Message :** ${reminder}\n> **👤〡Member :** ${target ? target : message.author
                }`
            )
            .setFooter({ text: "سيتم إرسال التذكير اليك بعد انتهاء المدة." });

        message.reply({ embeds: [embed] });

        setTimeout(async () => {
            const receiver = target || message.author;
            try {
                await receiver.send({
                    embeds: [
                        new MessageEmbed()
                            .setColor("#ffcc00")
                            .setTitle("⏰〡Info !")
                            .setDescription(`> ${reminder}`)
                            .setFooter({
                                text: `To Server ${message.guild.name}`,
                            }),
                    ],
                });
            } catch {
                message.channel.send(`🔔 ${receiver} تذكيرك: ${reminder}`);
            }
        }, ms);
    }
});

// 9 - helped
const HELP_CHANNEL_ID = "1487175326332227614"; // [Id Command Room]

client.on("messageCreate", async (message) => {
    if (message.author.bot || !message.guild) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift()?.toLowerCase();

    if (command === "helped") {
        if (message.channel.id !== HELP_CHANNEL_ID) {
            return message.reply(`> **هذا الأمر مسموح فقط في <#${HELP_CHANNEL_ID}>**`);
        }
        message.delete().catch(() => { });

        const mainEmbed = new MessageEmbed()
            .setColor("#00FFFF")
            .setTitle("**📖〡Help Panel**")
            .setDescription(`
> 💠 **CS2 BOT - Your Ultimate Discord Assistant**  
> ✨ _بوت متكامل يقدم لك كل ما تحتاجه داخل سيرفرك!_

━━━━━━━━━━━━━━━━━━━  
### 🧭 | General Information  
**🔹〡Version:** 1.0.0
**🔹〡Developer:** <@samoray1962> 🧠  
**🔹〡Prefix:** \`${prefix}\`  
**🔹〡Language:** English / العربية  
**🔹〡Framework:** Discord.js v 13 & 14
━━━━━━━━━━━━━━━━━━━  

### 🧩 | What Can This Bot Do? / ماذا يمكن للبوت أن يفعل؟
> 🏰〡إدارة السيرفر بشكل احترافي  
> 💬〡نظام تذاكر متكامل  
> 💰〡نظام كوينات وجوائز يومية  
> 🧾〡أوامر حماية وفلترة  
> 📊〡إحصائيات وملفات شخصية  
> ⚙️〡أدوات مشرفين قوية وسريعة  
> 📔〡بانل لأستماع القرأن الكريم و نظام ارسال اذكار
> 💡〡فيدباك مميز لتقييم مستوي السرفر
> 🔮〡نظام لفلات كتابيه وصوتيه
> 🎎〡نظام ترحيب متطور
> 🀄〡برود كاست ورسال رسايل عن طريق بوت وارسال رسايل في خاص شخص
> 📊〡حاله بوت مميزه تعرض الحاله بتاعته
> 💲〡نظام جيف اواي لبدأ توزيع هدايا
> 💱〡حساب ضريبه الكريديت بالوسيط وبدون وسيط
━━━━━━━━━━━━━━━━━━━  

### 🧡 | Why Choose CS2?
> 🚀〡أداء سريع جدًا بدون لاج  
> 🎨〡تصميم رسائل تفاعلية جذابة  
> 🔐〡حماية كاملة ضد السبام والهاك  
> 🌙〡تحديثات مستمرة وأفكار جديدة  
━━━━━━━━━━━━━━━━━━━  

### 🌍 | Join Our Community
> **🔗〡Support Server:** [Click Here](https://discord.gg/V4bZmHs7wt)  
━━━━━━━━━━━━━━━━━━━  

🪄 **اختر القسم من القائمة بالأسفل لعرض أوامره بسهولة!**
`)
            .setThumbnail(client.user.displayAvatarURL())
            .setImage("https://cdn.discordapp.com/attachments/1107735952612368497/123456789012345678/help-banner.gif") // يمكنك تغيير الصورة
            .setFooter({
                text: `CS2 SYSTEM | Dev By VEXON`,
                iconURL: message.author.displayAvatarURL(),
            });

        const menu = new MessageActionRow().addComponents(
            new MessageSelectMenu()
                .setCustomId("help_menu")
                .setPlaceholder("📂 اختر قسم من هنا...")
                .addOptions([
                    {
                        label: "🌍〡General Cmd",
                        description: "عرض جميع الأوامر العامة.",
                        value: "general",
                        emoji: "🌍",
                    },
                    {
                        label: "⚙️〡Admin Cmd",
                        description: "كل أوامر التحكم والإدارة.",
                        value: "admin",
                        emoji: "⚙️",
                    },
                    {
                        label: "🎉〡GiveAway Cmd",
                        description: "إنشاء وإدارة الجيف أواي.",
                        value: "giveaway",
                        emoji: "🎉",
                    },
                    {
                        label: "💰〡Coins Cmd",
                        description: "عرض وتحويل الكوينات.",
                        value: "coins",
                        emoji: "💰",
                    },
                    {
                        label: "🎟️〡Rate & Ticket Cmd",
                        description: "نظام التذاكر وتقييم السيرفر.",
                        value: "tickets",
                        emoji: "🎟️",
                    },
                    {
                        label: "🎮〡CS2 Games & Store",
                        description: "فعاليات CS2 والمتجر.",
                        value: "cs2games",
                        emoji: "🎮",
                    },
                ])
        );

        const sent = await message.channel.send({
            embeds: [mainEmbed],
            components: [menu],
        });

        const embeds = {
            general: new MessageEmbed()
                .setColor("#00BFFF")
                .setTitle("🌍〡**General Commands | الأوامر العامة**")
                .setDescription(`
> ✨ **اكتشف أوامر البوت العامة، سهلة الاستخدام ومفيدة للجميع!**

╭─────────────────────╮  
> **🌍〡General Cmd :**  
╰─────────────────────╯  

> 🧭 **${prefix}helped**  
> ╰ ⤷ يعرض جميع أوامر البوت المتاحة.

> 💰 **${prefix}tax <number>**  
> ╰ ⤷ لحساب الضريبة بسهولة وسرعة.

> 🧾 **${prefix}profile [user]**  
> ╰ ⤷ لعرض ملفك الشخصي أو ملف أي عضو آخر.

> 👤 **${prefix}user [user]**  
> ╰ ⤷ لعرض معلومات العضو بالتفصيل.

> 🖼 **${prefix}avatar [user]**  
> ╰ ⤷ يعرض صورة البروفايل الخاصة بك أو بعضو آخر.

> 🏰 **${prefix}server**  
> ╰ ⤷ للحصول على معلومات السيرفر العامة.

> 🎨 **${prefix}roles**  
> ╰ ⤷ لعرض جميع الرتب المتوفرة في السيرفر.

> 🔬 **${prefix}rank**  
> ╰ ⤷ لمعرفة المستوى الكتابي الخاص بك.

━━━━━━━━━━━━━━━━━━━  
💡 **نصيحة:**  
🪄 **استخدم هذه الأوامر لتتعرف أكثر على سيرفرك وأعضاءه!**
`),


            admin: new MessageEmbed()
                .setColor("#FF4500")
                .setTitle("⚙️〡**Admin Commands | أوامر الإدارة**")
                .setDescription(`
> 🧠 **قسم الأوامر الإدارية الخاصة بالمشرفين والإدارة العليا.**

╭─────────────────────╮  
> **⚙️〡Admin Cmd :**  
╰─────────────────────╯  

> 📢 **${prefix}ads <time>**  
> ╰ ⤷ لعمل إعلان مؤقت داخل الروم المحدد.

> 📩 **${prefix}come @user**  
> ╰ ⤷ دعوة عضو معين للدخول إلى الروم الحالي.

> 📝 **${prefix}say <text>**  
> ╰ ⤷ يجعل البوت يكرر ما تكتبه بشكل أنيق.

> 📤 **${prefix}sendall <text>**  
> ╰ ⤷ إرسال رسالة لجميع الأعضاء في السيرفر.

> ✉️ **${prefix}mprv <text>**  
> ╰ ⤷ إرسال رسالة خاصة (DM) لعضو محدد.

> ⛔ **${prefix}ban @user**  
> ╰ ⤷ حظر عضو من السيرفر.

> ✅ **${prefix}unban <userID>**  
> ╰ ⤷ فك الحظر عن عضو باستخدام الـ ID.

> 💰 **${prefix}addc @user <amount>**  
> ╰ ⤷ إضافة رصيد CS2 لعضو.

> ⛔ **${prefix}removec @user <amount>**  
> ╰ ⤷ سحب رصيد CS2 من عضو.

> 💦 **${prefix}addrole @user**  
> ╰ ⤷ إعطاء رتبة لعضو.

> 💫 **${prefix}rrole @user**  
> ╰ ⤷ سحب رتبة من عضو.

> 🚷 **${prefix}timeout @user**  
> ╰ ⤷ إعطاء تايم أوت لعضو.

> 🚫 **${prefix}untimeout @user**  
> ╰ ⤷ فك التايم أوت من عضو.

> 💢 **${prefix}changename @user**  
> ╰ ⤷ تغيير اسم عضو داخل السيرفر.

> ♻ **${prefix}clearchat <amount>**  
> ╰ ⤷ مسح عدد معين من الرسائل في الشات.

> 👢 **${prefix}kick @user**  
> ╰ ⤷ طرد عضو من السيرفر.

━━━━━━━━━━━━━━━━━━━  
📊 **إدارة الفعاليات (CS2 Games Management):**  
> 🗺️ **${prefix}addmap**: إضافة ماب للفعاليات.  
> 🔫 **${prefix}addweapon**: إضافة سلاح للفعاليات.  
> ❓ **${prefix}addtrivia**: إضافة سؤال للفعاليات.  
> 🧩 **${prefix}addscramble**: إضافة كلمة مبعثرة.
> 📝 **${prefix}openin**: فتح باب التقديم للإدارة.  
> 🚫 **${prefix}closein**: إغلاق باب التقديم للإدارة.  

━━━━━━━━━━━━━━━━━━━  
💡 **نصيحة:**  
🪄 **استخدم هذه الأدوات بحذر فهي تمنحك السيطرة الكاملة على السيرفر!**
`),


            giveaway: new MessageEmbed()
                .setColor("#FFD700")
                .setTitle("🎉〡**Giveaway Commands | أوامر الجيف أواي**")
                .setDescription(`
> 🎁 **قسم خاص لتنظيم فعاليات وجوائز السيرفر بطريقة احترافية وجذابة!**

╭─────────────────────╮  
> **🎉〡GiveAway Cmd :**  
╰─────────────────────╯  

> 🪄 **${prefix}gstart**  
> ╰ ⤷ بدء جيف أواي جديد داخل الروم الحالي مع تحديد الوقت وعدد الفائزين والجائزة.

> 🔄 **${prefix}greroll**  
> ╰ ⤷ اختيار فائز جديد في الجيف أواي في حال رفض أو غياب الفائز السابق.

> ⏹ **${prefix}gend**  
> ╰ ⤷ إنهاء الجيف أواي يدويًا قبل وقته المحدد.

━━━━━━━━━━━━━━━━━━━  
🎯 **نصيحة:**  
> اجعل فعالياتك ممتعة ومنظمة — الجوائز تزيد التفاعل داخل السيرفر! ✨
`),

            coins: new MessageEmbed()
                .setColor("#00FF7F")
                .setTitle("💰〡**Coins Commands | أوامر الكوينات**")
                .setDescription(`
> 💸 **قسم مخصص لنظام الكوينات داخل السيرفر — اكسب، حوّل، وتاجر بحرية!**

╭─────────────────────╮  
> **💰〡Coins Cmd :**  
╰─────────────────────╯  

> 🔰 **${prefix}daily**  
> ╰ ⤷ استلم مكافأتك اليومية من الكوينات كل 24 ساعة.

> 🌐 **${prefix}coins**  
> ╰ ⤷ اعرف رصيدك الحالي من الكوينات بكل سهولة.

> 🔁 **${prefix}transfer @user <amount>**  
> ╰ ⤷ حوّل كويناتك إلى عضو آخر داخل السيرفر.

━━━━━━━━━━━━━━━━━━━  
💡 **نصيحة:**  
> استخدم نظام الكوينات لخلق تفاعل أكبر داخل السيرفر من خلال الجوائز والتحديات! ⚡
`),

            tickets: new MessageEmbed()
                .setColor("#9370DB")
                .setTitle("🎟️〡**Rate & Ticket Commands | أوامر التذاكر والتقييم**")
                .setDescription(`
> 💬 **قسم مخصص لدعم الأعضاء وتقييم السيرفر بكل سهولة!**

╭─────────────────────╮  
> **🎟️〡Rate & Ticket Cmd :**  
╰─────────────────────╯  

> 🎫 **${prefix}ticket**  
> ╰ ⤷ لإرسال بانل فتح التذاكر.

> 💡 **${prefix}feedback**  
> ╰ ⤷ لإرسال بانل التقييم وكتابة رأيك في السيرفر.

> ⭐ **${prefix}rate**  
> ╰ ⤷ قيّم السيرفر وأرسل رأيك بكل شفافية! 🌟  

━━━━━━━━━━━━━━━━━━━  
💡 **نصيحة:**  
🪄 **الدعم الفني متاح دائماً لمساعدتك في أي وقت!**
`),

            cs2games: new MessageEmbed()
                .setColor("#FF8C00")
                .setTitle("🎮〡**CS2 Games & Store | فعاليات ومتجر CS2**")
                .setDescription(`
> 🎯 **استمتع بالفعاليات الحماسية واجمع العملات لتشتري من المتجر!**

╭─────────────────────╮  
> **🎮〡Events Cmd :**  
╰─────────────────────╯  

> 🗺️ **${prefix}csmap**  
> ╰ ⤷ فعالية خمن الماب (صور عشوائية).

> 🔫 **${prefix}csweapon**  
> ╰ ⤷ فعالية خمن السلاح (جميع أسلحة CS2).

> ❓ **${prefix}cstrivia**  
> ╰ ⤷ أسئلة ثقافية عن لعبة CS2.

> 🧩 **${prefix}csscramble**  
> ╰ ⤷ فعالية الكلمة المبعثرة وترتيب الحروف.

> 🎯 **${prefix}aim**  
> ╰ ⤷ تحدي سرعة الرد (Aim Training).

> ⚖️ **${prefix}teams <players>**  
> ╰ ⤷ تقسيم اللاعبين لفرق (T & CT) عشوائياً.

╭─────────────────────╮  
> **💰〡Economy & Store :**  
╰─────────────────────╯  

> 🪙 **${prefix}credit / !c**  
> ╰ ⤷ لمعرفة رصيدك من عملات CS2.

> 🏆 **${prefix}topc**  
> ╰ ⤷ قائمة أغنى 10 لاعبين في السيرفر.

> 🛒 **${prefix}store**  
> ╰ ⤷ عرض متجر الرتب والألوان لشرائها بالعملات.

━━━━━━━━━━━━━━━━━━━  
💡 **نصيحة:**  
🪄 **شارك في الفعاليات يومياً لتجمع أكبر عدد من العملات!**
`)
        };

        const filter = (i) => i.user.id === message.author.id;
        const collector = sent.createMessageComponentCollector({
            filter,
            time: 60000, //  60 ثانية
        });

        collector.on("collect", async (interaction) => {
            const value = interaction.values[0];
            if (!embeds[value]) return;
            await interaction.update({ embeds: [embeds[value]], components: [menu] });
        });

        collector.on("end", async () => {
            const disabledMenu = new MessageActionRow().addComponents(
                menu.components[0].setDisabled(true)
            );

            const endedMsg = await sent.edit({
                content: "> ⏰〡Your Time End In Panel Help",
                components: [disabledMenu],
            });
            setTimeout(() => {
                endedMsg.delete().catch(() => { });
            }, 10000); // 10 ثوان
        });
    }
});

// 10 - mprv 
client.on("messageCreate", async (message) => {
    if (!message.content.startsWith(prefix) || message.author.bot) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === "mprv") {
        const ALLOWED_ROLE_ID = "1393984340509200404"; // [Acces Role]

        if (!message.member.roles.cache.has(ALLOWED_ROLE_ID)) {
            return message.reply("> **ليس لديك الصلاحية لاستخدام هذا الأمر.**");
        }

        const user = message.mentions.members.first();
        if (!user) return message.reply("> **لازم تمنشن عضو بعد الأمر**");

        const msgContent = args.slice(1).join(" ");
        if (!msgContent) return message.reply("> **لازم تكتب الرسالة بعد المنشن**");

        if (user.id === message.author.id) {
            return message.reply("> **ما ينفعش تبعت رسالة لنفسك**");
        }

        if (user.user.bot) {
            return message.reply("> **ما ينفعش تبعت رسالة لبوت**");
        }

        try {
            const embed = new MessageEmbed()
                .setColor("#00ff99")
                .setTitle("📩〡Private Message")
                .setDescription(msgContent)
                .addFields({ name: "👤〡Message Send Name", value: `<@${message.author.id}>`, inline: true })
                .setTimestamp()
                .setFooter({ text: "VEXON CS2 BOT Private Message", iconURL: message.client.user.displayAvatarURL() });

            await user.send({ embeds: [embed] });

            message.reply(`> **تم إرسال الرسالة في الخاص إلى ${user.user.tag}**`);
        } catch (err) {
            message.reply("> **فشل إرسال الرسالة، يمكن العضو قافل الخاص.**");
        }
    }
});

// 11 - come
client.on("messageCreate", async (message) => {
    if (!message.content.startsWith(prefix) || message.author.bot) return;

    const allowedRoleId = "1393984340509200404"; // [Acces Role]

    if (!message.member.roles.cache.has(allowedRoleId)) {
        return;
    }

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === "come") {
        const user = message.mentions.members.first();
        if (!user) return message.reply(`> **I Can't Find This User!**`);
        if (user.id === message.author.id)
            return message.reply(`> **You Can't Send To Yourself!**`);
        if (user.user.bot)
            return message.reply(`> **You Can't Send To Bot!**`);

        let inv;
        try {
            inv = await message.channel.createInvite({ maxAge: 300, maxUses: 1 });
        } catch (error) {
            return message.reply(`> **Failed to create invite link!**`);
        }

        const waitMsg = await message.reply({
            embeds: [
                new MessageEmbed()
                    .setDescription(`**⚙️ | Please Wait ....**`)
                    .setImage(line)
                    .setAuthor({
                        name: message.author.username,
                        iconURL: message.author.avatarURL(),
                    })
                    .setColor(color),
            ],
        });

        user
            .send(
                `> **🎫〡Plese Come To Room To Speak With You

CHANNEL : ${message.channel} ⚙️

You Request By : ${message.guild.members.cache.get(message.author.id).displayName ||
                message.author.tag
                } :👋

link Server Link : ${inv.url} 🛡
**`
            )
            .then(() => {
                waitMsg.edit({
                    embeds: [
                        new MessageEmbed()
                            .setDescription(
                                `**تم إرسال الدعوة بنجاح إلى ${user.user.tag}**`
                            )
                            .setImage(line)
                            .setAuthor({
                                name: message.author.username,
                                iconURL: message.author.avatarURL(),
                            })
                            .setColor("GREEN"),
                    ],
                });
            })
            .catch((y) => {
                waitMsg.edit({
                    embeds: [
                        new MessageEmbed()
                            .setDescription(`**Error: ${y.message}**`)
                            .setImage(line)
                            .setAuthor({
                                name: message.author.username,
                                iconURL: message.author.avatarURL(),
                            })
                            .setColor("RED"),
                    ],
                });
            });
    }
});

// 12 - say
client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (!message.guild) return;

    if (message.content.startsWith(prefix + "say")) {
        const allowedRoleId = "1393984340509200404"; // [Acces Role]

        if (!message.member.roles.cache.has(allowedRoleId)) {
            return message.reply("> **ليس لديك الصلاحية لاستخدام هذا الأمر.**");
        }

        let args = message.content.split(" ").slice(1).join(" ");
        if (!args) return message.reply("> **من فضلك اكتب رسالة**");

        try {
            await message.delete();
        } catch { }

        message.channel.send(args).catch(console.error);
    }
});

// 13 - Ticket System
const TICKET_CATEGORY_OPEN = "1393984388806611117";   // [Id Category Ticket Open]
const TICKET_CATEGORY_CLOSED = "1486713197888143431"; // [Id Category Ticket Close]
const SUPPORT_ROLE_ID = "1393984340509200404";        // [Acces Supprot Role]
const ADMIN_GAMES_ROLE = "1393984334272401408";       // [Admin Role for Games &
const TICKET_CHANNEL_ID = "1393984416178765848";      // [Id Ticket Room]

const AUTO_CLOSE_TIME = 24 * 60 * 60 * 1000;
const ticketTimeouts = new Map();

async function updateTicketPanel() {
    const channel = client.channels.cache.get(TICKET_CHANNEL_ID);
    if (!channel) return;

    const messages = await channel.messages.fetch({ limit: 10 });
    const existing = messages.find(m => m.author.id === client.user.id && m.components.length > 0);

    const isApplyOpen = db.get("apply_status") || false;
    const embed = new MessageEmbed()
        .setAuthor({ name: "🎟️ VEXON CS2 BOT Tickets System", iconURL: "https://cdn-icons-png.flaticon.com/512/5953/5953763.png" })
        .setDescription("📩 **هل تحتاج إلى مساعدة؟**\nاضغط على الزر لفتح تذكرتك الخاصة ✨\n\n> 🛠️ سيتواصل معك فريق الدعم عند فتح تذكره!")
        .setColor("#00B4D8")
        .setThumbnail("https://cdn-icons-png.flaticon.com/512/1048/1048953.png")
        .setImage("https://cdn.discordapp.com/attachments/1486003462641815643/1486455983600566415/Zw.png?ex=69c59183&is=69c44003&hm=e7fb33b8bff190235875c0c461603641667d6175f76efd4013836050aaa34988&")
        .setFooter({ text: "نظام إدارة التذاكر • Server Support", iconURL: "https://cdn-icons-png.flaticon.com/512/1828/1828640.png" })
        .setTimestamp();

    const row = new MessageActionRow().addComponents(
        new MessageButton()
            .setCustomId("open_ticket")
            .setLabel("🎫 فتح تذكرة")
            .setStyle("PRIMARY"),
        new MessageButton()
            .setCustomId("apply_staff")
            .setLabel("📝 تقديم الإدارة")
            .setStyle("SUCCESS")
            .setDisabled(!isApplyOpen)
    );

    if (existing) {
        await existing.edit({ embeds: [embed], components: [row] });
        console.log(" تم تحديث رسالة نظام التذاكر.");
    } else {
        await channel.send({ embeds: [embed], components: [row] });
        console.log(" تم إرسال رسالة نظام التذاكر.");
    }
}

client.once("ready", async () => {
    await updateTicketPanel();
});

function setTicketTimeout(channel, user) {
    if (ticketTimeouts.has(channel.id)) clearTimeout(ticketTimeouts.get(channel.id));

    const timeout = setTimeout(async () => {
        try {
            await channel.setParent(TICKET_CATEGORY_CLOSED);
            await channel.send({
                embeds: [
                    new MessageEmbed()
                        .setTitle("🔒〡Ticket Auto Close After 24h")
                        .setDescription("⏳ تم إغلاق هذه التذكرة بسبب عدم التفاعل لمدة 24 ساعة.")
                        .setColor("ORANGE")
                ]
            });

            await user.send({
                embeds: [
                    new MessageEmbed()
                        .setTitle("**🔒〡Ticket Auto Close After 24h**")
                        .setDescription(`⏳ تم إغلاق التذكرة <#${channel.id}> بسبب عدم النشاط لمدة 24 ساعة.`)
                        .setColor("ORANGE")
                ]
            }).catch(() => console.log("لا يمكن إرسال DM للعضو."));
        } catch (err) {
            console.log("خطأ أثناء الغلق التلقائي:", err);
        }
    }, AUTO_CLOSE_TIME);

    ticketTimeouts.set(channel.id, timeout);
}

client.on("interactionCreate", async (interaction) => {
    if (!interaction.isButton() && !interaction.isModalSubmit()) return;

    // --- التعامل مع أزرار التذاكر ---
    if (interaction.isButton()) {

        //  فتح تذكرة
        if (interaction.customId === "open_ticket") {
            await interaction.deferReply({ ephemeral: true });
            const existing = interaction.guild.channels.cache.find(
                (ch) =>
                    ch.parentId === TICKET_CATEGORY_OPEN &&
                    ch.permissionOverwrites.cache.has(interaction.user.id)
            );

            if (existing) {
                return interaction.editReply({
                    content: `> **لديك تذكرة مفتوحة بالفعل: <#${existing.id}>**`,
                });
            }

            const ticketChannel = await interaction.guild.channels.create(
                `ticket-${interaction.user.username}`,
                {
                    type: "GUILD_TEXT",
                    parent: TICKET_CATEGORY_OPEN,
                    permissionOverwrites: [
                        { id: interaction.guild.id, deny: ["VIEW_CHANNEL"] },
                        { id: interaction.user.id, allow: ["VIEW_CHANNEL", "SEND_MESSAGES", "ATTACH_FILES"] },
                        { id: SUPPORT_ROLE_ID, allow: ["VIEW_CHANNEL", "SEND_MESSAGES"] },
                    ],
                }
            );


            const embed = new MessageEmbed()
                .setTitle("**🎫〡New Ticket Opened**")
                .setDescription(
                    `> **👤〡Owner Ticket : ${interaction.user}**\n> **📅〡Time :<t:${Math.floor(Date.now() / 1000)}:F>**\n\n> **يرجى الانتظار حتى يرد عليك فريق الدعم.**`
                )
                .setColor("GREEN")
                .setImage("https://cdn.discordapp.com/attachments/1486003462641815643/1486455983600566415/Zw.png?ex=69c59183&is=69c44003&hm=e7fb33b8bff190235875c0c461603641667d6175f76efd4013836050aaa34988&");

            // لوج فتح التذكرة
            const LOG_OPEN_CHANNEL = "1445463116241440941"; // [Id Log Room]
            const logOpen = interaction.guild.channels.cache.get(LOG_OPEN_CHANNEL);
            if (logOpen) {
                logOpen.send({
                    embeds: [
                        new MessageEmbed()
                            .setTitle("**🎫〡New Ticket Opened**")
                            .setDescription(
                                `> ** 👤〡Owner Ticket : ${interaction.user}**\n> **📂〡Ticket : <#${ticketChannel.id}>**\n> **📅〡Time : <t:${Math.floor(Date.now() / 1000)}:F>**`
                            )
                            .setColor("GREEN")
                    ]
                });
            }

            const row = new MessageActionRow().addComponents(
                new MessageButton().setCustomId("claim_ticket").setLabel("📌 استلام").setStyle("SUCCESS"),
                new MessageButton().setCustomId("close_ticket").setLabel("🔒 إغلاق").setStyle("DANGER"),
                new MessageButton().setCustomId("rename_ticket").setLabel("✏️ تغيير اسم").setStyle("SECONDARY")
            );

            await ticketChannel.send({
                content: `<@&${SUPPORT_ROLE_ID}> | ${interaction.user}`,
                embeds: [embed],
                components: [row],
            });

            // DM 
            await interaction.user.send({
                embeds: [
                    new MessageEmbed()
                        .setTitle("🎫 تم فتح تذكرتك")
                        .setDescription(
                            `✅ تم إنشاء تذكرتك بنجاح!\n\n📌 رابط التذكرة: <#${ticketChannel.id}>\n📅 <t:${Math.floor(Date.now() / 1000)}:F>\n\n⚠️ **ملحوظة:** في حالة عدم التفاعل داخل التذكرة سيتم إغلاقها تلقائيًا.`
                        )
                        .setColor("BLUE")
                ]
            }).catch(() => console.log("لا يمكن إرسال رسالة خاصة للعضو."));

            setTicketTimeout(ticketChannel, interaction.user);
            return;
        }

        // استلام التذكرة
        if (interaction.customId === "claim_ticket") {
            if (!interaction.member.roles.cache.has(SUPPORT_ROLE_ID)) {
                return interaction.reply({ content: "هذا الزر مخصص لفريق الدعم فقط.", ephemeral: true });
            }
            await interaction.deferUpdate();
            await interaction.channel.setTopic(`تم استلامها بواسطة ${interaction.user.tag}`);

            const msg = await interaction.channel.messages.fetch(interaction.message.id);
            const newRow = new MessageActionRow().addComponents(
                new MessageButton().setCustomId("claim_ticket").setLabel("📌 تم الاستلام").setStyle("SECONDARY").setDisabled(true),
                new MessageButton().setCustomId("close_ticket").setLabel("🔒 إغلاق").setStyle("DANGER"),
                new MessageButton().setCustomId("rename_ticket").setLabel("✏️ تغيير اسم").setStyle("SECONDARY")
            );
            await msg.edit({ components: [newRow] });

            const claimEmbed = new MessageEmbed()
                .setColor("GREEN")
                .setDescription(`📌 **${interaction.user}** قام باستلام هذه التذكرة`);

            //  لوج استلام التذكرة
            const LOG_CLAIM_CHANNEL = "1445463116241440941"; // [Id Log Room]
            const logClaim = interaction.guild.channels.cache.get(LOG_CLAIM_CHANNEL);
            if (logClaim) {
                logClaim.send({
                    embeds: [
                        new MessageEmbed()
                            .setTitle("**📌〡Accept Ticket**")
                            .setDescription(
                                `> **📂〡Ticket : <#${interaction.channel.id}>**\n> **👨‍💼〡Accept Ticket : ${interaction.user}**\n> **📅〡Time : <t:${Math.floor(Date.now() / 1000)}:F>**`
                            )
                            .setColor("BLUE")
                    ]
                });
            }
            const claimsFilePath = path.join(__dirname, "ticketClaims.json");
            let ticketClaims = {};
            if (fs.existsSync(claimsFilePath)) {
                try {
                    ticketClaims = JSON.parse(fs.readFileSync(claimsFilePath, "utf8"));
                } catch (err) {
                    console.error("خطأ أثناء قراءة ملف التذاكر:", err);
                    ticketClaims = {};
                }
            }
            if (!interaction.client.ticketClaims) interaction.client.ticketClaims = ticketClaims;

            const userId = interaction.user.id;
            interaction.client.ticketClaims[userId] = (interaction.client.ticketClaims[userId] || 0) + 1;
            try {
                fs.writeFileSync(claimsFilePath, JSON.stringify(interaction.client.ticketClaims, null, 2));
            } catch (err) {
                console.error("خطأ أثناء حفظ بيانات التذاكر:", err);
            }
            logClaim.send(
                `✅ ${interaction.user} استلم حتى الآن **${interaction.client.ticketClaims[userId]}** تذكرة`
            );

            await interaction.channel.send({ embeds: [claimEmbed] });
        }

        //  تغيير اسم التذكرة
        if (interaction.customId === "rename_ticket") {
            if (!interaction.member.roles.cache.has(SUPPORT_ROLE_ID)) {
                return interaction.reply({ content: "هذا الزر مخصص لفريق الدعم فقط.", ephemeral: true });
            }
            await interaction.reply({ content: "اكتب الاسم الجديد للتذكرة:", ephemeral: true });
            const filter = m => m.author.id === interaction.user.id;
            const collected = await interaction.channel.awaitMessages({ filter, max: 1, time: 30000 });
            if (!collected.size) {
                return interaction.followUp({ content: "انتهى الوقت بدون كتابة اسم جديد.", ephemeral: true });
            }
            const newName = collected.first().content;
            await interaction.channel.setName(newName);
            await interaction.followUp({ content: `تم تغيير اسم التذكرة إلى \`${newName}\``, ephemeral: true });

            //  لوج تغيير الاسم
            const LOG_RENAME_CHANNEL = "1486693132581208112";  // [Id Log Room]
            const logRename = interaction.guild.channels.cache.get(LOG_RENAME_CHANNEL);
            if (logRename) {
                logRename.send({
                    embeds: [
                        new MessageEmbed()
                            .setTitle("**✏️〡Change Ticket Name**")
                            .setDescription(
                                `> **📂〡Ticket : <#${interaction.channel.id}>**\n> **👤〡By : ${interaction.user}**\n> **📝〡New Name : \`${newName}\`**\n> **📅〡Time : <t:${Math.floor(Date.now() / 1000)}:F>**`
                            )
                            .setColor("ORANGE")
                    ]
                });
            }
        }

        //  إغلاق التذكرة
        if (interaction.customId === "close_ticket") {
            if (!interaction.member.roles.cache.has(SUPPORT_ROLE_ID)) {
                return interaction.reply({ content: "هذا الزر مخصص لفريق الدعم فقط.", ephemeral: true });
            }
            await interaction.deferUpdate();
            const channel = interaction.channel;
            if (channel.parentId === TICKET_CATEGORY_CLOSED) return;

            await channel.setParent(TICKET_CATEGORY_CLOSED);

            const embed = new MessageEmbed()
                .setTitle("**🔒〡Ticket Closed**")
                .setDescription(`تم إغلاق التذكرة بواسطة ${interaction.user}`)
                .setColor("RED");
            // لوج إغلاق التذكرة
            const LOG_CLOSE_CHANNEL = "1486693132581208112"; // [Id Log Room]
            const logClose = interaction.guild.channels.cache.get(LOG_CLOSE_CHANNEL);
            if (logClose) {
                logClose.send({
                    embeds: [
                        new MessageEmbed()
                            .setTitle("**🔒〡Ticket Closed**")
                            .setDescription(
                                `> **📂〡Ticket : <#${channel.id}>**\n> **👤〡Close By : ${interaction.user}**\n> **📅〡Time : <t:${Math.floor(Date.now() / 1000)}:F>**`
                            )
                            .setColor("RED")
                    ]
                });
            }

            const row = new MessageActionRow().addComponents(
                new MessageButton().setCustomId("reopen_ticket").setLabel("♻️ إعادة فتح").setStyle("SUCCESS"),
                new MessageButton().setCustomId("delete_ticket").setLabel("🗑️ حذف فوري").setStyle("DANGER")
            );
            await channel.send({ embeds: [embed], components: [row] });

            // تنبيه بالحذف التلقائي
            await channel.send("> ⚠️ **تنبيه:** سيتم حذف هذه الغرفة تلقائياً بعد **10 ثوانٍ** لضمان نظافة السيرفر.");
            setTimeout(() => {
                if (channel && !channel.deleted && channel.parentId === TICKET_CATEGORY_CLOSED) {
                    channel.delete().catch(() => { });
                }
            }, 10000); // 10 ثوانٍ للتأكد من القراءة
            // DM لصاحب التذكرة
            const ownerId = channel.permissionOverwrites.cache.find(
                (p) => p.type === "member" && p.allow.has("VIEW_CHANNEL")
            )?.id;

            if (ownerId) {
                const member = await interaction.guild.members.fetch(ownerId).catch(() => null);
                if (member) {
                    await member.send({
                        embeds: [
                            new MessageEmbed()
                                .setTitle("**🔒 تم إغلاق تذكرتك**")
                                .setDescription(
                                    `> **📂〡Your Ticket Closed By ${interaction.user}**\n> **📅〡Time<t:${Math.floor(Date.now() / 1000)}:F>**\n\n> **شكراً لتواصلك مع فريق الدعم.**`
                                )
                                .setColor("RED")
                        ]
                    }).catch(() => console.log("لا يمكن إرسال DM لصاحب التذكرة."));
                }
            }
        }

        //  إعادة فتح التذكرة
        if (interaction.customId === "reopen_ticket") {
            await interaction.deferUpdate();
            await interaction.channel.setParent(TICKET_CATEGORY_OPEN);
            await interaction.followUp({ content: "تم إعادة فتح التذكرة!", ephemeral: true });
        }

        //  حذف التذكرة
        if (interaction.customId === "delete_ticket") {
            await interaction.reply({ content: "🗑️ جاري حذف التذكرة...", ephemeral: true });
            setTimeout(() => interaction.channel.delete(), 2000);
        }

        // --- التعامل مع أزرار الشراء في السكربتات ---
        if (interaction.customId.startsWith("buy_")) {
            const scriptId = interaction.customId.replace("buy_", "");
            const script = getScriptById(scriptId);
            if (!script) {
                return interaction.reply({ content: "هذا السكربت غير موجود.", ephemeral: true });
            }

            if (script.price <= 0) {
                const freeEmbed = new MessageEmbed()
                    .setTitle(`**📦〡Script Download ${script.name}**`)
                    .setDescription("**🎉〡Thank You To Use My Store Have Fun**")
                    .addFields(
                        { name: "**📂〡Name Script**", value: script.name, inline: true },
                        { name: "**💰〡Price**", value: "**Free**", inline: true },
                        { name: "**🔗〡Link Download**", value: script.link }
                    )
                    .setFooter({ text: `ID: ${script.id} • VEXON CS2 BOT` })
                    .setColor("#00ff99")
                    .setTimestamp();
                if (script.image) freeEmbed.setImage(script.image);

                try {
                    await interaction.user.send({ embeds: [freeEmbed] });
                    await interaction.reply({ content: "> **تم إرسال رابط التحميل في الخاص ✉️**", ephemeral: true });
                } catch {
                    await interaction.reply({ content: "> **لا يمكن إرسال رسالة في الخاص. تأكد من فتح الرسائل الخاصة.**", ephemeral: true });
                }
                return;
            }

            const balance = getBalance(interaction.user.id);
            if (balance < script.price) {
                return interaction.reply({ content: `لا تمتلك كوينات كافية. السعر **${script.price} Coins**، ورصيدك الحالي **${balance} Coins**.`, ephemeral: true });
            }

            subBalance(interaction.user.id, script.price);
            const paidEmbed = new MessageEmbed()
                .setTitle(`**📦〡Script Download ${script.name}**`)
                .setDescription("**🎉〡Thank You To Use My Store Have Fun**")
                .addFields(
                    { name: "**📂〡Name Script**", value: script.name, inline: true },
                    { name: "**💰〡Price**", value: `${script.price} Coins`, inline: true },
                    { name: "**🔗〡Link Download**", value: script.link }
                )
                .setFooter({ text: `ID: ${script.id} • VEXON CS2 BOT` })
                .setColor("#00ff99")
                .setTimestamp();
            if (script.image) paidEmbed.setImage(script.image);

            try {
                await interaction.user.send({ embeds: [paidEmbed] });
                await interaction.reply({ content: "> **تم إرسال رابط التحميل في الخاص ✉️**", ephemeral: true });
            } catch {
                await interaction.reply({ content: "> **لا يمكن إرسال رسالة في الخاص. تأكد من فتح الرسائل الخاصة.**", ephemeral: true });
            }

            const buyLog = client.channels.cache.get("1486694136127029391"); // BUY_LOG_CHANNEL_ID
            if (buyLog) {
                const logEmbed = new MessageEmbed()
                    .setTitle("🛒 عملية شراء سكربت")
                    .setDescription(`**${interaction.user.tag}** اشترى السكربت **${script.name}** بسعر **${script.price} Coins**`)
                    .setColor("#00ff99")
                    .setTimestamp();
                buyLog.send({ embeds: [logEmbed] });
            }
        }
        // --- التعامل مع التقديم للإدارة (Staff Apply Modal) ---
        if (interaction.isButton() && interaction.customId === "apply_staff") {
            const modal = new Modal()
                .setCustomId("staff_apply_modal")
                .setTitle("التقديم لطاقم الإدارة - VEXON CS2");

            const nameAge = new TextInputComponent()
                .setCustomId("name_age")
                .setLabel("1- اسمك الحقيقي وعمرك:")
                .setStyle("SHORT")
                .setRequired(true);

            const voiceHours = new TextInputComponent()
                .setCustomId("voice_hours")
                .setLabel("2- الفويس والساعات اليومية:")
                .setStyle("SHORT")
                .setRequired(true);

            const experience = new TextInputComponent()
                .setCustomId("experience")
                .setLabel("3- خبرة سابقة في إدارة السيرفرات:")
                .setStyle("PARAGRAPH")
                .setRequired(true);

            const expertise = new TextInputComponent()
                .setCustomId("expertise")
                .setLabel("4- مجالات خبرتك (تعامل، نشاط...):")
                .setStyle("PARAGRAPH")
                .setPlaceholder("مثال: تعامل مع الناس، أفكار تطوير...")
                .setRequired(true);

            const suitability = new TextInputComponent()
                .setCustomId("suitability")
                .setLabel("5- ليش تشوف نفسك مناسب للانضمام؟")
                .setStyle("PARAGRAPH")
                .setRequired(true);

            modal.addComponents(
                new MessageActionRow().addComponents(nameAge),
                new MessageActionRow().addComponents(voiceHours),
                new MessageActionRow().addComponents(experience),
                new MessageActionRow().addComponents(expertise),
                new MessageActionRow().addComponents(suitability)
            );

        await interaction.showModal(modal);
        }
    }

    // التعامل مع إرسال الطلب (Modal Submit)
    if (interaction.isModalSubmit() && interaction.customId === "staff_apply_modal") {
            const nameAge = interaction.fields.getTextInputValue("name_age");
            const voiceHours = interaction.fields.getTextInputValue("voice_hours");
            const experience = interaction.fields.getTextInputValue("experience");
            const expertise = interaction.fields.getTextInputValue("expertise");
            const suitability = interaction.fields.getTextInputValue("suitability");

            // [المكان اللي تحط فيه ايدي الروم للتقديم]
            const LOG_APPLY_CHANNEL = "1487023992312299662";
            const logApply = interaction.guild.channels.cache.get(LOG_APPLY_CHANNEL);

            const embed = new MessageEmbed()
                .setAuthor({ name: "📄 طلب انضمام جديد لطاقم الإدارة", iconURL: interaction.user.displayAvatarURL() })
                .setColor("BLUE")
                .setDescription(`**🔹 تفاصيل الطلب من:** ${interaction.user} (\`${interaction.user.id}\`)`)
                .addFields(
                    { name: "📝 الاسم والعمر:", value: nameAge },
                    { name: "🎙️ الفويس والتواجد:", value: voiceHours },
                    { name: "🏢 الخبرة السابقة:", value: experience },
                    { name: "✨ مجالات الخبرة:", value: expertise },
                    { name: "❓ سبب الترشح:", value: suitability }
                )
                .setThumbnail(interaction.user.displayAvatarURL())
                .setTimestamp();

            if (logApply) {
                logApply.send({ embeds: [embed] });
            }

            await interaction.reply({ content: "> ✅ **تم إرسال طلبك للإدارة بنجاح! سيتم مراجعته والرد عليك قريباً.**", ephemeral: true });
        }

    });

// تجديد التايمر عند كتابة صاحب التذكرة
client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    const channel = message.channel;
    if (channel.parentId !== TICKET_CATEGORY_OPEN) return;
    const overwrite = channel.permissionOverwrites.cache.find(
        (p) => p.type === "member" && p.allow.has("VIEW_CHANNEL")
    );
    if (overwrite && overwrite.id === message.author.id) {
        setTicketTimeout(channel, message.author);
    }
});

// 14 -  Giveaway 
let giveaways = new Map();
const START_ROLE_ID = "1393984334272401408"; // [Acces Start Role]
const END_ROLE_ID = "1393984334272401408"; // [Acces End Role]
const REROLL_ROLE_ID = "1393984334272401408"; // [Acces reroll Role]
const GIVEAWAY_CHANNEL_ID = "1393984402941542544"; // [Id GiveAway Room]

client.on("messageCreate", async (message) => {
    if (!message.content.startsWith(prefix) || message.author.bot) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // start
    if (command === "gstart") {
        if (!message.member.roles.cache.has(START_ROLE_ID)) {
            return message.reply("ليس لديك صلاحية بدء الجيف أواي.");
        }
        if (message.channel.id !== GIVEAWAY_CHANNEL_ID) {
            return message.reply(`استخدم الأمر في الروم <#${GIVEAWAY_CHANNEL_ID}> فقط.`);
        }

        let duration = args[0];
        let winnersCount = parseInt(args[1]);
        let prize = args[2];
        let reason = args.slice(3).join(" ") || "بدون سبب";

        if (!duration || !winnersCount || !prize) {
            return message.reply(
                `Use : \`${prefix}gstart <Duration> <Number Of Winner> <Prize> [Description]\`\nمثال: \`${prefix}gstart 1m 1 Nitro مسابقة نشاط\``
            );
        }

        let time = ms(duration);
        if (!time) return message.reply("صيغة المدة غير صحيحة.");

        const endDate = new Date(Date.now() + time).toLocaleString("ar-EG", {
            dateStyle: "full",
            timeStyle: "short"
        });

        const embed = new MessageEmbed()
            .setColor("#2f3136")
            .setTitle(`# **${prize}**`)
            .setDescription(`**${reason}**`)
            .addFields(
                { name: "> **⏳〡End In**", value: `**${endDate}**`, inline: false },
                { name: "> **👤〡GiveAway Owner**", value: `<@${message.author.id}>`, inline: false },
                { name: "> **👥〡Joined Number**", value: "`0`", inline: true },
                { name: "> **🏆〡Winner Number**", value: `\`${winnersCount}\``, inline: true }
            )
            .setThumbnail("https://cdn-icons-png.flaticon.com/512/616/616489.png")
            .setImage("https://cdn.discordapp.com/attachments/1486003462641815643/1486472348071628820/ZS5qcGc.png?ex=69c5a0c1&is=69c44f41&hm=3b7fe7930d7f0a6ed420986096ef0d9a9ad8c8e597bdd752d96a44223691fda5&")
            .setFooter({ text: "🎉 تفاعل بـ 🎉 للمشاركة", iconURL: message.author.displayAvatarURL() })
            .setTimestamp(Date.now() + time);


        const msg = await message.channel.send({ embeds: [embed] });
        await msg.react("🎉");

        giveaways.set(msg.id, {
            prize,
            reason,
            winnersCount,
            endAt: Date.now() + time,
            channel: message.channel.id,
            host: message.author.id,
        });

        setTimeout(async () => {
            if (!giveaways.has(msg.id)) return;

            const giveaway = giveaways.get(msg.id);
            const channel = client.channels.cache.get(giveaway.channel);
            if (!channel) return;

            const fetchedMsg = await channel.messages.fetch(msg.id);
            const users = (await fetchedMsg.reactions.cache.get("🎉").users.fetch())
                .filter((u) => !u.bot)
                .map((u) => u);

            let participants = users.length;

            const finishedEmbed = new MessageEmbed(embed)
                .setFields(
                    { name: "> **⏳〡End In**", value: `**${endDate}**`, inline: false },
                    { name: "> **👤〡GiveAway Owner**", value: `<@${message.author.id}>`, inline: false },
                    { name: "> **👥〡Joined Number**", value: `${participants}`, inline: true },
                    { name: "> **🏆〡Winner Number**", value: `\`${winnersCount}\``, inline: true }
                );


            await fetchedMsg.edit({ embeds: [finishedEmbed] });

            if (participants === 0) {
                return channel.send("ما فيش حد شارك في الجيف أواي.");
            }

            const winners = [];
            for (let i = 0; i < giveaway.winnersCount; i++) {
                const winner = users[Math.floor(Math.random() * users.length)];
                if (winner && !winners.includes(winner)) winners.push(winner);
            }

            channel.send(
                `🎉 مبروك ${winners.map((w) => `<@${w.id}>`).join(", ")}!\nفزتم بـ **${giveaway.prize}** 🎁`
            );

            giveaways.delete(msg.id);
        }, time);
    }

    // end
    if (command === "gend") {
        if (!message.member.roles.cache.has(END_ROLE_ID)) {
            return message.reply("ليس لديك صلاحية إنهاء الجيف أواي.");
        }
        if (message.channel.id !== GIVEAWAY_CHANNEL_ID) {
            return message.reply(`استخدم الأمر في الروم <#${GIVEAWAY_CHANNEL_ID}> فقط.`);
        }

        let msgId = args[0];
        if (!msgId) return message.reply("لازم تكتب ID رسالة الجيف أواي.");

        const giveaway = giveaways.get(msgId);
        if (!giveaway) return message.reply("مش لاقي أي جيف أواي بالـ ID ده.");

        const channel = client.channels.cache.get(giveaway.channel);
        if (!channel) return;

        const fetchedMsg = await channel.messages.fetch(msgId);
        const users = (await fetchedMsg.reactions.cache.get("🎉").users.fetch())
            .filter((u) => !u.bot)
            .map((u) => u);

        if (users.length === 0) {
            return channel.send("ما فيش حد شارك في الجيف أواي.");
        }

        const winners = [];
        for (let i = 0; i < giveaway.winnersCount; i++) {
            const winner = users[Math.floor(Math.random() * users.length)];
            if (winner && !winners.includes(winner)) winners.push(winner);
        }

        channel.send(
            `🎉 مبروك ${winners.map((w) => `<@${w.id}>`).join(", ")}!\nفزتم بـ **${giveaway.prize}** 🎁`
        );

        giveaways.delete(msgId);
    }

    // reroll
    if (command === "greroll") {
        if (!message.member.roles.cache.has(REROLL_ROLE_ID)) {
            return message.reply("ليس لديك صلاحية عمل reroll للجيف أواي.");
        }
        if (message.channel.id !== GIVEAWAY_CHANNEL_ID) {
            return message.reply(`استخدم الأمر في الروم <#${GIVEAWAY_CHANNEL_ID}> فقط.`);
        }

        let msgId = args[0];
        if (!msgId) return message.reply("لازم تكتب ID رسالة الجيف أواي.");

        const giveaway = giveaways.get(msgId);
        if (!giveaway) return message.reply("مش لاقي أي جيف أواي بالـ ID ده.");

        const channel = client.channels.cache.get(giveaway.channel);
        if (!channel) return;

        const fetchedMsg = await channel.messages.fetch(msgId);
        const users = (await fetchedMsg.reactions.cache.get("🎉").users.fetch())
            .filter((u) => !u.bot)
            .map((u) => u);

        if (users.length === 0) {
            return channel.send(" ما فيش حد شارك في الجيف أواي.");
        }

        const winner = users[Math.floor(Math.random() * users.length)];
        channel.send(`🔄 فائز جديد هو: <@${winner.id}> 🎉`);
    }
});

// 15 - Feedback
const FEEDBACK_CHANNEL_ID = "1486693574677364837"; // [Id Feedback Room]
const PREFIX = "!";
const FEEDBACK_ROLE_ID = "1393984340509200404"; // [Acces Role]

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith(PREFIX)) return;

    const args = message.content.slice(PREFIX.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === "rate") {
        if (!message.member.roles.cache.has(FEEDBACK_ROLE_ID)) {
            return message.reply("ليس لديك صلاحية استخدام هذا الأمر.");
        }

        const target = message.mentions.users.first();
        if (!target) return message.reply("لازم تعمل mention للشخص.");

        const row = new MessageActionRow().addComponents(
            new MessageButton().setCustomId("star_1").setLabel("⭐").setStyle("SECONDARY"),
            new MessageButton().setCustomId("star_2").setLabel("⭐⭐").setStyle("SECONDARY"),
            new MessageButton().setCustomId("star_3").setLabel("⭐⭐⭐").setStyle("SECONDARY"),
            new MessageButton().setCustomId("star_4").setLabel("⭐⭐⭐⭐").setStyle("SECONDARY"),
            new MessageButton().setCustomId("star_5").setLabel("⭐⭐⭐⭐⭐").setStyle("SECONDARY")
        );

        const embed = new MessageEmbed()
            .setColor("#5865F2")
            .setTitle("**⭐〡Please Choose Your Feedbacks**")
            .setDescription(`**من فضلك ${target}, اختر عدد النجوم لتقييم السرفر:**`)
            .setFooter({ text: "Feedback System VEXON CS2 BOT" });

        try {
            const dmMessage = await target.send({ embeds: [embed], components: [row] });

            const filter = (i) => i.user.id === target.id;
            const collector = dmMessage.createMessageComponentCollector({ filter, time: 60000, max: 1 });

            collector.on("collect", async (interaction) => {
                const stars = "⭐".repeat(parseInt(interaction.customId.split("_")[1]));

                const finalEmbed = new MessageEmbed()
                    .setColor("#00ff99")
                    .setTitle("**📩〡Feedback CS2 ARAB **")
                    .setThumbnail(target.displayAvatarURL({ dynamic: true }))
                    .addFields(
                        { name: "👤〡Name", value: `${target}`, inline: true },
                        { name: "🆔〡Id", value: `\`${target.id}\``, inline: true },
                        { name: "⭐〡Feedback", value: stars, inline: true },
                    )
                    .setFooter({ text: `تم الإرسال بواسطة ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
                    .setTimestamp();

                const channel = message.guild.channels.cache.get(FEEDBACK_CHANNEL_ID);
                if (channel) channel.send({ embeds: [finalEmbed] });

                await interaction.update({ content: "> **تم إرسال الفيدباك بنجاح!**", embeds: [], components: [] });
            });
        } catch (err) {
            message.reply(` ماقدرش أبعت في الخاص لـ ${target}.`);
        }
    }
});

// 16 - Coins & AddScript
const { GatewayIntentBits } = require('discord.js');
const SCRIPTS_FILE = path.join(__dirname, "scripts.json");
const COINS_FILE = path.join(__dirname, "coins.json");
const allowedRoleId = "1393984334272401408"; // رتبة الأدمن لإضافة سكربت
const allowedcoins = "1393984334272401408"; // رتبة الأدمن للتحكم بالكوين
const DAILY_AMOUNT = 5;
const DAILY_COOLDOWN = 24 * 60 * 60 * 1000;
const ALLOWED_CHANNEL_ID = "1487175326332227614"; // روم الأوامر الأساسي الجديد
const DAILY_LOG_CHANNEL_ID = "1486694136127029391"; // لوج اخذ الكوينات اليوميه
const TRANSFER_LOG_CHANNEL_ID = "1486694136127029391"; // لوج تحويل الكوينات
const addcoin_CHANNEL_ID = "1486694136127029391"; // لوج اعطاء الكوينات
const takecoin_CHANNEL_ID = "1486694136127029391"; // لوج اخذ الكوينات
const ADDSCRIPT_LOG_CHANNEL_ID = "1486694136127029391"; // روم لوج إضافة السكربتات
const BUY_LOG_CHANNEL_ID = "1486694136127029391"; // روم لوج شراء السكربتات

// تحميل وحفظ JSON 
function loadJson(filePath) {
    try {
        if (!fs.existsSync(filePath)) return {};
        const raw = fs.readFileSync(filePath, "utf8");
        return raw ? JSON.parse(raw) : {};
    } catch (e) {
        console.error("Error loading json", filePath, e);
        return {};
    }
}
function saveJson(filePath, data) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
    } catch (e) {
        console.error("Error saving json", filePath, e);
    }
}

//  الاقتصاد 
function getBalance(userId) {
    const db = loadJson(COINS_FILE);
    return Number(db[userId]?.balance || 0);
}

function setBalance(userId, amount) {
    const db = loadJson(COINS_FILE);
    db[userId] = db[userId] || {};
    db[userId].balance = Number(amount);
    saveJson(COINS_FILE, db);
}

function addBalance(userId, amount) {
    const cur = getBalance(userId);
    setBalance(userId, cur + Number(amount));
}

function subBalance(userId, amount) {
    const cur = getBalance(userId);
    setBalance(userId, Math.max(0, cur - Number(amount)));
}

function getLastDaily(userId) {
    const db = loadJson(COINS_FILE);
    return db[userId]?.lastDaily || 0;
}

function setLastDaily(userId, ts) {
    const db = loadJson(COINS_FILE);
    db[userId] = db[userId] || {};
    db[userId].lastDaily = ts;
    saveJson(COINS_FILE, db);
}
function saveScript(script) {
    const scripts = loadJson(SCRIPTS_FILE);
    scripts[script.id] = script;
    saveJson(SCRIPTS_FILE, scripts);
}

function getScriptById(id) {
    const scripts = loadJson(SCRIPTS_FILE);
    return scripts[id] || null;
}

function genId() {
    return `${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

function isValidImageUrl(url) {
    if (!url || typeof url !== "string") return false;
    try {
        if (!/^https?:\/\//i.test(url)) return false;
        const lower = url.split("?")[0].split("#")[0].toLowerCase(); // تجاهل query و hash
        return lower.endsWith(".png") || lower.endsWith(".jpg") || lower.endsWith(".jpeg") ||
            lower.endsWith(".gif") || lower.endsWith(".webp") || lower.endsWith(".bmp");
    } catch {
        return false;
    }
}

client.on("messageCreate", async (message) => {
    if (message.author.bot || !message.content.startsWith(PREFIX)) return;

    const args = message.content.slice(PREFIX.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    //  addscript
    if (command === "addscript") {
        if (!message.member.roles.cache.has(allowedRoleId)) {
            return message.reply("ليس لديك صلاحية استخدام هذا الأمر.");
        }

        if (args.length < 3) {
            return message.reply(
                "> ** Use : `!addscript <ScriptName> <ScriptLink> [ImageLink] <Price>`**"
            );
        }

        const priceArg = args[args.length - 1];
        const price = Number(priceArg);
        if (isNaN(price) || price < 0)
            return message.reply("السعر لازم يكون رقم صحيح.");

        const scriptName = args[0];
        const scriptLink = args[1];
        const imageLink =
            args.length >= 4 ? args.slice(2, args.length - 1).join(" ") : null;

        if (imageLink && !isValidImageUrl(imageLink)) {
            return message.reply("رابط الصورة غير صالح.");
        }

        const id = genId();
        const uploader = message.author;
        const uploadDate = new Date().toISOString();

        const scriptObj = {
            id,
            name: scriptName,
            link: scriptLink,
            image: imageLink || null,
            price,
            uploaderId: uploader.id,
            uploaderTag: uploader.tag,
            uploadedAt: uploadDate,
        };

        saveScript(scriptObj);

        const embed = new MessageEmbed()
            .setTitle(`**📦〡Script: ${scriptName}**`)
            .setColor("#00ffff")
            .setThumbnail(
                "https://cdn.discordapp.com/attachments/1372577838405779566/1424166003214123108/without-background-.8080.png"
            )
            .setDescription("🎉 **Script Access Now!**")
            .addFields(
                { name: "📁〡Name Script", value: `\`${scriptName}\``, inline: true },
                { name: "💸〡Prrice", value: `\`${price} Coins\``, inline: true },
                { name: "👤〡Upload Person", value: `<@${uploader.id}>`, inline: true },
                {
                    name: "📅 Upload Date",
                    value: `<t:${Math.floor(new Date(uploadDate).getTime() / 1000)}:F>`,
                    inline: true,
                }
            )
            .setFooter({
                text: `ID: ${id} | تم النشر بواسطة ${uploader.tag}`,
                iconURL: uploader.displayAvatarURL(),
            })
            .setTimestamp();

        if (scriptObj.image) embed.setImage(scriptObj.image);

        const row = new MessageActionRow().addComponents(
            new MessageButton()
                .setCustomId(`buy_${id}`)
                .setLabel(price > 0 ? `🛒 شراء (${price} Coins)` : "📥 Free Download")
                .setStyle(price > 0 ? "PRIMARY" : "SUCCESS")
        );

        await message.delete().catch(() => { });
        await message.channel.send({ embeds: [embed], components: [row] });

        const addScriptLog = client.channels.cache.get(ADDSCRIPT_LOG_CHANNEL_ID);
        if (addScriptLog) {
            const logEmbed = new MessageEmbed()
                .setTitle("📦 لوج إضافة سكربت")
                .setDescription(
                    `**${uploader.tag}** أضاف سكربت جديد: **${scriptName}** بسعر **${price} Coins**`
                )
                .setColor("#00BFFF")
                .setTimestamp();

            addScriptLog.send({ embeds: [logEmbed] });
        }
    }

});


// 18 - Auto Text & Replies
client.on("messageCreate", async (message) => {
    if (message.author.bot) return;

    const content = message.content.toLowerCase().trim();

    // رد "مؤمن"
    if (content === "مؤمن") {
        try { await message.delete(); } catch { }
        return message.channel.send(`> **لا تبعت اسم الاونر او تمنشنه**`).catch(console.error);
    }

    // رد "السلام عليكم"
    if (content === "السلام عليكم" || content === "سلام عليكم" || content === "السلآم عليكم") {
        return message.channel.send(`> **وعليكم السلام يابعد قلبي**`).catch(console.error);
    }

    // رد "بوت"
    if (content.includes("بوت") || content.includes("bot")) {
        return message.channel.send(`> **هاه وش فيه البوت**`).catch(console.error);
    }

    // رد النقاط (من نقطة إلى 10 نقاط)
    if (/^\.{1,10}$/.test(content)) {
        return message.channel.send(`> **ليه تنقط ان شاء الله مايكون السبب الي فبالي اذا اللي فبالي فجهز نفس للعقاب**`).catch(console.error);
    }
});


// --- نظام منع تكرار الرسائل (Anti-Repeat System) ---
const userSpamData = new Map();
client.on("messageCreate", async (message) => {
    if (message.author.bot || !message.guild || !message.member) return;

    const userId = message.author.id;
    const content = message.content.toLowerCase().trim();
    if (!content) return; 
    
    if (content.startsWith(prefix)) return;

    const now = Date.now();
    let data = userSpamData.get(userId) || { lastContent: "", count: 0, lastTime: 0, level: 0, lastViolation: 0 };

    if (now - data.lastViolation > 2 * 60 * 60000) {
        data.level = 0;
    }

    if (content === data.lastContent && (now - data.lastTime) < 60000) {
        data.count++;
        if (data.count === 2) {
            data.level++;
            data.lastViolation = now;
            
            let duration = 60000; 
            let durationText = "دقيقة واحدة";

            if (data.level === 2) {
                duration = 600000; 
                durationText = "10 دقائق";
            } else if (data.level >= 3) {
                duration = 24 * 60 * 60000; 
                durationText = "يوم كامل";
            }

            try {
                await message.member.timeout(duration, "تكرار الرسائل (Spam/Repeat)");
                message.channel.send(`⚠️ **تنبيه:** تم إعطاء <@${userId}> تايم أوت لمدة **${durationText}** بسبب تكرار الرسائل!`);
                data.count = 0;
            } catch (err) {
                console.error("Failed to timeout user:", err);
            }
        }
    } else {
        data.lastContent = content;
        data.count = 1;
    }
    
    data.lastTime = now;
    userSpamData.set(userId, data);
});


// PRO BOT COMMAND >> oussama _ VEXON
client.on("messageCreate", async (message) => {
    if (!message.content.startsWith(prefix) || message.author.bot) return;

    const ALLOWED_CHANNEL_ID = "1487175326332227614"; // [Acces Command Room]

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // 1 — profile 
    if (command === "profile") {
        const member = message.mentions.members.first() || message.member;


        if (message.channel.id !== ALLOWED_CHANNEL_ID) {
            const allowedChannel = `<#${ALLOWED_CHANNEL_ID}>`;
            return message.reply(`يمكنك استخدام هذا الأمر فقط في ${allowedChannel}`);
        }
        const embed = new MessageEmbed()
            .setTitle(`**📋〡Profile Info - ${member.user.tag}**`)
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .setColor("#00ffcc")
            .addFields(
                { name: "> **👤〡Name**", value: `<@${member.id}>`, inline: true },
                { name: "> **🆔〡ID**", value: member.id, inline: true },
                { name: "> **🏷〡Tag**", value: member.user.tag, inline: true },
                { name: "> **💎〡Joined Server**", value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:F>`, inline: true },
                { name: "> **📅〡Account Created**", value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:F>`, inline: true },
            )
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    }

    // 2 — user 
    if (command === "user") {
        const member = message.mentions.members.first() || message.member;

        const embed = new MessageEmbed()
            .setTitle(`**👤〡User Info - ${member.user.tag}**`)
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .setColor("#ff9900")
            .addFields(
                { name: "> **👤〡Name**", value: `<@${member.id}>`, inline: true },
                { name: "> **🆔〡ID**", value: member.id, inline: true },
                { name: "> **🏷〡Tag**", value: member.user.tag, inline: true },
                { name: "> **🤖〡Bot?**", value: member.user.bot ? "Yes" : "No", inline: true },
                { name: "> **📄〡Joined Server**", value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:F>`, inline: true },
                { name: "> **📅〡Created Account**", value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:F>`, inline: true }
            )
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    }

    // 3 — avatar 
    if (command === "avatar") {
        const member = message.mentions.members.first() || message.member;
        const embed = new MessageEmbed()
            .setTitle(`**${member.user.tag}'s Avatar**`)
            .setImage(member.user.displayAvatarURL({ dynamic: true, size: 1024 }))
            .setColor("#0099ff")
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    }

    // 4 — server
    if (command === "server") {
        const guild = message.guild;
        const embed = new MessageEmbed()
            .setTitle(`**🏰〡Server Info - ${guild.name}**`)
            .setThumbnail(guild.iconURL({ dynamic: true }))
            .setColor("#00ccff")
            .addFields(
                { name: "> **🆔〡ID**", value: guild.id, inline: true },
                { name: "> **👤〡Owner**", value: `<@${guild.ownerId}>`, inline: true },
                { name: "> **🎃〡Members**", value: `${guild.memberCount}`, inline: true },
                { name: "> **🎬〡Channels**", value: `${guild.channels.cache.size}`, inline: true },
                { name: "> **🎨〡Roles**", value: `${guild.roles.cache.size}`, inline: true },
                { name: "> **📅〡Created At**", value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:F>`, inline: true }
            )
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    }

    // 5 — roles
    if (command === "roles") {
        const roles = message.guild.roles.cache
            .filter(r => r.name !== "@everyone")
            .map(r => `${r.name} (${r.members.size})`)
            .join("\n") || "No roles";

        const embed = new MessageEmbed()
            .setTitle(`**🎨〡Server Roles**`)
            .setDescription(roles)
            .setColor("#ff66cc")
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    }

    // 6 — ban 
    const BAN_ROLE_ID = "1393984334272401408"; // [Acces Role]

    if (command === "ban") {
        if (!message.member.roles.cache.has(BAN_ROLE_ID))
            return message.reply("ليس لديك الصلاحية لاستخدام هذا الأمر.");

        const member = message.mentions.members.first();
        if (!member) return message.reply("الرجاء تحديد عضو للحظر.");

        const reason = args.slice(1).join(" ") || "لم يتم ذكر سبب";

        try {
            await member.send({
                content: `⚠️ لقد تم طردك من السيرفر **${message.guild.name}**.\n\n` +
                    `**السبب:** ${reason}\n` +
                    `**تم البان بواسطة:** ${message.author.tag}\n` +
                    `**التاريخ:** ${new Date().toLocaleString()}`
            }).catch(() => {
                message.channel.send(`لم أستطع إرسال رسالة خاصة للعضو.`);
            });

            await member.ban({ reason });
            message.channel.send(`تم طرد <@${member.id}> بنجاح.`);
        } catch (err) {
            message.channel.send(`فشل طرد: ${err.message}`);
        }
    }

    // 7 — unban 
    const UNBAN_ROLE_ID = "1393984334272401408"; // [Acces Role]
    if (command === "unban") {
        if (!message.member.roles.cache.has(UNBAN_ROLE_ID))
            return message.reply("ليس لديك الصلاحية لاستخدام هذا الأمر.");

        const userId = args[0];
        if (!userId) return message.reply("الرجاء إدخال ID العضو.");

        try {
            await message.guild.members.unban(userId);
            message.channel.send(`تم فك الحظر عن العضو ${userId}`);
        } catch (err) {
            message.channel.send(`فشل فك الحظر: ${err.message}`);
        }
    }

    // 8 — kick 
    const KICK_ROLE_ID = "1393984334272401408"; // [Acces Role]
    if (command === "kick") {
        if (!message.member.roles.cache.has(KICK_ROLE_ID))
            return message.reply("ليس لديك الصلاحية لاستخدام هذا الأمر.");
        const member = message.mentions.members.first();
        if (!member) return message.reply("الرجاء تحديد عضو للطرد.");

        const reason = args.slice(1).join(" ") || "لم يتم ذكر سبب";

        try {
            await member.send({
                content: `⚠️ لقد تم طردك من السيرفر **${message.guild.name}**.\n\n` +
                    `**السبب:** ${reason}\n` +
                    `**تم الطرد بواسطة:** ${message.author.tag}\n` +
                    `**التاريخ:** ${new Date().toLocaleString()}`
            }).catch(() => {
                message.channel.send(`لم أستطع إرسال رسالة خاصة للعضو.`);
            });

            await member.kick(reason);
            message.channel.send(`تم طرد <@${member.id}> بنجاح.`);
        } catch (err) {
            message.channel.send(`فشل الطرد: ${err.message}`);
        }
    }

    const ROLES = {
        addrole: "1393984340509200404", // [Acces Role]
        removerole: "1393984340509200404", // [Acces Role]
        timeout: "1393984340509200404", // [Acces Role]
        untimeout: "1393984340509200404", // [Acces Role]
        rename: "1393984340509200404", // [Acces Role]
        clear: "1393984340509200404", // [Acces Role]
    };
    const LOGS = {
        addrole: "1486695344237707419", // [Id Log Room]
        removerole: "1486695344237707419", // [Id Log Room]
        timeout: "1486695429813829662", // [Id Log Room]
        untimeout: "1486695429813829662", // [Id Log Room]
        rename: "1486695344237707419", // [Id Log Room]
        clear: "1486695344237707419", // [Id Log Room]
    };

    // 9 — add role
    if (command === "addrole") {
        if (!message.member.roles.cache.has(ROLES.addrole))
            return message.reply(" ليس لديك صلاحية لإعطاء الرتب.");

        const member = message.mentions.members.first();
        const role = message.mentions.roles.first();
        if (!member || !role)
            return message.reply("> ** Use : !addrole < @member > < @role >**");

        await member.roles.add(role);
        message.channel.send(`تم إعطاء الرتبة ${role.name} إلى <@${member.id}>`);

        const log = message.guild.channels.cache.get(LOGS.addrole);
        if (log) {
            const { MessageEmbed } = require("discord.js");

            const embed = new MessageEmbed()
                .setColor("#00cec9")
                .setTitle("**📥〡Add Role**")
                .setDescription(`تم إعطاء الرتبة **${role.name}** إلى العضو **<@${member.id}>**`)
                .addFields(
                    { name: "> **👤〡Name :**", value: `<@${message.author.id}>`, inline: true },
                    { name: "> **🕒〡Time :**", value: `<t:${Math.floor(Date.now() / 1000)}:f>`, inline: true }
                )
                .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
                .setFooter({
                    text: message.guild.name,
                    iconURL: message.guild.iconURL({ dynamic: true })
                })
                .setTimestamp();

            log.send({ embeds: [embed] });
        }
    }

    // 10 — remove role
    if (command === "rrole") {
        if (!message.member.roles.cache.has(ROLES.removerole))
            return message.reply("ليس لديك صلاحية لسحب الرتب.");

        const member = message.mentions.members.first();
        const role = message.mentions.roles.first();
        if (!member || !role)
            return message.reply("> ** Use : !removerole < @member > < @role >**");

        await member.roles.remove(role);
        message.channel.send(`تم سحب الرتبة ${role.name} من <@${member.id}>`);

        const log = message.guild.channels.cache.get(LOGS.removerole);
        if (log) {
            const { MessageEmbed } = require("discord.js");

            const embed = new MessageEmbed()
                .setColor("#d63031")
                .setTitle("**📤〡Remove Role**")
                .setDescription(`تم سحب الرتبة **${role.name}** من العضو **<@${member.id}>**`)
                .addFields(
                    { name: "> **👤〡Name :**", value: `<@${message.author.id}>`, inline: true },
                    { name: "> **🕒〡Time :**", value: `<t:${Math.floor(Date.now() / 1000)}:f>`, inline: true }
                )
                .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
                .setFooter({
                    text: message.guild.name,
                    iconURL: message.guild.iconURL({ dynamic: true })
                })
                .setTimestamp();

            log.send({ embeds: [embed] });
        }
    }

    // 11 — timeout
    if (command === "timeout") {
        if (!message.member.roles.cache.has(ROLES.timeout))
            return message.reply("ليس لديك صلاحية التايم أوت.");

        const member = message.mentions.members.first();
        const duration = parseInt(args[1]);
        if (!member || !duration)
            return message.reply("> ** Use : !timeout < @member > < time >**");

        await member.timeout(duration * 1000, "Timeout command used");
        message.channel.send(`⏰ | تم إعطاء تايم أوت لـ <@${member.id}> لمدة ${duration} ثانية.`);

        const log = message.guild.channels.cache.get(LOGS.timeout);
        if (log) {
            const { MessageEmbed } = require("discord.js");

            const embed = new MessageEmbed()
                .setColor("#e17055")
                .setTitle("**⏰〡Timeout**")
                .setDescription(`تم إعطاء تايم أوت للعضو **<@${member.id}>** لمدة **${duration} ثانية**.`)
                .addFields(
                    { name: "> **👤〡Name :**", value: `<@${message.author.id}>`, inline: true },
                    { name: "> **🕒〡Time :**", value: `<t:${Math.floor(Date.now() / 1000)}:f>`, inline: true }
                )
                .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
                .setFooter({
                    text: message.guild.name,
                    iconURL: message.guild.iconURL({ dynamic: true })
                })
                .setTimestamp();

            log.send({ embeds: [embed] });
        }
    }

    // 12 — untimeout
    if (command === "untimeout") {
        if (!message.member.roles.cache.has(ROLES.untimeout))
            return message.reply("ليس لديك صلاحية فك التايم أوت.");

        const member = message.mentions.members.first();
        if (!member) return message.reply("> ** Use : !untimeout < @member >**");

        await member.timeout(null);
        message.channel.send(`تم إزالة التايم أوت من <@${member.id}>`);

        const log = message.guild.channels.cache.get(LOGS.untimeout);
        if (log) {
            const { MessageEmbed } = require("discord.js");

            const embed = new MessageEmbed()
                .setColor("#0984e3")
                .setTitle("**🔓〡Un Timeout**")
                .setDescription(`تم إزالة التايم أوت عن العضو **<@${member.id}>**`)
                .addFields(
                    { name: "> **👤〡Name :**", value: `<@${message.author.id}>`, inline: true },
                    { name: "> **🕒〡Time :**", value: `<t:${Math.floor(Date.now() / 1000)}:f>`, inline: true }
                )
                .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
                .setFooter({
                    text: message.guild.name,
                    iconURL: message.guild.iconURL({ dynamic: true })
                })
                .setTimestamp();

            log.send({ embeds: [embed] });
        }
    }

    // 13 — changename
    if (command === "changename") {
        if (!message.member.roles.cache.has(ROLES.rename))
            return message.reply("ليس لديك صلاحية لتغيير الأسماء.");

        const member = message.mentions.members.first();
        const newName = args.slice(1).join(" ");
        if (!member || !newName) return message.reply("> ** Use : !rename < @member > < newname >**");

        await member.setNickname(newName);
        message.channel.send(`✏️ | تم تغيير اسم <@${member.id}> إلى **${newName}**`);

        const log = message.guild.channels.cache.get(LOGS.rename);
        if (log) log.send(`✏️ **<@${message.author.id}>** غير اسم **<@${member.id}>** إلى **${newName}**`);
    }
    // 14 — clearchat
    if (command === "clearchat" || command === "clear") {
        if (!message.member.roles.cache.has(ROLES.clear))
            return message.reply("ليس لديك صلاحية لمسح الرسائل.");

        const amount = parseInt(args[0]);
        if (isNaN(amount) || amount <= 0 || amount > 100)
            return message.reply("> ** Use : !clear <عدد من 1 إلى 100>**");

        await message.channel.bulkDelete(amount, true);
        const msg = await message.channel.send(`🧹 | تم حذف ${amount} رسالة.`);
        setTimeout(() => msg.delete(), 3000);

        const log = message.guild.channels.cache.get(LOGS.clear);
        if (log) {
            const { MessageEmbed } = require("discord.js");

            const embed = new MessageEmbed()
                .setColor("#00b894")
                .setTitle("**🧹〡Clear Chat**")
                .setDescription(`تم مسح **${amount}** رسالة في <#${message.channel.id}>`)
                .addFields(
                    { name: "> **👤〡Name :**", value: `<@${message.author.id}>`, inline: true },
                    { name: "> **🕒〡Time :**", value: `<t:${Math.floor(Date.now() / 1000)}:f>`, inline: true }
                )
                .setFooter({ text: message.guild.name, iconURL: message.guild.iconURL({ dynamic: true }) })
                .setThumbnail(message.author.displayAvatarURL({ dynamic: true }))
                .setTimestamp();

            log.send({ embeds: [embed] });
        }
    }
});

// kickvoice
client.on("messageCreate", async (message) => {
    if (message.author.bot || !message.guild) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift()?.toLowerCase();

    if (command === "kickvoice") {
        const kickvoice = "1393984340509200404"; // [Acces Role]
        const logkickvoice = "1486695734052130887"; // [Id Log Room]

        if (!message.member.roles.cache.has(kickvoice))
            return message.reply("ليس لديك الصلاحية لاستخدام هذا الأمر.");

        const member = message.mentions.members.first();
        if (!member)
            return message.reply("> **منشن الشخص الذي تريد طرده من الروم الصوتي.**");

        if (!member.voice.channel)
            return message.reply("> **هذا العضو غير موجود في أي روم صوتي.**");
        await member.voice.disconnect().catch(() => null);
        await message.reply(`> **تم طرد ||<@${member.id}>|| من الروم الصوتي.**`);

        const log = message.guild.channels.cache.get(logkickvoice);
        if (log) {
            const { MessageEmbed } = require("discord.js");
            const embed = new MessageEmbed()
                .setColor("#e74c3c")
                .setTitle("**🔊〡Voice Kick Log**")
                .setDescription(`> **تم طرد عضو من روم صوتي.**`)
                .addFields(
                    { name: "> **👤〡Member Kick :**", value: `<@${member.id}>`, inline: true },
                    { name: "> **👮‍♂️〡Kick By :**", value: `<@${message.author.id}>`, inline: true },
                    { name: "> **🕒〡Time :**", value: `<t:${Math.floor(Date.now() / 1000)}:f>`, inline: true }
                )
                .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
                .setFooter({
                    text: message.guild.name,
                    iconURL: message.guild.iconURL({ dynamic: true })
                })
                .setTimestamp();

            log.send({ embeds: [embed] }).catch(() => null);
        }
    }
});

// PRO BOT LOGS 
// 1 — Join Server  —  log
client.on("guildMemberAdd", async (member) => {
    try {
        const logJoinChannelId = "1486695878734385232"; // [Id Log Room]
        const channel = member.guild.channels.cache.get(logJoinChannelId);
        if (!channel) return;

        const embed = new MessageEmbed()
            .setTitle("**✅〡Member Joined**")
            .setColor("GREEN")
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .addFields(
                { name: "> **👤〡Name :**", value: `<@${member.id}>`, inline: true },
                { name: "> **🆔〡Id :**", value: `${member.user.id}`, inline: true },
                { name: "> **📅〡Joined At**", value: `<t:${Math.floor(Date.now() / 1000)}:F>` }
            )
            .setFooter({
                text: `Member #${member.guild.memberCount}`,
                iconURL: member.guild.iconURL(),
            })
            .setTimestamp();

        channel.send({ embeds: [embed] });
    } catch (err) {
        console.error("خطأ في لوج الدخول:", err);
    }
});

// 2 — Leave Server  —  log
client.on("guildMemberRemove", async (member) => {
    try {
        const logLeaveChannelId = "1486695878734385232"; // [Id Log Room]
        const channel = member.guild.channels.cache.get(logLeaveChannelId);
        if (!channel) return;

        const embed = new MessageEmbed()
            .setTitle("**❌〡Member Left**")
            .setColor("RED")
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .addFields(
                { name: "> **👤〡Name :**", value: `<@${member.id}>`, inline: true },
                { name: "> **🆔〡Id :**", value: `${member.user.id}`, inline: true },
                { name: "> **📅〡Left At**", value: `<t:${Math.floor(Date.now() / 1000)}:F>` }
            )
            .setFooter({
                text: `${member.guild.name}`,
                iconURL: member.guild.iconURL(),
            })
            .setTimestamp();

        channel.send({ embeds: [embed] });
    } catch (err) {
        console.error(" خطأ في لوج الخروج:", err);
    }
});

// 3 — creat channel  —  log
client.on("channelCreate", async (channel) => {
    const logChannel = channel.guild.channels.cache.get("1486695734052130887"); // [Id Log Room]
    if (!logChannel) return;

    const embed = new MessageEmbed()
        .setTitle("**📢〡Creat New Room**")
        .setColor("#00ff88")
        .addFields(
            { name: "> **👤〡Name :**", value: channel.name, inline: true },
            { name: "> **🆔〡Id :**", value: channel.id, inline: true },
            { name: "> **📂〡Type :**", value: channel.type, inline: true }
        )
        .setFooter({ text: `Server: ${channel.guild.name}` })
        .setTimestamp();

    logChannel.send({ embeds: [embed] });
});

// 4 — del channel  — log
client.on("channelDelete", async (channel) => {
    const logChannel = channel.guild.channels.cache.get("1486695734052130887"); // [Id Log Room]
    if (!logChannel) return;

    const embed = new MessageEmbed()
        .setTitle("**🗑️〡Delet Room**")
        .setColor("#ff5555")
        .addFields(
            { name: "> **👤〡Name :**", value: channel.name, inline: true },
            { name: "> **🆔〡Id :**", value: channel.id, inline: true },
            { name: "> **📂〡Type :**", value: channel.type, inline: true }
        )
        .setTimestamp();

    logChannel.send({ embeds: [embed] });
});

// 5 — creat role  — log
client.on("roleCreate", async (role) => {
    const logChannel = role.guild.channels.cache.get("1486695344237707419"); // [Id Log Room]
    if (!logChannel) return;

    const embed = new MessageEmbed()
        .setTitle("**🧱〡Creat Role**")
        .setColor("#00bfff")
        .addFields(
            { name: "> **👤〡Name :**", value: role.name, inline: true },
            { name: "> **🆔〡Id :**", value: role.id, inline: true },
            { name: "> **🎨〡Color:**", value: role.hexColor, inline: true }
        )
        .setTimestamp();

    logChannel.send({ embeds: [embed] });
});

// 6 — del role  — log
client.on("roleDelete", async (role) => {
    const logChannel = role.guild.channels.cache.get("1486695344237707419"); // [Id Log Room]
    if (!logChannel) return;

    const embed = new MessageEmbed()
        .setTitle("**🚫〡Delet Role**")
        .setColor("#ff4444")
        .addFields(
            { name: "> **👤〡Name :**", value: role.name, inline: true },
            { name: "> **🆔〡Id :**", value: role.id, inline: true }
        )
        .setTimestamp();

    logChannel.send({ embeds: [embed] });
});

// 7 — del message  — log
client.on("messageDelete", async (message) => {
    if (message.partial || !message.guild || message.author?.bot) return;

    const logChannel = message.guild.channels.cache.get("1486696088961552424"); // [Id Log Room]
    if (!logChannel) return;

    const embed = new MessageEmbed()
        .setTitle("**🧽〡Delet Message**")
        .setColor("#ff6666")
        .addFields(
            //      { name: "> **✉️〡Sender :**", value: message.author.tag, inline: true },  `<@${member.id}>`
            { name: "> **✉️〡Sender :**", value: message.author.tag, inline: true },
            { name: "> **📍〡Room :**", value: `<#${message.channel.id}>`, inline: true },
            { name: "> **💬〡Message :**", value: message.content || "❌ ( فارغ )" }
        )
        .setTimestamp();
    logChannel.send({ embeds: [embed] });
});

// 8 — edit message  —  log
client.on("messageUpdate", async (oldMessage, newMessage) => {
    if (!oldMessage.guild || oldMessage.author?.bot) return;
    if (oldMessage.content === newMessage.content) return;

    const logChannel = oldMessage.guild.channels.cache.get("1486696088961552424"); // [Id Log Room]
    if (!logChannel) return;

    const embed = new MessageEmbed()
        .setTitle("**✏️〡Edit Message**")
        .setColor("#ffaa00")
        .addFields(
            { name: "> **✉️〡Sender :**", value: oldMessage.author.tag, inline: true },
            { name: "> **📍〡Room :**", value: `<#${oldMessage.channel.id}>`, inline: true },
            { name: "> **💬〡Aft :**", value: oldMessage.content || "❌ (فارغ)" },
            { name: "> **💬〡Tom :**", value: newMessage.content || "❌ (فارغ)" }
        )
        .setTimestamp();

    logChannel.send({ embeds: [embed] });
});

// ==================== [ فعاليات كاونتر سترايك ] ====================
const activeCSGames = new Set();
let csMaps = gameData.csMaps || [];

const activeWeaponGames = new Set();
let weaponList = gameData.weaponList || [];

const activeTriviaGames = new Set();
let csTriviaList = gameData.csTriviaList || [];

const activeScrambleGames = new Set();
let scrambleList = gameData.scrambleList || [];

const activeAimGames = new Set();

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // --- إعدادات الإدارة للفعاليات ---
    const ADMIN_GAMES_ROLE = "1393984334272401408"; // [Id Role Admin Games]
    // ------------------------------

    // 1- خمن الماب
    if (command === "خمن_الماب" || command === "csmap") {
        if (!message.member.permissions.has("ADMINISTRATOR") && !message.member.roles.cache.has(ADMIN_GAMES_ROLE)) return message.reply("> **هذا الأمر مخصص للإدارة فقط.**");
        if (activeCSGames.has(message.channel.id)) return message.reply("> **هناك فعالية شغالة حالياً في هذا الروم!**");
        const randomMap = csMaps[Math.floor(Math.random() * csMaps.length)];
        const embed = new MessageEmbed()
            .setTitle("🎮 فعالية خمن الماب (Counter-Strike)")
            .setDescription("> **أسرع شخص يكتب اسم الماب يفوز بـ 10 عملات CS2!**\n> ⏰ **لديك 30 ثانية للإجابة.**")
            .setImage(randomMap.images ? randomMap.images[Math.floor(Math.random() * randomMap.images.length)] : randomMap.image).setColor("#ffaa00");
        await message.channel.send({ embeds: [embed] });
        activeCSGames.add(message.channel.id);
        const filter = m => !m.author.bot;
        const collector = message.channel.createMessageCollector({ filter, time: 30000 });
        collector.on("collect", m => {
            const isCorrect = randomMap.aliases.some(alias => m.content.toLowerCase() === alias.toLowerCase()) || m.content.toLowerCase() === randomMap.name.toLowerCase();
            if (isCorrect) {
                let current = db.get(`cscoins_${message.guild.id}_${m.author.id}`) || 0;
                db.set(`cscoins_${message.guild.id}_${m.author.id}`, current + 10);
                const winEmbed = new MessageEmbed().setTitle("🎉 إجابة صحيحة!").setDescription(`> **البطل <@${m.author.id}> عرف الماب أول واحد!**\n> 🗺️ **الماب هو: ${randomMap.name}**\n> 💰 **لقد ربحت 10 عملات CS2!**`).setColor("#00ff99");
                m.reply({ embeds: [winEmbed] });
                collector.stop("winner");
            }
        });
        collector.on("end", (collected, reason) => {
            activeCSGames.delete(message.channel.id);
            if (reason !== "winner") message.channel.send({ embeds: [new MessageEmbed().setTitle("⏰ انتهى الوقت!").setDescription(`> **للأسف محدش عرف الماب.**\n> 🗺️ **الماب كان: ${randomMap.name}**`).setColor("#ff4444")] });
        });
    }

    // 2- خمن السلاح
    if (command === "خمن_السلاح" || command === "csweapon") {
        if (!message.member.permissions.has("ADMINISTRATOR") && !message.member.roles.cache.has(ADMIN_GAMES_ROLE)) return message.reply("> **هذا الأمر مخصص للإدارة فقط.**");
        if (activeWeaponGames.has(message.channel.id)) return message.reply("> **هناك فعالية شغالة حالياً في هذا الروم!**");
        const randomWep = weaponList[Math.floor(Math.random() * weaponList.length)];
        const embed = new MessageEmbed()
            .setTitle("🔫 فعالية خمن السلاح (Counter-Strike)")
            .setDescription("> **أسرع شخص يكتب اسم السلاح يفوز بـ 10 عملات CS2!**\n> ⏰ **لديك 30 ثانية للإجابة.**")
            .setImage(randomWep.image).setColor("#ffaa00");
        await message.channel.send({ embeds: [embed] });
        activeWeaponGames.add(message.channel.id);
        const filter = m => !m.author.bot;
        const collector = message.channel.createMessageCollector({ filter, time: 30000 });
        collector.on("collect", m => {
            const isCorrect = randomWep.aliases.some(alias => m.content.toLowerCase() === alias.toLowerCase()) || m.content.toLowerCase() === randomWep.name.toLowerCase();
            if (isCorrect) {
                let current = db.get(`cscoins_${message.guild.id}_${m.author.id}`) || 0;
                db.set(`cscoins_${message.guild.id}_${m.author.id}`, current + 10);
                const winEmbed = new MessageEmbed().setTitle("🎉 إجابة صحيحة!").setDescription(`> **البطل <@${m.author.id}> عرف السلاح أول واحد!**\n> 🔫 **السلاح هو: ${randomWep.name}**\n> 💰 **لقد ربحت 10 عملات CS2!**`).setColor("#00ff99");
                m.reply({ embeds: [winEmbed] });
                collector.stop("winner");
            }
        });
        collector.on("end", (collected, reason) => {
            activeWeaponGames.delete(message.channel.id);
            if (reason !== "winner") message.channel.send({ embeds: [new MessageEmbed().setTitle("⏰ انتهى الوقت!").setDescription(`> **للأسف محدش عرف السلاح.**\n> 🔫 **السلاح كان: ${randomWep.name}**`).setColor("#ff4444")] });
        });
    }

    // 3- أسئلة CS
    if (command === "اسئلة_cs" || command === "cstrivia") {
        if (!message.member.permissions.has("ADMINISTRATOR") && !message.member.roles.cache.has(ADMIN_GAMES_ROLE)) return message.reply("> **هذا الأمر مخصص للإدارة فقط.**");
        if (activeTriviaGames.has(message.channel.id)) return message.reply("> **هناك فعالية شغالة حالياً في هذا الروم!**");
        const randomTrivia = csTriviaList[Math.floor(Math.random() * csTriviaList.length)];
        const embed = new MessageEmbed().setTitle("❓ سؤال كاونتر سترايك").setDescription(`> **${randomTrivia.question}**\n> ⏰ **لديك 30 ثانية للإجابة (الجائزة 10 عملات CS2).**`).setColor("#3498db");
        await message.channel.send({ embeds: [embed] });
        activeTriviaGames.add(message.channel.id);
        const filter = m => !m.author.bot;
        const collector = message.channel.createMessageCollector({ filter, time: 30000 });
        collector.on("collect", m => {
            const isCorrect = randomTrivia.answer.some(ans => m.content.toLowerCase() === ans.toLowerCase());
            if (isCorrect) {
                let current = db.get(`cscoins_${message.guild.id}_${m.author.id}`) || 0;
                db.set(`cscoins_${message.guild.id}_${m.author.id}`, current + 10);
                const winEmbed = new MessageEmbed().setTitle("🎉 إجابة صحيحة!").setDescription(`> **البطل <@${m.author.id}> جاوب بشكل صحيح!**\n> 💰 **لقد ربحت 10 عملات CS2!**`).setColor("#00ff99");
                m.reply({ embeds: [winEmbed] });
                collector.stop("winner");
            }
        });
        collector.on("end", (collected, reason) => {
            activeTriviaGames.delete(message.channel.id);
            if (reason !== "winner") message.channel.send({ embeds: [new MessageEmbed().setTitle("⏰ انتهى الوقت!").setDescription(`> **للأسف محدش عرف الإجابة.**`).setColor("#ff4444")] });
        });
    }

    // 4- الكلمة المبعثرة
    if (command === "كلمة_مبعثرة_cs" || command === "csscramble") {
        if (!message.member.permissions.has("ADMINISTRATOR") && !message.member.roles.cache.has(ADMIN_GAMES_ROLE)) return message.reply("> **هذا الأمر مخصص للإدارة فقط.**");
        if (activeScrambleGames.has(message.channel.id)) return message.reply("> **هناك فعالية شغالة حالياً في هذا الروم!**");
        const randomScramble = scrambleList[Math.floor(Math.random() * scrambleList.length)];
        const embed = new MessageEmbed().setTitle("🧩 كلمة مبعثرة (CS2)").setDescription(`> **رتب الحروف التالية لمعرفة الكلمة (حروف إنجليزية صغيرة):**\n> 🔠 **\` ${randomScramble.scrambled} \`**\n> ⏰ **لديك 30 ثانية للإجابة (الجائزة 10 عملات CS2).**`).setColor("#9b59b6");
        await message.channel.send({ embeds: [embed] });
        activeScrambleGames.add(message.channel.id);
        const filter = m => !m.author.bot;
        const collector = message.channel.createMessageCollector({ filter, time: 30000 });
        collector.on("collect", m => {
            if (m.content.toLowerCase() === randomScramble.word.toLowerCase()) {
                let current = db.get(`cscoins_${message.guild.id}_${m.author.id}`) || 0;
                db.set(`cscoins_${message.guild.id}_${m.author.id}`, current + 10);
                const winEmbed = new MessageEmbed().setTitle("🎉 إجابة صحيحة!").setDescription(`> **البطل <@${m.author.id}> رتب الكلمة بشكل صحيح!**\n> 🧩 **الكلمة هي: ${randomScramble.name}**\n> 💰 **لقد ربحت 10 عملات CS2!**`).setColor("#00ff99");
                m.reply({ embeds: [winEmbed] });
                collector.stop("winner");
            }
        });
        collector.on("end", (collected, reason) => {
            activeScrambleGames.delete(message.channel.id);
            if (reason !== "winner") message.channel.send({ embeds: [new MessageEmbed().setTitle("⏰ انتهى الوقت!").setDescription(`> **للأسف محدش عرف الكلمة.**\n> 🧩 **الكلمة كانت: ${randomScramble.name}**`).setColor("#ff4444")] });
        });
    }

    // 5- الرد الأسرع (Aim Challenge)
    if (command === "سرعة_الرد" || command === "aim") {
        if (!message.member.permissions.has("ADMINISTRATOR") && !message.member.roles.cache.has(ADMIN_GAMES_ROLE)) return message.reply("> **هذا الأمر مخصص للإدارة فقط.**");
        if (activeAimGames.has(message.channel.id)) return message.reply("> **هناك تحدي تصويب شغال حالياً في هذا الروم!**");

        activeAimGames.add(message.channel.id);

        const row = new MessageActionRow().addComponents(
            new MessageButton().setCustomId("aim_wait").setLabel("🔴 استعد...").setStyle("DANGER").setDisabled(true)
        );

        const embed = new MessageEmbed()
            .setTitle("🎯 تحدي سرعة الرد (Aim Training)")
            .setDescription("> **انتظر حتى يتحول الزر للون الأخضر، وأول شخص يضغط عليه يفوز بـ 10 عملات CS2!** ⏰")
            .setColor("#ff0000");

        const sentMessage = await message.channel.send({ embeds: [embed], components: [row] });

        // وقت عشوائي بين 3 إلى 7 ثواني
        const waitTime = Math.floor(Math.random() * 4000) + 3000;

        setTimeout(async () => {
            const activeRow = new MessageActionRow().addComponents(
                new MessageButton().setCustomId("aim_shoot").setLabel("🟢 اضرب الآن! (SHOOT!)").setStyle("SUCCESS")
            );

            const activeEmbed = new MessageEmbed()
                .setTitle("🎯 تحدي سرعة الرد (Aim Training)")
                .setDescription("> **بسسسسرعة! اضغط على الزر الأخضر الآن!** 🔫💨")
                .setColor("#00ff00");

            await sentMessage.edit({ embeds: [activeEmbed], components: [activeRow] }).catch(() => { });
            const appearTime = Date.now();

            const filter = i => i.customId === "aim_shoot" && !i.user.bot;
            const collector = sentMessage.createMessageComponentCollector({ filter, time: 10000, max: 1 });

            collector.on("collect", async i => {
                const reactionTime = Date.now() - appearTime;
                let current = db.get(`cscoins_${message.guild.id}_${i.user.id}`) || 0;
                db.set(`cscoins_${message.guild.id}_${i.user.id}`, current + 10);

                const winEmbed = new MessageEmbed()
                    .setTitle("🏆 أسرع رد فعل!")
                    .setDescription(`> **البطل <@${i.user.id}> ضرب الهدف أول واحد!**\n> ⏱️ **سرعة الرد (Reaction): \`${reactionTime}ms\` جزء من الثانية!**\n> 💰 **تمت إضافة 10 عملات رصيد CS2.**`)
                    .setColor("#00ff99");

                const disabledRow = new MessageActionRow().addComponents(
                    new MessageButton().setCustomId("aim_done").setLabel(`تم القنص بواسطة ${i.user.username}`).setStyle("SECONDARY").setDisabled(true)
                );

                await i.update({ embeds: [winEmbed], components: [disabledRow] }).catch(() => { });
            });

            collector.on("end", (collected) => {
                activeAimGames.delete(message.channel.id);
                if (collected.size === 0) {
                    sentMessage.edit({
                        embeds: [new MessageEmbed().setTitle("⏰ انتهى الوقت!").setDescription("> **محدش ضغط الزر! بطيئين جداً 🐌**").setColor("#ff4444")],
                        components: []
                    }).catch(() => { });
                }
            });

        }, waitTime);
    }

    // ==================== [ متجر وعملات CS2 ] ====================
    const ECONOMY_ROOM_ID = "1487175326332227614"; // [Id Economy Command Room]

    // معرفة الرصيد
    if (command === "credit" || command === "c" || command === "csc") {
        if (message.channel.id !== ECONOMY_ROOM_ID) {
            return message.reply(`> **هذا الأمر مسموح فقط في <#${ECONOMY_ROOM_ID}>**`);
        }
        const user = message.mentions.users.first() || message.author;
        const balance = db.get(`cscoins_${message.guild.id}_${user.id}`) || 0;
        const embed = new MessageEmbed().setTitle("💰 رصيد عملات CS2").setDescription(`> **اللاعب <@${user.id}> يمتلك 🪙 ${balance} عملة CS2.**`).setColor("#ffaa00");
        message.reply({ embeds: [embed] });
    }

    // المتجر
    if (command === "stor" || command === "store") {
        if (message.channel.id !== ECONOMY_ROOM_ID) {
            return message.reply(`> **هذا الأمر مسموح فقط في <#${ECONOMY_ROOM_ID}>**`);
        }
        const balance = db.get(`cscoins_${message.guild.id}_${message.author.id}`) || 0;
        const embed = new MessageEmbed()
            .setTitle("🛒 متجر CS2 الخاص بالعملات")
            .setDescription(`> **رصيدك الحالي: 🪙 ${balance} عملة**\n\n**قائمة المشتريات:**\n1️⃣ **Prime CS2** - السعر: 1500 عملة\n2️⃣ **سكن جميل** - السعر: 1100 عملة\n3️⃣ **سكن عادي** - السعر: 500 عملة\n\n*(لشراء عنصر، يرجى التواصل مع الإدارة للتسليم اليدوي ليخصموا العملات)*`)
            .setColor("#00ff99");
        message.reply({ embeds: [embed] });
    }

    // أوامر الإدارة: الإضافة والسحب
    const ADMIN_COINS_ROLE = "1393984334272401408"; // [Id Admin Coins Role]

    if (command === "addcredit" || command === "addc") {
        if (ADMIN_COINS_ROLE && ADMIN_COINS_ROLE !== "") {
            if (!message.member.roles.cache.has(ADMIN_COINS_ROLE)) return message.reply("> **ليس لديك الرتبة المخصصة لإضافة العملات.**");
        } else {
            if (!message.member.permissions.has("ADMINISTRATOR")) return message.reply("> **ليس لديك الصلاحية لاستخدام هذا الأمر.**");
        }
        const user = message.mentions.users.first();
        const amount = parseInt(args[1]);
        if (!user || !amount || isNaN(amount)) return message.reply("> **استخدام خاطئ! الاستخدام الصحيح: `!addc @user 100`**");
        const key = `cscoins_${message.guild.id}_${user.id}`;
        const current = db.get(key) || 0;
        db.set(key, current + amount);
        message.reply(`> ✅ **تم إضافة 🪙 ${amount} عملة CS2 للاعب <@${user.id}>.**\n> **رصيده الحالي: 🪙 ${current + amount}**`);
    }

    if (command === "removecredit" || command === "removec") {
        if (ADMIN_COINS_ROLE && ADMIN_COINS_ROLE !== "") {
            if (!message.member.roles.cache.has(ADMIN_COINS_ROLE)) return message.reply("> **ليس لديك الرتبة المخصصة لسحب العملات.**");
        } else {
            if (!message.member.permissions.has("ADMINISTRATOR")) return message.reply("> **ليس لديك الصلاحية لاستخدام هذا الأمر.**");
        }
        const user = message.mentions.users.first();
        const amount = parseInt(args[1]);
        if (!user || !amount || isNaN(amount)) return message.reply("> **استخدام خاطئ! الاستخدام الصحيح: `!removec @user 100`**");
        const key = `cscoins_${message.guild.id}_${user.id}`;
        const current = db.get(key) || 0;
        const newBalance = Math.max(0, current - amount);
        db.set(key, newBalance);
        message.reply(`> ⛔ **تم سحب 🪙 ${amount} عملة CS2 من اللاعب <@${user.id}>.**\n> **رصيده الحالي: 🪙 ${newBalance}**`);
    }

    // توب العملات
    if (command === "topcredit" || command === "topc") {
        if (message.channel.id !== ECONOMY_ROOM_ID) {
            return message.reply(`> **هذا الأمر مسموح فقط في <#${ECONOMY_ROOM_ID}>**`);
        }
        let allData = db.all();
        let coins = allData
            .filter(item => Array.isArray(item) && typeof item[0] === 'string' && item[0].startsWith(`DATA = cscoins_${message.guild.id}_`))
            .map(item => {
                return {
                    userId: item[0].replace(`DATA = cscoins_${message.guild.id}_`, ''),
                    data: parseInt(String(item[1]).replace('VALUE = ', '')) || 0
                };
            })
            .sort((a, b) => b.data - a.data)
            .slice(0, 10);

        if (coins.length === 0) return message.reply("> **لا يوجد أحد في القائمة حالياً!**");

        let topMsg = "";
        coins.forEach((c, index) => {
            let medal = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `**#${index + 1}**`;
            topMsg += `${medal} - <@${c.userId}> : 🪙 **${c.data} عملة**\n`;
        });

        const embed = new MessageEmbed()
            .setTitle("🏆 أفضل 10 لاعبين في تجميع عملات CS2")
            .setDescription(topMsg)
            .setColor("#ffaa00");
        message.reply({ embeds: [embed] });
    }

    // شرح نظام الفعاليات والعملات
    if (command === "economy" || command === "eco" || command === "عملات") {
        const embed = new MessageEmbed()
            .setTitle("🏆〡نظام الفعاليات والعملات في CS2 ARAB")
            .setColor("#ffaa00")
            .setDescription(`
> **💰 كوينس CS2 (Coins):**
هي العملة الرسمية في السيرفر، يمكنك تجميعها واستخدامها لشراء سكنات أو رتب من المتجر.

> **🎈 كيف تحصل على الكوينس؟**
1️⃣ **التفاعل الكتابي:** تحصل على 10 كوينس تلقائياً مقابل كل **300 رسالة** ترسلها في أي روم (Chat Reward).
2️⃣ **الفعاليات (Events):** ينظمها فريق الإدارة في أوقات معينة. الفائز يحصل على 10 كوينس عن كل فوز.
3️⃣ **تواجُد الفويس:** تحصل على **5 كوينس** مقابل كل **5 ساعات** تقضيها في الفويس.
4️⃣ **الجائزة اليومية:** استخدم أمر \`!daily\` للحصول على كوينس مجانية يومياً.

> **🛒 المتجر وكيفية الشراء:**
- اكتب \`!store\` لرؤية المشتريات والأسعار.
- عند رغبتك في شراء شيء، تواصل مع **الإدارة** ليقوموا بخصم المبلغ وتسليمك طلبك يدوياً.

> **💡 أوامر مفيدة:**
- \`!csc\` أو \`!credit\`: لرؤية رصيدك الحالي.
- \`!daily\`: للمطالبة بالجائزة اليومية.
- \`!openbox\`: لفتح صندوق سكنات (تكلفة 50 كوينس).
- \`!lobby\`: للبحث عن لاعبين للعب معك.
- \`!rank\`: لرؤية مستواك وعدد رسائلك.
- \`!setsteam\`: لربط حساب ستيم الخاص بك.
- تذكر أن الفعاليات تحت إشراف وتوقيت **الإدارة** فقط.
            `)
            .setThumbnail(client.user.displayAvatarURL())
            .setFooter({ text: "VEXON CS2 BOT | Dev By VEXON" })
            .setTimestamp();
        message.reply({ embeds: [embed] });
    }

    // --- نظام الجوائز اليومية (Daily) ---
    if (command === "daily") {
        if (message.channel.id !== ECONOMY_ROOM_ID) {
            return message.reply(`> **هذا الأمر مسموح فقط في <#${ECONOMY_ROOM_ID}>**`);
        }
        const userId = message.author.id;
        const guildId = message.guild.id;
        let userData;
        try {
            userData = db.get(`user_${guildId}_${userId}`);
        } catch (err) {
            console.error("Database Error (Daily Command):", err);
            return message.reply("> ❌ **حدث خطأ في قاعدة البيانات. يرجى التواصل مع الإدارة لإصلاح الملف.**");
        }
        
        if (!userData) userData = { xp:0, level:0, totalWords:0, totalMessages:0, voiceMinutes:0, lastDaily:0, inventory:[], nextGoal:baseWordGoal };

        const cooldown = 24 * 60 * 60 * 1000;
        const now = Date.now();
        if (userData.lastDaily && now - userData.lastDaily < cooldown) {
            const remaining = cooldown - (now - userData.lastDaily);
            const hours = Math.floor(remaining / (1000 * 60 * 60));
            const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
            return message.reply(`> ⏳ **لقد استلمت جائزتك اليومية بالفعل! انتظر ${hours} ساعة و ${minutes} دقيقة.**`);
        }

        const dailyReward = 5; // Fixed 5 coins
        const coinKey = `cscoins_${guildId}_${userId}`;
        const currentCoins = db.get(coinKey) || 0;
        db.set(coinKey, currentCoins + dailyReward);
        userData.lastDaily = now;
        db.set(`user_${guildId}_${userId}`, userData);

        message.reply(`> 🎁 **مبروك! لقد استلمت جائزتك اليومية وحصلت على 🪙 ${dailyReward} عملة CS2.**`);
    }

    // --- ربط حساب ستيم (Set Steam) ---
    if (command === "setsteam") {
        const userId = message.author.id;
        const guildId = message.guild.id;
        const steamInput = args[0];
        if (!steamInput) return message.reply("> ⚠️ **الرجاء إدخال رابط بروفايل ستيم أو المعرف الرقمي!**\n> **مثال:** `!setsteam https://steamcommunity.com/id/example` أو `!setsteam 7656119842...`" );

        let userData = db.get(`user_${guildId}_${userId}`);
        if (!userData) userData = { xp:0, level:0, totalWords:0, totalMessages:0, voiceMinutes:0, lastDaily:0, inventory:[], steamId:null, nextGoal:baseWordGoal };

        userData.steamId = steamInput;
        db.set(`user_${guildId}_${userId}`, userData);

        message.reply("> ✅ **تم ربط حساب ستيم بحسابك في الديسكورد بنجاح!** سيظهر الآن عند استخدام أمر `!rank`.");
    }

    // --- نظام محاكي الصناديق (Case Simulator) ---
    if (command === "openbox" || command === "box" || command === "صندوق") {
        return message.reply("> 🛠️ **نظام الصناديق تحت الصيانة حالياً، ترقبو عودته قريباً!**");
    }

    if (command === "inv" || command === "inventory" || command === "حقيبتي") {
        const userId = message.author.id;
        const guildId = message.guild.id;
        const userData = db.get(`user_${guildId}_${userId}`);
        if (!userData || !userData.inventory || userData.inventory.length === 0) return message.reply("> 📦 **حقيبتك فارغة حالياً!**");

        let invText = "**قائمة السكنات التي تمتلكها (للمسح والبيع استخدم `!sell الرقم`):**\n\n";
        userData.inventory.forEach((skinName, index) => {
            const currentPrice = currentMarketPrices[skinName] || 0;
            const skinInfo = skinsData.find(s => s.name === skinName);
            const rarity = skinInfo ? skinInfo.rarity.split(" ")[0] : "???";
            invText += `\`${index + 1}\` - **${skinName}** | [${rarity}] | 🪙 **${currentPrice}**\n`;
        });

        const embed = new MessageEmbed()
            .setTitle(`📦 حقيبة اللاعب: ${message.author.username}`)
            .setDescription(invText.substring(0, 4000))
            .setColor("#00ff99")
            .setFooter({ text: `إجمالي السكنات: ${userData.inventory.length} | تتقلب الأسعار كل 10 ثوانٍ!` });
        message.reply({ embeds: [embed] });
    }

    // --- نظام بيع السكنات (Sell Skins) ---
    if (command === "sell" || command === "بيع") {
        const userId = message.author.id;
        const guildId = message.guild.id;
        const index = parseInt(args[0]) - 1;
        
        let userData = db.get(`user_${guildId}_${userId}`);
        if (!userData || !userData.inventory || userData.inventory.length === 0) return message.reply("> ❌ **لا تملك أي شيء لبيعه!**");
        
        if (isNaN(index) || index < 0 || index >= userData.inventory.length) {
            return message.reply("> ⚠️ **الرجاء تحديد رقم السكن بشكل صحيح من قائمة الـ !inv**\n> **مثال:** `!sell 1` لبيع أول سكن في حقيبتك.");
        }

        const skinToSell = userData.inventory[index];
        const sellPrice = currentMarketPrices[skinToSell] || 10;
        
        // إزالة السكن من الحقيبة
        userData.inventory.splice(index, 1);
        db.set(`user_${guildId}_${userId}`, userData);

        // إضافة الكوينات
        const coinKey = `cscoins_${guildId}_${userId}`;
        const currentCoins = db.get(coinKey) || 0;
        db.set(coinKey, currentCoins + sellPrice);

        const embed = new MessageEmbed()
            .setTitle("💰 تم بيع السكن بنجاح")
            .setDescription(`> ✅ **تم بيع ${skinToSell}**\n> 💸 **السعر المستلم:** 🪙 **${sellPrice} عملة**\n> **رصيدك الجديد:** 🪙 **${currentCoins + sellPrice}**`)
            .setColor("#FFD700")
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }

    // --- نظام البحث عن لاعبين (Lobby) ---
    if (command === "lobby" || command === "بحث") {
        const mode = args[0] || "Competitive";
        const playersNeeded = parseInt(args[1]) || 4;
        
        const lobbyEmbed = new MessageEmbed()
            .setTitle("🔍 بحث عن فريق (CS2 Lobby)")
            .setDescription(`> **اللاعب <@${message.author.id}> يبحث عن فريق للعب!**\n\n🎮 **الوضع:** \`${mode}\`\n👥 **المطلوب:** \`${playersNeeded}\` لاعبين\n\nأضغط على الزر بالأسفل للانضمام!`)
            .setColor("#5865F2")
            .setTimestamp();

        const row = new MessageActionRow().addComponents(
            new MessageButton().setCustomId("join_lobby").setLabel("الانضمام للفريق").setStyle("PRIMARY").setEmoji("🎮")
        );

        const lobbyMsg = await message.channel.send({ content: "@here", embeds: [lobbyEmbed], components: [row] });
        const joinedPlayers = new Set([message.author.id]);

        const collector = lobbyMsg.createMessageComponentCollector({ time: 600000 }); // 10 mins

        collector.on("collect", async i => {
            if (i.customId === "join_lobby") {
                if (joinedPlayers.has(i.user.id)) return i.reply({ content: "أنت منضم بالفعل للفريق!", ephemeral: true });
                if (joinedPlayers.size >= playersNeeded + 1) return i.reply({ content: "اللوبي ممتلئ!", ephemeral: true });

                joinedPlayers.add(i.user.id);
                const currentList = Array.from(joinedPlayers).map(id => `<@${id}>`).join(", ");
                
                const updatedEmbed = new MessageEmbed(lobbyEmbed)
                    .addFields({ name: "🔗 الفريق الحالي:", value: currentList });

                await i.update({ embeds: [updatedEmbed] });
                
                if (joinedPlayers.size === playersNeeded + 1) {
                    message.channel.send(`✅ **أكتمل الفريق لـ <@${message.author.id}>!**\nاللاعبون: ${currentList}`);
                    collector.stop("full");
                }
            }
        });
    }

    // --- نظام المسابقات (Giveaway Admin) ---
    if (command === "giveaway" || command === "gstart") {
        if (!message.member.permissions.has("ADMINISTRATOR")) return message.reply("> **هذا الأمر للمدراء فقط.**");
        const timeStr = args[0]; // e.g., 10m, 1h
        const prize = args.slice(1).join(" ");
        if (!timeStr || !prize) return message.reply("> **الاستخدام:** `!giveaway 10m M4A4 Skin`" );

        const msTime = ms(timeStr);
        if (!msTime) return message.reply("> **تنسيق الوقت خاطئ! مثال: 10m, 1h, 1d.**");

        const endTime = Date.now() + msTime;
        const gEmbed = new MessageEmbed()
            .setTitle("🎉 مسابقة (GIVEAWAY) جديدة!")
            .setDescription(`> **الجائزة:** ✨ **${prize}**\n> **بواسطة:** <@${message.author.id}>\n> **ينتهي بعد:** <t:${Math.floor(endTime/1000)}:R>`)
            .setColor("#f1c40f")
            .setFooter({ text: "اضغط على الزر بالأسفل للدخول!" })
            .setTimestamp();

        const row = new MessageActionRow().addComponents(
            new MessageButton().setCustomId("enter_giveaway").setLabel("دخول المسابقة").setStyle("SUCCESS").setEmoji("🎉")
        );

        const gMsg = await message.channel.send({ embeds: [gEmbed], components: [row] });
        const participants = new Set();

        const collector = gMsg.createMessageComponentCollector({ time: msTime });

        collector.on("collect", async i => {
            if (i.customId === "enter_giveaway") {
                if (participants.has(i.user.id)) return i.reply({ content: "أنت مسجل بالفعل في هذه المسابقة!", ephemeral: true });
                participants.add(i.user.id);
                i.reply({ content: "تم تسجيلك في المسابقة بنجاح! حظاً موفقاً 🍀", ephemeral: true });
            }
        });

        collector.on("end", () => {
            const winner = Array.from(participants)[Math.floor(Math.random() * participants.size)];
            if (winner) {
                message.channel.send(`🎊 **مبروك للفائز بالمسابقة <@${winner}>!**\n**لقد ربحت:** ✨ **${prize}**`);
                gMsg.edit({ components: [] }).catch(()=>{});
            } else {
                message.channel.send("⚠️ **انتهت المسابقة ولم يشارك أحد!**");
                gMsg.edit({ components: [] }).catch(()=>{});
            }
        });
    }

    // تقسيم الأفرقة لتدريب السكريمات (CS2 Teams Randomizer)
    if (command === "teams") {
        if (args.length < 2) return message.reply("> **الرجاء إدخال أسماء اللاعبين!** (مثال: `!teams احمد علي ياسر عمر`)");
        let players = [...args];
        for (let i = players.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [players[i], players[j]] = [players[j], players[i]];
        }
        const mid = Math.ceil(players.length / 2);
        const tTeam = players.slice(0, mid);
        const ctTeam = players.slice(mid);

        const embed = new MessageEmbed()
            .setTitle("🎯 تقسيم الفرق العشوائي (CS2 Match)")
            .addFields(
                { name: "🔴 فريق الـ T (Terrorist)", value: tTeam.join("\n") || "لا يوجد", inline: true },
                { name: "🔵 فريق الـ CT (Counter-Terrorist)", value: ctTeam.join("\n") || "لا يوجد", inline: true }
            )
            .setColor("#2b2d31");
        message.reply({ embeds: [embed] });
    }
    // --- إدارة الفعاليات (Admin Add Commands) ---

    // 1- إضافة ماب جديد
    if (command === "addmap") {
        if (!message.member.permissions.has("ADMINISTRATOR") && !message.member.roles.cache.has(ADMIN_GAMES_ROLE)) return message.reply("> **هذا الأمر مخصص للإدارة فقط.**");
        const input = args.join(" ").split("|");
        if (input.length < 3) return message.reply("> **الاستخدام:** `!addmap الاسم | الياس1, الياس2 | رابط_الصورة1, رابط_الصورة2`\n> **مثال:** `!addmap Dust 3 | dust3, دست3 | https://link.com/img.png`");
        const name = input[0].trim();
        const aliases = input[1].split(",").map(a => a.trim());
        const images = input[2].split(",").map(i => i.trim());
        gameData.csMaps.push({ name, aliases, images });
        saveGameData();
        message.reply(`✅ **تم إضافة ماب ${name} بنجاح!**`);
    }

    // 2- إضافة سلاح جديد
    if (command === "addweapon") {
        if (!message.member.permissions.has("ADMINISTRATOR") && !message.member.roles.cache.has(ADMIN_GAMES_ROLE)) return message.reply("> **هذا الأمر مخصص للإدارة فقط.**");
        const input = args.join(" ").split("|");
        if (input.length < 3) return message.reply("> **الاستخدام:** `!addweapon الاسم | الياس1, الياس2 | رابط_الصورة`");
        const name = input[0].trim();
        const aliases = input[1].split(",").map(a => a.trim());
        const image = input[2].trim();
        gameData.weaponList.push({ name, aliases, image });
        saveGameData();
        message.reply(`✅ **تم إضافة سلاح ${name} بنجاح!**`);
    }

    // 3- إضافة سؤال جديد
    if (command === "addtrivia") {
        if (!message.member.permissions.has("ADMINISTRATOR") && !message.member.roles.cache.has(ADMIN_GAMES_ROLE)) return message.reply("> **هذا الأمر مخصص للإدارة فقط.**");
        const input = args.join(" ").split("|");
        if (input.length < 2) return message.reply("> **الاستخدام:** `!addtrivia السؤال | الإجابة1, الإجابة2`");
        const question = input[0].trim();
        const answer = input[1].split(",").map(a => a.trim());
        gameData.csTriviaList.push({ question, answer });
        saveGameData();
        message.reply(`✅ **تم إضافة السؤال بنجاح!**`);
    }

    // 4- إضافة كلمة مبعثرة جديدة
    if (command === "addscramble") {
        if (!message.member.permissions.has("ADMINISTRATOR") && !message.member.roles.cache.has(ADMIN_GAMES_ROLE)) return message.reply("> **هذا الأمر مخصص للإدارة فقط.**");
        const input = args.join(" ").split("|");
        if (input.length < 3) return message.reply("> **الاستخدام:** `!addscramble الكلمة_الصحيحة | الكلمة_المبعثرة | الاسم_المعروض`");
        const word = input[0].trim();
        const scrambled = input[1].trim();
        const name = input[2].trim();
        gameData.scrambleList.push({ word, scrambled, name });
        saveGameData();
        message.reply(`✅ **تم إضافة الكلمة المبعثرة ${name} بنجاح!**`);
    }
    // --- نظام التقديم للإدارة (Staff Application Toggle) ---

    if (command === "openin") {
        if (!message.member.permissions.has("ADMINISTRATOR") && !message.member.roles.cache.has(ADMIN_GAMES_ROLE)) return;
        db.set("apply_status", true);
        await updateTicketPanel();
        message.reply("> ✅ **تم فتح باب التقديم للإدارة بنجاح! تم تحديث الزر الآن.**");
    }

    if (command === "closein") {
        if (!message.member.permissions.has("ADMINISTRATOR") && !message.member.roles.cache.has(ADMIN_GAMES_ROLE)) return;
        db.set("apply_status", false);
        await updateTicketPanel();
        message.reply("> ❌ **تم إغلاق باب التقديم للإدارة! تم تحديث الزر الآن.**");
    }

});

// ==================== [ أخبار لعبة CS2 (Patch Notes) ] ====================
const CS2_NEWS_CHANNEL_IDS = "1393984399422390423"; // [Id CS2 News Room]

setInterval(async () => {
    if (!CS2_NEWS_CHANNEL_IDS || CS2_NEWS_CHANNEL_IDS.trim() === "") return;
    try {
        const res = await axios.get("http://api.steampowered.com/ISteamNews/GetNewsForApp/v0002/?appid=730&count=1&format=json");
        const news = res.data.appnews.newsitems[0];
        if (!news) return;

        const lastNewsId = db.get("last_cs2_news_id");
        if (news.gid !== lastNewsId) {
            db.set("last_cs2_news_id", news.gid);

            let englishText = news.contents.replace(/\[img\].*?\[\/img\]/gi, '').substring(0, 1500) + "...";
            let translatedText = "حدث خطأ أثناء جلب الترجمة.";
            try {
                const transRes = await axios.get(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=${encodeURIComponent(englishText)}`);
                translatedText = transRes.data[0].map(x => x[0]).join('');
            } catch (e) {
                console.error("Translation Error:", e.message);
            }

            const embed = new MessageEmbed()
                .setTitle("📢 تحديث جديد للعبة CS2 (Patch Notes)")
                .setURL(news.url)
                .setDescription(`**📜 التفاصيل بالعربية:**\n${translatedText}\n\n**🇬🇧 Original (English):**\n${englishText}`)
                .setFooter({ text: "Official CS2 Updates from Steam" })
                .setTimestamp(new Date(news.date * 1000))
                .setColor("#ffaa00");

            const channelIDs = CS2_NEWS_CHANNEL_IDS.split(',').map(k => k.trim()).filter(Boolean);
            for (const cid of channelIDs) {
                const ch = client.channels.cache.get(cid);
                if (ch && typeof ch.isText === 'function' && ch.isText()) {
                    await ch.send({ content: "@everyone @here", embeds: [embed] }).catch(() => { });
                }
            }
        }
    } catch (e) {
        console.error("News Fetch Error:", e.message);
    }
}, 1000 * 60 * 30); // فحص الأخبار كل 30 دقيقة
// Token VEXON Bot
client.login("")