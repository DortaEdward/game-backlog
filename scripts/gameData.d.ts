export interface GameData {
    id: string;
    name: string;
    gameCover: string | null;
    status: "active" | "inactive" | "complete";
}
export interface SteamApiResponse {
    "appid": number;
    "name": string;
    "playtime_forever": number;
    "img_icon_url": string;
    "has_community_visible_stats": boolean;
    "playtime_windows_forever": number;
    "playtime_mac_forever": number;
    "playtime_linux_forever": number;
    "playtime_deck_forever": number;
    "rtime_last_played": number;
    "content_descriptorids": number[];
    "playtime_disconnected": number;
}
//# sourceMappingURL=gameData.d.ts.map