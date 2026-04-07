// src/utils.js — Fungsi-fungsi helper
const fs = require("fs");
const config = require("./config");

// ================== DATE ==================
function todayStr() {
    return new Date().toISOString().slice(0, 10);
}

// ================== HISTORY ==================
function getHistoryPath(storeId) {
    return `${config.DATA_DIR}/repliedChats_${storeId}.json`;
}

function loadHistory(storeId) {
    const historyFile = getHistoryPath(storeId);
    try {
        if (fs.existsSync(historyFile)) {
            const data = JSON.parse(fs.readFileSync(historyFile, "utf-8"));
            if (data.date === todayStr()) {
                return { date: data.date, set: new Set(data.chats) };
            }
        }
    } catch (err) {
        console.error(`Error loading history for ${storeId}:`, err.message);
    }
    return { date: todayStr(), set: new Set() };
}

function saveHistory(storeId, state) {
    const historyFile = getHistoryPath(storeId);
    try {
        // Ensure data directory exists
        if (!fs.existsSync(config.DATA_DIR)) {
            fs.mkdirSync(config.DATA_DIR, { recursive: true });
        }
        const payload = { date: state.date, chats: [...state.set] };
        fs.writeFileSync(historyFile, JSON.stringify(payload, null, 2));
    } catch (err) {
        console.error(`Error saving history for ${storeId}:`, err.message);
    }
}

// ================== STORAGE STATE ==================
function getStatePath(storeId) {
    return `${config.DATA_DIR}/state-${storeId.toLowerCase()}.json`;
}

module.exports = {
    todayStr,
    loadHistory,
    saveHistory,
    getStatePath,
};
