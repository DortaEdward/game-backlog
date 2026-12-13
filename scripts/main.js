/*
import unformated from "./games.json" with {type: "json"}
import type { GameData, SteamApiResponse } from "./gameData.ts"
const games = unformated as SteamApiResponse[];
*/
const $ = document;
const backlogStatsContainer = document.querySelector(".backlog__stats__container");
const statCardData = [
    {
        count: 10,
        text: "Total Games"
    },
    {
        count: 2,
        text: "Playing Now"
    },
    {
        count: 4,
        text: "In Backlog"
    },
    {
        count: 243,
        text: "Hours To Clear"
    },
];
const statCard = (count, text) => {
    const newDiv = $.createElement("div");
    newDiv.classList = "backlog__stat__card";
    const newCount = $.createElement("span");
    newCount.classList = "backlog__stat__count";
    newCount.innerText = `${count}`;
    const newText = $.createElement("span");
    newText.classList = "backlog__stat__text";
    newText.innerText = text;
    newDiv.appendChild(newCount);
    newDiv.appendChild(newText);
    return newDiv;
};
const createStatCard = () => {
    statCardData.forEach(d => {
        backlogStatsContainer?.appendChild(statCard(d.count, d.text));
    });
};
createStatCard();
export {};
//# sourceMappingURL=main.js.map