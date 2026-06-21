const fs = require('fs');
const path = require('path');

const DB_PATH = './lib/database/autoresend.json';

const initDB = () => {
    if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify({
            enabled: false,
            targets: []
        }, null, 2));
    }
};

const readDB = () => {
    initDB();
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
};

const writeDB = (data) => {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

const addTarget = (targetJid, bugType) => {
    const db = readDB() || {}; // Pastikan db bukan null
    
    // VALIDASI PENTING: Jika targets belum ada, buat array kosong
    if (!db.targets) db.targets = []; 

    const existingIndex = db.targets.findIndex(t => t.jid === targetJid);
    
    if (existingIndex !== -1) {
        db.targets[existingIndex] = {
            jid: targetJid,
            bugType: bugType,
            addedAt: db.targets[existingIndex].addedAt,
            lastSent: Date.now(),
            messageCount: db.targets[existingIndex].messageCount || 0
        };
    } else {
        db.targets.push({
            jid: targetJid,
            bugType: bugType,
            addedAt: Date.now(),
            lastSent: Date.now(),
            messageCount: 0
        });
    }
    
    // Jangan lupa panggil fungsi untuk menyimpan perubahan ke database
    writeDB(db); 
};

const removeTarget = (targetJid) => {
    const db = readDB();
    const initialLength = db.targets.length;
    db.targets = db.targets.filter(t => t.jid !== targetJid);
    writeDB(db);
    return db.targets.length < initialLength;
};

const isTargetExists = (targetJid) => {
    const db = readDB();
    return (db?.targets || []).some(t => t.jid === targetJid);
};

const getTargetData = (targetJid) => {
    const db = readDB();
    return db.targets.find(t => t.jid === targetJid);
};

const incrementMessageCount = (targetJid) => {
    const db = readDB();
    const targetIndex = db.targets.findIndex(t => t.jid === targetJid);
    
    if (targetIndex !== -1) {
        db.targets[targetIndex].messageCount++;
        db.targets[targetIndex].lastSent = Date.now();
        writeDB(db);
        return db.targets[targetIndex].messageCount;
    }
    return 0;
};

const toggleAutoResend = (enabled) => {
    const db = readDB();
    db.enabled = enabled;
    writeDB(db);
    console.log(`[AUTO-RESEND] System ${enabled ? 'ENABLED' : 'DISABLED'}`);
    return enabled;
};

const isAutoResendEnabled = () => {
    const db = readDB();
    return db.enabled || false;
};

const getAllTargets = () => {
    const db = readDB();
    return db.targets;
};

const clearAllTargets = () => {
    const db = readDB();
    db.targets = [];
    writeDB(db);
    console.log('[AUTO-RESEND] Semua target dihapus');
};

const getStatistics = () => {
    const db = readDB();
    if (!db.targets) db.targets = []; // Inisialisasi jika targets belum ada
    const totalTargets = db.targets.length;
    const totalMessages = db.targets.reduce((sum, t) => sum + (t.messageCount || 0), 0);
    
    return {
        enabled: db.enabled,
        totalTargets,
        totalMessages,
        targets: db.targets
    };
};

module.exports = {
    initDB,
    addTarget,
    removeTarget,
    isTargetExists,
    getTargetData,
    incrementMessageCount,
    toggleAutoResend,
    isAutoResendEnabled,
    getAllTargets,
    clearAllTargets,
    getStatistics
};