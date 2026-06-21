const {
    Client,
    Collection,
    MessageActionRow,
    MessageButton,
    MessageEmbed,
    MessageSelectMenu,
} = require("discord.js");
const path = require('path');
const fs = require("node:fs");
const { joinVoiceChannel, createAudioPlayer, createAudioResource, NoSubscriberBehavior } = require("@discordjs/voice");
const axios = require("axios");
const db = require("pro.db");
const ms = require("ms");
require('dotenv').config();

const express = require('express');
const session = require('express-session');
const app = express();
const port = process.env.PORT || 3000;
const Token = process.env.TOKEN;
const ClientSecret = process.env.CLIENT_SECRET;
const ClientID = process.env.CLIENT_ID || "1446159637962424431";

// --- 📖 GLOBAL DATA ---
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

const azkarList = [
    "> 🌿 **سبحان الله وبحمده، سبحان الله العظيم**",
    "> 🌿 **لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير**",
    "> 🌿 **استغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه**",
    "> 🌿 **اللهم صل وسلم على نبينا محمد ﷺ**",
    "> 🌿 **سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر**",
    "> 🌿 **اللهم اجعلنا من الذاكرين الشاكرين**",
    "> 🌿 **اللهم اجعل القرآن ربيع قلوبنا ونور صدورنا وجلاء أحزاننا**",
];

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

// --- 🎮 GAME DATA ---
let gameData = { systemyMaps: [], weaponList: [], systemyTriviaList: [], scrambleList: [] };
try {
    if (fs.existsSync("./gameData.json")) {
        const raw = fs.readFileSync("./gameData.json", "utf8");
        const parsed = JSON.parse(raw);
        gameData.systemyMaps = parsed.systemyMaps || [];
        gameData.weaponList = parsed.weaponList || [];
        gameData.systemyTriviaList = parsed.systemyTriviaList || [];
        gameData.scrambleList = parsed.scrambleList || [];
    }
} catch (err) { console.error("GameData Error:", err); }

// --- 💻 EXPRESS DASHBOARD SERVER ---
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
// Dashboard Routes
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Systemy | The Ultimate Discord Bot</title>
            <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600&family=Cairo:wght@400;700&display=swap" rel="stylesheet">
            <style>
                :root {
                    --bg: #0f172a;
                    --card: #1e293b;
                    --accent: #38bdf8;
                    --accent-glow: rgba(56, 189, 248, 0.3);
                    --text: #f8fafc;
                    --text-muted: #94a3b8;
                    --glass: rgba(30, 41, 59, 0.7);
                }
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    background: var(--bg);
                    color: var(--text);
                    font-family: 'Outfit', 'Cairo', sans-serif;
                    overflow-x: hidden;
                }
                .navbar {
                    padding: 1.5rem 5%;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    background: rgba(15, 23, 42, 0.8);
                    backdrop-filter: blur(10px);
                    position: fixed;
                    width: 100%;
                    top: 0;
                    z-index: 100;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                }
                .logo {
                    font-size: 1.8rem;
                    font-weight: 700;
                    background: linear-gradient(to right, #38bdf8, #818cf8);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .hero {
                    height: 100vh;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    padding: 0 5%;
                    background: radial-gradient(circle at top right, #1e293b, #0f172a);
                }
                .hero h1 {
                    font-size: 4rem;
                    margin-bottom: 1.5rem;
                    max-width: 800px;
                    line-height: 1.1;
                }
                .hero p {
                    font-size: 1.25rem;
                    color: var(--text-muted);
                    margin-bottom: 3rem;
                    max-width: 600px;
                }
                .btn-group {
                    display: flex;
                    gap: 1.5rem;
                }
                .btn {
                    padding: 1rem 2.5rem;
                    border-radius: 50px;
                    font-weight: 600;
                    text-decoration: none;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    font-size: 1.1rem;
                }
                .btn-primary {
                    background: var(--accent);
                    color: #000;
                    box-shadow: 0 0 20px var(--accent-glow);
                }
                .btn-primary:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 0 40px var(--accent-glow);
                }
                .btn-secondary {
                    background: var(--card);
                    color: #fff;
                    border: 1px solid rgba(255,255,255,0.1);
                }
                .btn-secondary:hover {
                    background: rgba(255,255,255,0.05);
                    transform: translateY(-5px);
                }
                .features {
                    padding: 5rem 5%;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 2rem;
                    background: #0f172a;
                }
                .feature-card {
                    background: var(--card);
                    padding: 2.5rem;
                    border-radius: 1.5rem;
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    transition: all 0.3s;
                }
                .feature-card:hover {
                    border-color: var(--accent);
                    transform: translateY(-10px);
                }
                .feature-card h3 { margin-bottom: 1rem; font-size: 1.5rem; }
            </style>
        </head>
        <body>
            <nav class="navbar">
                <div class="logo">Systemy</div>
                <a href="/login" class="btn btn-secondary" style="padding: 0.6rem 1.5rem; font-size: 0.9rem;">Dashboard</a>
            </nav>
            <section class="hero">
                <h1>ارتقِ بسيرفرك إلى المستوى التالي</h1>
                <p>البوت المتكامل لإدارة وتنظيم وتطوير مجتمعك على ديسكورد. نظام حماية، فعاليات، واقتصاد في مكان واحد.</p>
                <div class="btn-group">
                    <a href="https://discord.com/api/oauth2/authorize?client_id=${ClientID}&permissions=8&scope=bot%20applications.commands" class="btn btn-primary">إضافة البوت</a>
                    <a href="/login" class="btn btn-secondary">لوحة التحكم</a>
                </div>
            </section>
            <section class="features">
                <div class="feature-card">
                    <h3>🛡️ حماية متطورة</h3>
                    <p>نظام مانع تكرار وحماية من السبام مع عقوبات تصاعدية ذكية.</p>
                </div>
                <div class="feature-card">
                    <h3>🎮 نظام فعاليات</h3>
                    <p>أوامر ترفيهية مثل تخمين الخرائط والأسئلة العامة مع نظام جوائز.</p>
                </div>
                <div class="feature-card">
                    <h3>📈 سجلات دقيقة</h3>
                    <p>لوق كامل لكل ما يحدث في السيرفر لجميع الأحداث.</p>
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
});
app.get('/api/guild-data/:guildId', async (req, res) => {
    try {
        const guild = await client.guilds.fetch(req.params.guildId).catch(() => null);
        if (!guild) return res.status(404).json({ error: 'Not in guild' });
        
        // Force fetch to ensure data is actual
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

// --- 🚀 DISCORD BOT ENGINE ---
const client = new Client({ intents: [3276799] });
client.commands = new Collection();

const parseTime = (str) => {
    const match = str.match(/^(\d+)(s|m|h|d)$/);
    if (!match) return null;
    const value = parseInt(match[1]);
    const unit = match[2];
    const multipliers = { s: 1000, m: 60000, h: 3600000, d: 86400000 };
    return value * multipliers[unit];
};

client.on("ready", () => {
    console.log(`✅ Logged in as ${client.user.tag}`);
    setInterval(() => {
        const statuses = ["!helped", "Systemy Premium", "Dashboard Active"];
        client.user.setActivity(statuses[Math.floor(Math.random() * statuses.length)], { type: "STREAMING", url: "https://twitch.tv/systemy" });
    }, 15000);

    setInterval(() => {
        client.guilds.cache.forEach(guild => {
            const config = getGuildConfig(guild.id);
            if (config.log_channel_id) {
                const chan = guild.channels.cache.get(config.log_channel_id);
                if (chan) chan.send({ embeds: [new MessageEmbed().setTitle("📖 أذكار").setDescription(azkarList[Math.floor(Math.random() * azkarList.length)]).setColor("#38bdf8")] }).catch(() => {});
            }
        });
    }, 30 * 60 * 1000);
});

// --- 🛰️ LOGGING UTILITY ---
async function logTo(guild, type, embed) {
    const config = getGuildConfig(guild.id);
    const targetId = config[`log_${type}_id`];
    if (!targetId) return;
    const channel = await guild.channels.fetch(targetId).catch(() => null);
    if (channel) channel.send({ embeds: [embed] }).catch(() => {});
}

client.on("guildMemberAdd", async (member) => {
    const config = getGuildConfig(member.guild.id);
    // Welcome
    const welcomeChan = member.guild.channels.cache.get(config.welcome_channel_id);
    if (welcomeChan) {
        const embed = new MessageEmbed().setTitle(`👋 أهلاً بك!`).setDescription(`مرحباً ${member}، نورت السيرفر!`).setColor("#38bdf8").setThumbnail(member.user.displayAvatarURL());
        welcomeChan.send({ embeds: [embed] }).catch(() => {});
    }
    // Join Log
    const logEmbed = new MessageEmbed().setTitle("دخول عضو جديد").setDescription(`${member} انضم إلى السيرفر`).setColor("#10b981").setTimestamp();
    logTo(member.guild, "join_leave", logEmbed);
});

client.on("guildMemberRemove", member => {
    const embed = new MessageEmbed().setTitle("خروج عضو").setDescription(`${member.user.tag} غادر السيرفر`).setColor("#ef4444").setTimestamp();
    logTo(member.guild, "join_leave", embed);
});

client.on("guildBanAdd", ban => {
    const embed = new MessageEmbed().setTitle("تبنيد عضو 🔨").setDescription(`${ban.user.tag} تم تبنيده`).setColor("#991b1b").setTimestamp();
    logTo(ban.guild, "ban", embed);
});

// --- Roles Logging ---
client.on("roleCreate", role => {
    const embed = new MessageEmbed().setTitle("إنشاء رتبة جديدة 🏷️").setDescription(`تم إنشاء الرتبة: **${role.name}**`).setColor("#10b981").setTimestamp();
    logTo(role.guild, "roles", embed);
});
client.on("roleDelete", role => {
    const embed = new MessageEmbed().setTitle("حذف رتبة 🗑️").setDescription(`تم حذف الرتبة: **${role.name}**`).setColor("#ef4444").setTimestamp();
    logTo(role.guild, "roles", embed);
});
client.on("roleUpdate", (oldRole, newRole) => {
    if (oldRole.name !== newRole.name) {
        const embed = new MessageEmbed().setTitle("تعديل اسم رتبة ✏️").setDescription(`تغير اسم الرتبة من **${oldRole.name}** إلى **${newRole.name}**`).setColor("#f59e0b").setTimestamp();
        logTo(newRole.guild, "roles", embed);
    }
});

// --- Channels Logging ---
client.on("channelCreate", channel => {
    const embed = new MessageEmbed().setTitle("إنشاء روم جديد 📁").setDescription(`تم إنشاء الروم: **${channel.name}**`).setColor("#10b981").setTimestamp();
    logTo(channel.guild, "channels", embed);
});
client.on("channelDelete", channel => {
    const embed = new MessageEmbed().setTitle("حذف روم 🗑️").setDescription(`تم حذف الروم: **${channel.name}**`).setColor("#ef4444").setTimestamp();
    logTo(channel.guild, "channels", embed);
});

// --- Moderation (Timeout) Logging ---
client.on("guildMemberUpdate", (oldMember, newMember) => {
    const oldTimeout = oldMember.communicationDisabledUntilTimestamp;
    const newTimeout = newMember.communicationDisabledUntilTimestamp;
    if (!oldTimeout && newTimeout) {
        const embed = new MessageEmbed().setTitle("تايم أوت جديد ⏳").setDescription(`تم إعطاء ${newMember} تايم أوت حتى <t:${Math.floor(newTimeout / 1000)}:R>`).setColor("#f59e0b").setTimestamp();
        logTo(newMember.guild, "timeout", embed);
    }
});

client.on("messageCreate", async (message) => {
    if (message.author.bot || !message.guild) return;
    const config = getGuildConfig(message.guild.id);
    const prefix = config.prefix || "!";

    // XP System
    let userData = db.get(`user_${message.guild.id}_${message.author.id}`) || { xp: 0, level: 0 };
    userData.xp += 1;
    if (userData.xp >= 100 + userData.level * 50) {
        userData.level++; userData.xp = 0;
        const log = message.guild.channels.cache.get(config.rank_logs_id);
        if (log) log.send(`🎉 مبروك ${message.author}! وصلت للمستوى **${userData.level}**`).catch(() => {});
    }
    db.set(`user_${message.guild.id}_${message.author.id}`, userData);

    // -- Command Handler
    if (!message.content.startsWith(prefix)) return;
    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // -- Command: Tax
    if (command === "tax") {
        let amt = args[0];
        if (!amt) return message.reply("يرجى إدخال المبلغ.");
        if (amt.endsWith("m")) amt = amt.replace(/m/gi, "") * 1000000;
        else if (amt.endsWith("k")) amt = amt.replace(/k/gi, "") * 1000;
        let val = parseInt(amt);
        return message.reply(`> **ضريبة المبلغ هي: __${Math.floor((val * 20) / 19 + 1)}__**`);
    }

    // -- Command: Line
    if (command === "line") {
        if (!message.member.permissions.has("ADMINISTRATOR")) return;
        message.delete().catch(() => {});
        return message.channel.send({ embeds: [new MessageEmbed().setImage(config.line_url).setColor("#38bdf8")] });
    }

    // -- Command: Rank
    if (command === "rank") {
        const data = db.get(`user_${message.guild.id}_${message.author.id}`);
        const embed = new MessageEmbed()
            .setTitle(`📊 مستوى ${message.author.username}`)
            .addFields({ name: "المستوى", value: `${data ? data.level : 0}`, inline: true }, { name: "XP", value: `${data ? data.xp : 0}`, inline: true })
            .setColor("#38bdf8");
        return message.reply({ embeds: [embed] });
    }

    // -- Command: Remind
    if (command === "remind") {
        const timeStr = args[0];
        const reminder = args.slice(1).join(" ");
        if (!timeStr || !reminder) return message.reply(`> ** الاستخدام: ${prefix}remind <وقت> <رسالة>**`);
        const msTime = parseTime(timeStr);
        if (!msTime) return message.reply("تنسيق الوقت خاطئ (مثلاً: 10m, 1h).");
        message.reply("✅ تم ضبط التذكار!");
        setTimeout(() => message.author.send(`🔔 تذكير: ${reminder}`).catch(() => {}), msTime);
    }

    // -- Command: User Info
    if (command === "user") {
        const target = message.mentions.users.first() || message.author;
        const embed = new MessageEmbed()
            .setTitle(`👤 معلومات العضو: ${target.username}`)
            .setThumbnail(target.displayAvatarURL())
            .addFields(
                { name: "Tag", value: target.tag, inline: true },
                { name: "ID", value: target.id, inline: true },
                { name: "Bot?", value: target.bot ? "نعم" : "لا", inline: true }
            )
            .setColor("#38bdf8");
        return message.reply({ embeds: [embed] });
    }

    // -- Command: Avatar
    if (command === "avatar") {
        const target = message.mentions.users.first() || message.author;
        return message.reply({ embeds: [new MessageEmbed().setTitle(`🖼️ افتار ${target.username}`).setImage(target.displayAvatarURL({ size: 1024, dynamic: true })).setColor("#38bdf8")] });
    }

    // -- Command: Server Info
    if (command === "server") {
        return message.reply({ embeds: [new MessageEmbed().setTitle(`🏰 معلومات ${message.guild.name}`).setThumbnail(message.guild.iconURL()).addFields({ name: "عدد الأعضاء", value: `${message.guild.memberCount}`, inline: true }, { name: "المالك", value: `<@${message.guild.ownerId}>`, inline: true }).setColor("#38bdf8")] });
    }

    // -- Staff Application
    if (command === "apply") {
        if (!config.staff_app_enabled) return message.reply("⚠️ نظام التقديم مغلق حالياً.");
        message.reply("✅ تم استلام طلبك، سيتم مراجعته من قبل الإدارة.");
        const resultsChan = message.guild.channels.cache.get(config.staff_app_results_id);
        if (resultsChan) {
            const embed = new MessageEmbed()
                .setTitle("طلب تقديم جديد 👤")
                .addField("المقدم", `${message.author.tag} (${message.author.id})`)
                .setColor("#38bdf8")
                .setThumbnail(message.author.displayAvatarURL())
                .setTimestamp();
            
            const row = new MessageActionRow().addComponents(
                new MessageButton()
                    .setCustomId(`open_staff_ticket_${message.author.id}`)
                    .setLabel("فتح تذكرة مع المتقدم")
                    .setStyle("PRIMARY")
            );
            
            resultsChan.send({ embeds: [embed], components: [row] });
        }
    }

    // -- Ticket System
    if (command === "setup-tickets") {
        if (!message.member.permissions.has("ADMINISTRATOR")) return;
        const embed = new MessageEmbed().setTitle("نظام التذاكر | Support Tickets").setDescription("اضغط على الزر بالأسفل لفتح تذكرة جديدة.").setColor("#38bdf8");
        const row = new MessageActionRow().addComponents(new MessageButton().setCustomId("open_ticket").setLabel("فتح تذكرة").setStyle("PRIMARY"));
        message.channel.send({ embeds: [embed], components: [row] });
    }

    // -- Trivia (Question:Answer format)
    if (command === "trivia") {
        const bank = config.trivia_bank.split("\n").filter(l => l.includes(":"));
        if (bank.length === 0) return message.reply("⚠️ لا توجد أسئلة مضافة في البنك (تنسيق: سؤال:جواب)");
        const line = bank[Math.floor(Math.random() * bank.length)];
        const [q, a] = line.split(":");
        message.reply(`❓ **السؤال:** ${q}`);
        const filter = m => m.content.trim().toLowerCase() === a.trim().toLowerCase();
        message.channel.createMessageCollector({ filter, time: 20000, max: 1 }).on("collect", m => m.reply("✅ إجابة صحيحة!"));
    }

    if (command === "openin" || command === "closein") {
        if (!message.member.permissions.has("ADMINISTRATOR")) return;
        db.set(`apply_status_${message.guild.id}`, command === "openin");
        return message.reply(`✅ تم ${command === "openin" ? "فتح" : "إغلاق"} باب التقديم بنجاح.`);
    }

    if (command === "setup-quran") {
        if (!message.member.permissions.has("ADMINISTRATOR")) return;
        message.delete().catch(() => {});
        const embed = new MessageEmbed()
            .setTitle("📖 لوحة القرآن الكريم")
            .setDescription("استخدم الأزرار بالأسفل للتحكم في التشغيل الصوتي.")
            .setColor("#009E60");
        const row = new MessageActionRow().addComponents(
            new MessageButton().setCustomId("play_quran").setLabel("▶️ تشغيل").setStyle("SUCCESS"),
            new MessageButton().setCustomId("stop_quran").setLabel("⏹️ إيقاف").setStyle("DANGER")
        );
        return message.channel.send({ embeds: [embed], components: [row] });
    }

    if (command === "helped") {
        const embed = new MessageEmbed()
            .setTitle("📖 قائمة الأوامر المكتملة")
            .setDescription(`البريفكس: \`${prefix}\`\n\n🛡️ **الإدارة:** \`line\`, \`setup-quran\`, \`openin\`, \`closein\`\n🎮 **الألعاب:** \`addmap\`, \`addweapon\`, \`addtrivia\`, \`addscramble\`\n📈 **النظام:** \`rank\`, \`tax\`, \`remind\`\n🌍 **عام:** \`user\`, \`avatar\`, \`server\`, \`roles\``)
            .setColor("#38bdf8");
        return message.reply({ embeds: [embed] });
    }
});

client.on("messageDelete", async (message) => {
    if (message.author.bot || !message.guild) return;
    const config = getGuildConfig(message.guild.id);
    if (!config.log_channel_id) return;
    const chan = message.guild.channels.cache.get(config.log_channel_id);
    if (!chan) return;
    chan.send({ embeds: [new MessageEmbed().setTitle("🗑️ رسالة محذوفة").setColor("#ff4444").addFields({ name: "العضو", value: `${message.author}`, inline: true }, { name: "المحتوى", value: message.content || "نص مفقود" }).setTimestamp()] }).catch(() => {});
});

let qPlayer = createAudioPlayer({ behaviors: { noSubscriber: NoSubscriberBehavior.Play } });
let qConn;
client.on("interactionCreate", async (interaction) => {
    if (!interaction.isButton()) return;
    
    // Ticket Handling
    if (interaction.customId === "open_ticket") {
        const ticketId = Math.floor(Math.random() * 9999);
        const channel = await interaction.guild.channels.create(`ticket-${ticketId}`, { type: "GUILD_TEXT", permissionOverwrites: [{ id: interaction.guild.roles.everyone, deny: ["VIEW_CHANNEL"] }, { id: interaction.user.id, allow: ["VIEW_CHANNEL", "SEND_MESSAGES"] }] });
        const embed = new MessageEmbed().setTitle("تذكرة جديدة 🎟️").setDescription(`أهلاً بك ${interaction.user}، فريق الدعم سيتواصل معك قريباً.`).setColor("#38bdf8");
        const row = new MessageActionRow().addComponents(new MessageButton().setCustomId("close_ticket").setLabel("إغلاق التذكرة").setStyle("DANGER"));
        channel.send({ embeds: [embed], components: [row] });
        interaction.reply({ content: `✅ تم فتح التذكرة: ${channel}`, ephemeral: true });
        
        const logEmbed = new MessageEmbed().setTitle("فتح تذكرة جديد 🎟️").setDescription(`قام ${interaction.user} بفتح تذكرة: ${channel.name}`).setColor("#10b981").setTimestamp();
        logTo(interaction.guild, "tickets", logEmbed);
    }
    
    if (interaction.customId === "close_ticket") {
        interaction.reply("⏳ سيتم أغلاق التذكرة خلال 5 ثوانٍ...");
        setTimeout(() => interaction.channel.delete().catch(() => {}), 5000);
        const logEmbed = new MessageEmbed().setTitle("إغلاق تذكرة 🗑️").setDescription(`تم إغلاق تذكرة في روم: ${interaction.channel.name}`).setColor("#ef4444").setTimestamp();
        logTo(interaction.guild, "tickets", logEmbed);
    }
    
    // Staff Application Ticket
    if (interaction.customId.startsWith("open_staff_ticket_")) {
        const applicantId = interaction.customId.replace("open_staff_ticket_", "");
        const ticketId = Math.floor(Math.random() * 999);
        const channel = await interaction.guild.channels.create(`staff-${ticketId}`, { 
            type: "GUILD_TEXT", 
            permissionOverwrites: [
                { id: interaction.guild.roles.everyone, deny: ["VIEW_CHANNEL"] }, 
                { id: applicantId, allow: ["VIEW_CHANNEL", "SEND_MESSAGES"] },
                { id: interaction.user.id, allow: ["VIEW_CHANNEL", "SEND_MESSAGES"] }
            ] 
        });
        interaction.reply({ content: `✅ تم فتح تذكرة مع المتقدم: ${channel}`, ephemeral: true });
        channel.send(`أهلاً بك <@${applicantId}>، هذا الروم خاص لمناقشة طلب تقديمك مع الإداري <@${interaction.user.id}>.`);
    }
    if (interaction.customId === "play_quran") {
        const rows = [];
        for (let i = 0; i < quranList.length; i += 5) {
            const row = new MessageActionRow();
            quranList.slice(i, i + 5).forEach(s => row.addComponents(new MessageButton().setCustomId(`q_${s.name}`).setLabel(s.name).setStyle("PRIMARY")));
            rows.push(row);
        }
        return interaction.reply({ content: "اختر السورة:", components: rows, ephemeral: true });
    }
    if (interaction.customId === "stop_quran") { qPlayer.stop(); return interaction.reply({ content: "⏹️ تم الإيقاف", ephemeral: true }); }
    if (interaction.customId.startsWith("q_")) {
        const sura = quranList.find(s => s.name === interaction.customId.replace("q_", ""));
        if (!interaction.member.voice.channel) return interaction.reply({ content: "ادخل روم صوتي!", ephemeral: true });
        qConn = joinVoiceChannel({ channelId: interaction.member.voice.channel.id, guildId: interaction.guild.id, adapterCreator: interaction.guild.voiceAdapterCreator });
        qPlayer.play(createAudioResource(sura.url));
        qConn.subscribe(qPlayer);
        return interaction.reply({ content: `✅ تشغيل: **${sura.name}**`, ephemeral: true });
    }
});

client.login(Token);