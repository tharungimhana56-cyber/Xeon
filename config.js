const fs = require('fs')

const config = {
    owner: "6283143495129",
    botNumber: "6283143495129",
    setPair: "OCHOBOTZ",
    thumbUrl: "https://leopard.hosting.pecon.us/dl/rbmvi/file.jpg",
    defaultpp: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png?q=60", //default pp wa
    session: "sessions",
    self: false,
    status: {
        public: true,
        terminal: true,
        reactsw: true
    },
    message: {
	    owner: "*No, this is for Owner only",
	    prem: "*No, this is for Premium only",
        group: "No, this is for groups only",
        admin: "*[ Akses Ditolak ]*\nFitur ini hanya untuk admin grup!",
	    botAdmin: "*[ Akses Ditolak ]*\nFitur ini hanya untuk ketika bot menjadi admin!",
	    wait: 'Loading...',
        private: "No, this is specifically for private chat"
    },
    settings: {
        namaowner: "Al Luffy",
        title: "𝐎𝐂𝐇𝐎𝐅𝐋𝐎𝐎𝐃𝐒",
        packname: '𝐗 𝐖𝐡𝐚𝐭𝐬𝐀𝐩𝐩 𝐂𝐫𝐚𝐬𝐡',
        description: "this script was Created By Al Luffy",
        author: '𝗔𝗟 𝗟𝗨𝗙𝗙𝗬 𝙰𝙿𝙾𝙲𝙰𝙻𝚈𝙿𝚂𝙴',
        footer: "𝐎𝐂𝐇𝐎𝐅𝐋𝐎𝐎𝐃𝐒 𝐕𝟑.𝟎"
    },
    newsletter: {
        name: "Free Script 2025 - 2026",
        id: "120363420027077271@newsletter"
    },
    socialMedia: {
        YouTube: "https://www.tiktok.com/@alluffyofficial",
        GitHub: "https://github.com/kiuur",
        Telegram: "https://t.me/alluffystore",
        ChannelWA: "https://whatsapp.com/channel/0029Vb5ySANCMY0NeYBHA32o"
    }
}

module.exports = config;

let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file)
  console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
