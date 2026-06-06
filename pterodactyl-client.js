/**
 * Pterodactyl API Client Wrapper for Core Management Panel Dashboard Actions
 *
 * NOTE: In production, never expose API keys client-side.
 * All requests to the Pterodactyl Application API must be proxied through
 * a secure backend (e.g. a Netlify Function) that holds the bearer token.
 */

const PTERO_CONFIG = {
    baseUrl: "https://your-panel.com/api",
    apiKey: "YOUR_BEARER_TOKEN_HERE"
};

const getHeaders = () => ({
    "Authorization": `Bearer ${PTERO_CONFIG.apiKey}`,
    "Content-Type": "application/json",
    "Accept": "application/json"
});

/**
 * Creates a new Minecraft server instance via the Application API.
 */
async function createMinecraftServer(userId, serverName, eggId = 1, nestId = 1) {
    try {
        const response = await fetch(`${PTERO_CONFIG.baseUrl}/application/servers`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({
                name: serverName,
                user: userId,
                nest: nestId,
                egg: eggId,
                docker_image: "ghcr.io/pterodactyl/yolks:java_17",
                startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}",
                limits: { memory: 2048, swap: 0, disk: 10000, io: 500, cpu: 100 },
                feature_limits: { databases: 0, allocations: 1, backups: 0 },
                environment: { SERVER_JARFILE: "server.jar", VANILLA_VERSION: "latest" },
                allocation: { default: 1 }
            })
        });
        if (!response.ok) throw new Error(`Creation Fault Code: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error("Failed to create server:", error);
    }
}

/**
 * Fetches CPU/RAM resource usage for a server via the Client API.
 */
async function getServerStatus(serverId) {
    try {
        const response = await fetch(`${PTERO_CONFIG.baseUrl}/client/servers/${serverId}/resources`, {
            method: 'GET',
            headers: getHeaders()
        });
        if (!response.ok) throw new Error(`Metrics capture failure.`);
        const data = await response.json();
        return data.attributes;
    } catch (error) {
        console.error("Status check failed:", error);
        return null;
    }
}

/**
 * Sends a power signal to a server (start | stop | restart | kill).
 */
async function sendPowerSignal(serverId, signal) {
    try {
        const response = await fetch(`${PTERO_CONFIG.baseUrl}/client/servers/${serverId}/power`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ signal })
        });
        return response.ok;
    } catch (error) {
        console.error(`Failed to send ${signal} signal:`, error);
        return false;
    }
}

/**
 * Updates the dashboard UI with live server metrics.
 */
function updateDashboardUI(serverName, currentRamBytes, maxRamMb, stateString) {
    const currentRamMb = (currentRamBytes / 1024 / 1024).toFixed(0);
    const usagePercent = Math.min(((currentRamMb / maxRamMb) * 100), 100).toFixed(1);

    document.getElementById("srv-name").innerText = serverName;
    document.getElementById("ram-text").innerText = `${currentRamMb}MB / ${maxRamMb}MB`;
    document.getElementById("ram-progress").style.width = `${usagePercent}%`;

    const badge = document.getElementById("status-badge");
    badge.innerText = stateString.toUpperCase();
    badge.className = `status-badge ${stateString === 'running' ? 'online' : 'offline'}`;
}
