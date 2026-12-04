import { ITagsMeta } from "@/ts/server/IServerMeta";
import { RewinsideMap as RewiMap, ReplaySource } from "./RewinsideMap";
import { Download as Dl } from "@/ts/server/ServerMap";

const Game: Array<string> = [
    "Lobby",
    "BedWars",
    "BridgeBuilders",
    "GetDown",
    "MLG Rush",
    "PixelGliders",
    "Revo",
    "Rush",
    "SurvivalGames",
    "TNTWars",
];

function rs(replay: string, date: string): ReplaySource {
    return { replay, date };
}

export const REWINSIDE_MAPS: Array<RewiMap> = [
    new RewiMap(
        Game[0], "Main Lobby - Big Castle",
        [
            new Dl("Main download (merged)", "main_lobby_big_castle/merged.zip"),
            new Dl("rewimc14.rewinside.tv.-1.8-208-1 (2015-08-14)", "main_lobby_big_castle/rewimc14.rewinside.tv.-1.8-208-1.zip"),
            new Dl("rewimc14.rewinside.tv.-1.8-208-5 (2015-08-14)", "main_lobby_big_castle/rewimc14.rewinside.tv.-1.8-208-5.zip"),
            new Dl("rewinside.tv-1.8-558-1 (2015-08-17)", "main_lobby_big_castle/rewinside.tv-1.8-558-1.zip"),
            new Dl("rewinside.tv-1.8-673-1 (2015-08-18)", "main_lobby_big_castle/rewinside.tv-1.8-673-1.zip"),
            new Dl("rewinside.tv-1.8-673-3 (2015-08-18)", "main_lobby_big_castle/rewinside.tv-1.8-673-3.zip"),
            new Dl("rewinside.tv-1.8-673-6 (2015-08-18)", "main_lobby_big_castle/rewinside.tv-1.8-673-6.zip"),
            new Dl("rewinside.tv-1.8-649-1 (2015-08-18)", "main_lobby_big_castle/rewinside.tv-1.8-649-1.zip"),
            new Dl("rewinside.tv-1.8-649-3 (2015-08-18)", "main_lobby_big_castle/rewinside.tv-1.8-649-3.zip"),
            new Dl("rewinside.tv-1.8-649-7 (2015-08-18)", "main_lobby_big_castle/rewinside.tv-1.8-649-7.zip"),
            new Dl("mc.rewinside.tv-1.8-956-1 (2015-08-25)", "main_lobby_big_castle/mc.rewinside.tv-1.8-956-1.zip"),
            new Dl("mc.rewinside.tv-1.8-956-4 (2015-08-25)", "main_lobby_big_castle/mc.rewinside.tv-1.8-956-4.zip"),
            new Dl("mc.rewinside.tv-1.8-956-7 (2015-08-25)", "main_lobby_big_castle/mc.rewinside.tv-1.8-956-7.zip"),
            new Dl("rewinside.tv-1.8-916-1 (2015-08-25)", "main_lobby_big_castle/rewinside.tv-1.8-916-1.zip"),
            new Dl("rewinside.tv-1.8-916-3 (2015-08-25)", "main_lobby_big_castle/rewinside.tv-1.8-916-3.zip"),
            new Dl("rewinside.tv-1.8-916-6 (2015-08-25)", "main_lobby_big_castle/rewinside.tv-1.8-916-6.zip"),
            new Dl("rewinside.tv-1.8-999-1 (2015-08-27)", "main_lobby_big_castle/rewinside.tv-1.8-999-1.zip"),
            new Dl("rewinside.tv-1.8-1063-1 (2015-08-29)", "main_lobby_big_castle/rewinside.tv-1.8-1063-1.zip"),
            new Dl("rewinside.tv-1.8-1063-5 (2015-08-29)", "main_lobby_big_castle/rewinside.tv-1.8-1063-5.zip"),
            new Dl("mc.rewinside.tv-1.8-1175-1 (2015-09-02)", "main_lobby_big_castle/mc.rewinside.tv-1.8-1175-1.zip"),
            new Dl("rewinside.tv-1.8-1180-1 (2015-09-02)", "main_lobby_big_castle/rewinside.tv-1.8-1180-1.zip"),
            new Dl("rewinside.tv-1.8-1180-5 (2015-09-02)", "main_lobby_big_castle/rewinside.tv-1.8-1180-5.zip"),
            new Dl("rewinside.tv-1.8-1349-1 (2015-09-13)", "main_lobby_big_castle/rewinside.tv-1.8-1349-1.zip"),
            new Dl("rewinside.tv-1.8-1349-4 (2015-09-13)", "main_lobby_big_castle/rewinside.tv-1.8-1349-4.zip"),
            new Dl("rewinside.tv-1.8-1349-7 (2015-09-13)", "main_lobby_big_castle/rewinside.tv-1.8-1349-7.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-2 (2015-09-23)", "main_lobby_big_castle/premium.rewinside.tv-1.8-1503-2.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-9 (2015-09-23)", "main_lobby_big_castle/premium.rewinside.tv-1.8-1503-9.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-15 (2015-09-23)", "main_lobby_big_castle/premium.rewinside.tv-1.8-1503-15.zip"),
            new Dl("premium.rewinside.tv-1.8-1505-6 (2015-09-25)", "main_lobby_big_castle/premium.rewinside.tv-1.8-1505-6.zip"),
            new Dl("rewinside.tv-1.8-1555-1 (2015-09-27)", "main_lobby_big_castle/rewinside.tv-1.8-1555-1.zip"),
            new Dl("rewinside.tv-1.8-1555-4 (2015-09-27)", "main_lobby_big_castle/rewinside.tv-1.8-1555-4.zip"),
            new Dl("rewinside.tv-1.8-1555-8 (2015-09-27)", "main_lobby_big_castle/rewinside.tv-1.8-1555-8.zip"),
            new Dl("rewinside.tv-1.8-1555-11 (2015-09-27)", "main_lobby_big_castle/rewinside.tv-1.8-1555-11.zip"),
            new Dl("rewinside.tv-1.8-1555-14 (2015-09-27)", "main_lobby_big_castle/rewinside.tv-1.8-1555-14.zip"),
            new Dl("rewinside.tv-1.8-1555-18 (2015-09-27)", "main_lobby_big_castle/rewinside.tv-1.8-1555-18.zip"),
            new Dl("rewinside.tv-1.8-1617-1 (2015-10-02)", "main_lobby_big_castle/rewinside.tv-1.8-1617-1.zip"),
            new Dl("rewinside.tv-1.8-1617-4 (2015-10-02)", "main_lobby_big_castle/rewinside.tv-1.8-1617-4.zip"),
            new Dl("rewinside.tv-1.8-1617-6 (2015-10-02)", "main_lobby_big_castle/rewinside.tv-1.8-1617-6.zip"),
            new Dl("rewinside.tv-1.8-1629-1 (2015-10-03)", "main_lobby_big_castle/rewinside.tv-1.8-1629-1.zip"),
            new Dl("rewinside.tv-1.8-2157-1 (2015-11-14)", "main_lobby_big_castle/rewinside.tv-1.8-2157-1.zip"),
            new Dl("rewinside.tv-1.8-2157-3 (2015-11-14)", "main_lobby_big_castle/rewinside.tv-1.8-2157-3.zip"),
            new Dl("rewinside.tv-1.8-2157-5 (2015-11-14)", "main_lobby_big_castle/rewinside.tv-1.8-2157-5.zip"),
            new Dl("rewinside.tv-1.8-2157-7 (2015-11-14)", "main_lobby_big_castle/rewinside.tv-1.8-2157-7.zip"),
            new Dl("rewinside.tv-1.8-2157-9 (2015-11-14)", "main_lobby_big_castle/rewinside.tv-1.8-2157-9.zip"),
            new Dl("rewinside.tv-1.8-2157-13 (2015-11-14)", "main_lobby_big_castle/rewinside.tv-1.8-2157-13.zip"),
            new Dl("rewinside.tv-1.8-2157-15 (2015-11-14)", "main_lobby_big_castle/rewinside.tv-1.8-2157-15.zip"),
            new Dl("rewinside.tv-1.8-2157-18 (2015-11-14)", "main_lobby_big_castle/rewinside.tv-1.8-2157-18.zip"),
            new Dl("rewinside.tv-1.8-2335-1 (2015-11-29)", "main_lobby_big_castle/rewinside.tv-1.8-2335-1.zip"),
            new Dl("rewinside.tv-1.8-2806-1 (2016-01-21)", "main_lobby_big_castle/rewinside.tv-1.8-2806-1.zip"),
            new Dl("rewinside.tv-1.8-2983-1 (2016-02-06)", "main_lobby_big_castle/rewinside.tv-1.8-2983-1.zip"),
            new Dl("rewinside.tv-1.8-2983-9 (2016-02-06)", "main_lobby_big_castle/rewinside.tv-1.8-2983-9.zip"),
            new Dl("rewinside.tv-1.8-3104-1 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3104-1.zip"),
            new Dl("rewinside.tv-1.8-3104-4 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3104-4.zip"),
            new Dl("rewinside.tv-1.8-3104-6 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3104-6.zip"),
            new Dl("rewinside.tv-1.8-3104-7 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3104-7.zip"),
            new Dl("rewinside.tv-1.8-3106-1 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3106-1.zip"),
            new Dl("rewinside.tv-1.8-3106-3 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3106-3.zip"),
            new Dl("rewinside.tv-1.8-3106-7 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3106-7.zip"),
            new Dl("rewinside.tv-1.8-3108-1 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3108-1.zip"),
            new Dl("rewinside.tv-1.8-3108-4 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3108-4.zip"),
            new Dl("rewinside.tv-1.8-3108-7 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3108-7.zip"),
            new Dl("rewinside.tv-1.8-3108-10 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3108-10.zip"),
            new Dl("rewinside.tv-1.8-3108-13 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3108-13.zip"),
            new Dl("rewinside.tv-1.8-3108-16 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3108-16.zip"),
            new Dl("rewinside.tv-1.8-3108-18 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3108-18.zip"),
            new Dl("rewinside.tv-1.8-3108-20 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3108-20.zip"),
            new Dl("rewinside.tv-1.8-3108-27 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3108-27.zip"),
            new Dl("rewinside.tv-1.8-3108-34 (2016-02-21)", "main_lobby_big_castle/rewinside.tv-1.8-3108-34.zip"),
            new Dl("rewinside.tv-1.8-3146-1 (2016-02-26)", "main_lobby_big_castle/rewinside.tv-1.8-3146-1.zip"),
            new Dl("rewinside.tv-1.8-3146-5 (2016-02-26)", "main_lobby_big_castle/rewinside.tv-1.8-3146-5.zip"),
            new Dl("rewinside.tv-1.8-3146-6 (2016-02-26)", "main_lobby_big_castle/rewinside.tv-1.8-3146-6.zip"),
            new Dl("rewinside.tv-1.8-3146-7 (2016-02-26)", "main_lobby_big_castle/rewinside.tv-1.8-3146-7.zip"),
            new Dl("rewinside.tv-1.8-3288-1 (2016-03-16)", "main_lobby_big_castle/rewinside.tv-1.8-3288-1.zip"),
            new Dl("rewinside.tv-1.8-3288-5 (2016-03-16)", "main_lobby_big_castle/rewinside.tv-1.8-3288-5.zip"),
            new Dl("mc.rewinside.tv-1.8-3575-1 (2016-04-22)", "main_lobby_big_castle/mc.rewinside.tv-1.8-3575-1.zip"),
            new Dl("mc.rewinside.tv-1.8-3575-6 (2016-04-22)", "main_lobby_big_castle/mc.rewinside.tv-1.8-3575-6.zip"),
        ],
        [
            rs("rewimc14.rewinside.tv.-1.8-208", "2015-08-14 07:39:00 UTC"),
            rs("rewinside.tv-1.8-558", "2015-08-17 15:58:49 UTC"),
            rs("rewinside.tv-1.8-673", "2015-08-18 16:58:48 UTC"),
            rs("rewinside.tv-1.8-649", "2015-08-18 22:48:35 UTC"),
            rs("mc.rewinside.tv-1.8-956", "2015-08-25 08:49:27 UTC"),
            rs("rewinside.tv-1.8-916", "2015-08-25 12:19:03 UTC"),
            rs("rewinside.tv-1.8-999", "2015-08-27 19:56:43 UTC"),
            rs("rewinside.tv-1.8-1063", "2015-08-29 13:58:00 UTC"),
            rs("mc.rewinside.tv-1.8-1175", "2015-09-02 12:32:49 UTC"),
            rs("rewinside.tv-1.8-1180", "2015-09-02 15:10:33 UTC"),
            rs("rewinside.tv-1.8-1349", "2015-09-13 09:58:02 UTC"),
            rs("premium.rewinside.tv-1.8-1503", "2015-09-23 13:31:50 UTC"),
            rs("premium.rewinside.tv-1.8-1505", "2015-09-25 20:43:30 UTC"),
            rs("rewinside.tv-1.8-1555", "2015-09-27 14:08:02 UTC"),
            rs("rewinside.tv-1.8-1617", "2015-10-02 15:05:33 UTC"),
            rs("rewinside.tv-1.8-1629", "2015-10-03 13:00:47 UTC"),
            rs("rewinside.tv-1.8-2157", "2015-11-14 12:46:46 UTC"),
            rs("rewinside.tv-1.8-2335", "2015-11-29 10:36:04 UTC"),
            rs("rewinside.tv-1.8-2806", "2016-01-21 14:53:04 UTC"),
            rs("rewinside.tv-1.8-2983", "2016-02-06 14:36:32 UTC"),
            rs("rewinside.tv-1.8-3104", "2016-02-21 12:37:46 UTC"),
            rs("rewinside.tv-1.8-3106", "2016-02-21 13:33:33 UTC"),
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
            rs("rewinside.tv-1.8-3146", "2016-02-26 18:28:47 UTC"),
            rs("rewinside.tv-1.8-3288", "2016-03-16 08:55:11 UTC"),
            rs("mc.rewinside.tv-1.8-3575", "2016-04-22 20:27:18 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Main Lobby - Big Castle Halloween",
        [
            new Dl("Main download (merged)", "main_lobby_big_castle_halloween/merged.zip"),
            new Dl("rewinside.tv-1.8-1933-1 (2015-10-24)", "main_lobby_big_castle_halloween/rewinside.tv-1.8-1933-1.zip"),
            new Dl("rewinside.tv-1.8-1933-9 (2015-10-24)", "main_lobby_big_castle_halloween/rewinside.tv-1.8-1933-9.zip"),
            new Dl("rewinside.tv-1.8-2156-1 (2015-10-25)", "main_lobby_big_castle_halloween/rewinside.tv-1.8-2156-1.zip"),
            new Dl("mc.rewinside.tv-1.8-2026-1 (2015-11-01)", "main_lobby_big_castle_halloween/mc.rewinside.tv-1.8-2026-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1933", "2015-10-24 18:02:07 UTC"),
            rs("rewinside.tv-1.8-2156", "2015-10-25 10:34:17 UTC"),
            rs("mc.rewinside.tv-1.8-2026", "2015-11-01 16:58:07 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Main Lobby - Big Castle Christmas",
        [
            new Dl("Main download (merged)", "main_lobby_big_castle_christmas/merged.zip"),
            new Dl("rewinside.tv-1.8-2654-1 (2016-01-01)", "main_lobby_big_castle_christmas/rewinside.tv-1.8-2654-1.zip"),
            new Dl("rewinside.tv-1.8-2654-2 (2016-01-01)", "main_lobby_big_castle_christmas/rewinside.tv-1.8-2654-2.zip"),
            new Dl("rewinside.tv-1.8-2654-7 (2016-01-01)", "main_lobby_big_castle_christmas/rewinside.tv-1.8-2654-7.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2654", "2016-01-01 19:53:16 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Main Lobby - Prismarine Castle Mushroom",
        [
            new Dl("Main download (merged)", "main_lobby_prismarine_castle_mushroom/merged.zip"),
            new Dl("rewinside.tv-1.8-3745-1 (2016-05-27)", "main_lobby_prismarine_castle_mushroom/rewinside.tv-1.8-3745-1.zip"),
            new Dl("rewinside.tv-1.8-4507-1 (2016-11-28)", "main_lobby_prismarine_castle_mushroom/rewinside.tv-1.8-4507-1.zip"),
            new Dl("rewinside.tv-1.8-4507-4 (2016-11-28)", "main_lobby_prismarine_castle_mushroom/rewinside.tv-1.8-4507-4.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3745", "2016-05-27 20:23:24 UTC"),
            rs("rewinside.tv-1.8-4507", "2016-11-28 19:38:21 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Main Lobby - Prismarine Dark Oak Halloween",
        [
            new Dl("Main download (merged)", "main_lobby_prismarine_dark_oak_halloween/merged.zip"),
            new Dl("rewinside.tv-1.8-4424-1 (2016-11-06)", "main_lobby_prismarine_dark_oak_halloween/rewinside.tv-1.8-4424-1.zip"),
            new Dl("rewinside.tv-1.8-4424-3 (2016-11-06)", "main_lobby_prismarine_dark_oak_halloween/rewinside.tv-1.8-4424-3.zip"),
            new Dl("rewinside.tv-1.8-4424-7 (2016-11-06)", "main_lobby_prismarine_dark_oak_halloween/rewinside.tv-1.8-4424-7.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4424", "2016-11-06 13:12:18 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Main Lobby - Christmas",
        [
            new Dl("Main download (merged)", "main_lobby_christmas/merged.zip"),
            new Dl("rewinside.tv-1.8.9-8583-1 (2017-12-29)", "main_lobby_christmas/rewinside.tv-1.8.9-8583-1.zip"),
            new Dl("rewinside.tv-1.8.9-8583-4 (2017-12-29)", "main_lobby_christmas/rewinside.tv-1.8.9-8583-4.zip"),
        ],
        [
            rs("rewinside.tv-1.8.9-8583", "2017-12-29 09:57:28 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Main Lobby - Mountain Village Water (Very Incomplete)",
        [
            new Dl("Main download (merged)", "main_lobby_mountain_village_water/merged.zip"),
            new Dl("rewinside.tv-1.8.9-10435-1 (2018-06-01)", "main_lobby_mountain_village_water/rewinside.tv-1.8.9-10435-1.zip"),
            new Dl("rewinside.tv-1.8.9-10435-5 (2018-06-01)", "main_lobby_mountain_village_water/rewinside.tv-1.8.9-10435-5.zip"),
            new Dl("rewinside.tv-1.8.9-10435-9 (2018-06-01)", "main_lobby_mountain_village_water/rewinside.tv-1.8.9-10435-9.zip"),
            new Dl("rewinside.tv-1.8.9-10435-13 (2018-06-01)", "main_lobby_mountain_village_water/rewinside.tv-1.8.9-10435-13.zip"),
            new Dl("rewinside.tv-1.8.9-11288-1 (2018-09-23)", "main_lobby_mountain_village_water/rewinside.tv-1.8.9-11288-1.zip"),
            new Dl("rewinside.tv-1.8.9-11288-3 (2018-09-23)", "main_lobby_mountain_village_water/rewinside.tv-1.8.9-11288-3.zip"),
        ],
        [
            rs("rewinside.tv-1.8.9-10435", "2018-06-01 18:59:40 UTC"),
            rs("rewinside.tv-1.8.9-11288", "2018-09-23 10:04:35 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Lobby? - Dragon Sakura (Very Incomplete)",
        [
            new Dl("Main download (merged)", "lobby_dragon_sakura/merged.zip"),
            new Dl("rewinside.tv-1.8-3730-1 (2016-05-24)", "lobby_dragon_sakura/rewinside.tv-1.8-3730-1.zip"),
            new Dl("rewinside.tv-1.8-3730-4 (2016-05-24)", "lobby_dragon_sakura/rewinside.tv-1.8-3730-4.zip"),
            new Dl("rewinside.tv-1.8-3730-7 (2016-05-24)", "lobby_dragon_sakura/rewinside.tv-1.8-3730-7.zip"),
            new Dl("rewinside.tv-1.8-3730-9 (2016-05-24)", "lobby_dragon_sakura/rewinside.tv-1.8-3730-9.zip"),
            new Dl("rewinside.tv-1.8-3730-12 (2016-05-24)", "lobby_dragon_sakura/rewinside.tv-1.8-3730-12.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3730", "2016-05-24 17:45:29 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Lobby? - Dragon Sakura Christmas (Very Incomplete)",
        [
            new Dl("Main download (merged)", "lobby_dragon_sakura_christmas/merged.zip"),
            new Dl("rewinside.tv-1.11-4686-1 (2017-01-01)", "lobby_dragon_sakura_christmas/rewinside.tv-1.11-4686-1.zip"),
            new Dl("rewinside.tv-1.11-4686-5 (2017-01-01)", "lobby_dragon_sakura_christmas/rewinside.tv-1.11-4686-5.zip"),
            new Dl("rewinside.tv-1.8-4881-1 (2017-01-28)", "lobby_dragon_sakura_christmas/rewinside.tv-1.8-4881-1.zip"),
        ],
        [
            rs("rewinside.tv-1.11-4686", "2017-01-01 19:50:33 UTC"),
            rs("rewinside.tv-1.8-4881", "2017-01-28 18:35:38 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Lobby? - Copper Chinese Dragon (Very Incomplete)",
        [
            new Dl("Main download (merged)", "lobby_copper_chinese_dragon/merged.zip"),
            new Dl("rewinside.tv-1.11.2-5429-1 (2017-07-02)", "lobby_copper_chinese_dragon/rewinside.tv-1.11.2-5429-1.zip"),
            new Dl("rewinside.tv-1.11.2-5429-4 (2017-07-02)", "lobby_copper_chinese_dragon/rewinside.tv-1.11.2-5429-4.zip"),
            new Dl("rewinside.de-1.8.9-6540-1 (2017-09-02)", "lobby_copper_chinese_dragon/rewinside.de-1.8.9-6540-1.zip"),
            new Dl("rewinside.de-1.8.9-6540-5 (2017-09-02)", "lobby_copper_chinese_dragon/rewinside.de-1.8.9-6540-5.zip"),
        ],
        [
            rs("rewinside.tv-1.11.2-5429", "2017-07-02 12:49:49 UTC"),
            rs("rewinside.de-1.8.9-6540", "2017-09-02 11:24:19 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Main Lobby - Mountain 10 (Incomplete)",
        [
            new Dl("Main download (merged)", "main_lobby_mountain_10/merged.zip"),
            new Dl("Rewinside.tv-1.8.9-12120-1 (2019-02-20)", "main_lobby_mountain_10/rewinside.tv-1.8.9-12120-1.zip"),
            new Dl("Rewinside.tv-1.8.9-12120-3 (2019-02-20)", "main_lobby_mountain_10/rewinside.tv-1.8.9-12120-3.zip"),
            new Dl("rewinside.tv-1.8.9-12968-1 (2019-07-02)", "main_lobby_mountain_10/rewinside.tv-1.8.9-12968-1.zip"),
        ],
        [
            rs("Rewinside.tv-1.8.9-12120", "2019-02-20 14:37:30 UTC"),
            rs("rewinside.tv-1.8.9-12968", "2019-07-02 06:44:33 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Lobby Christmas? (Very Incomplete)",
        [
            new Dl("rewinside.tv-1.8-4706-1 (2017-01-05)", "lobby_christmas_unmerged/rewinside.tv-1.8-4706-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4706", "2017-01-05 08:38:36 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[0], "Lobby Waterfall (Very Incomplete)",
        [
            new Dl("rewinside.tv-1.8.9-9193-1 (2018-02-06)", "lobby_waterfall/rewinside.tv-1.8.9-9193-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8.9-9193", "2018-02-06 06:19:33 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[0], "BedWars Spawn (8 Teams)",
        [
            new Dl("Main download (merged)", "bedwars_spawn_8_teams/merged.zip"),
            new Dl("mc.rewinside.tv-1.8-1175-2 (2015-09-02)", "bedwars_spawn_8_teams/mc.rewinside.tv-1.8-1175-2.zip"),
            new Dl("rewinside.tv-1.8-2157-2 (2015-11-14)", "bedwars_spawn_8_teams/rewinside.tv-1.8-2157-2.zip"),
            new Dl("rewinside.tv-1.8-2157-4 (2015-11-14)", "bedwars_spawn_8_teams/rewinside.tv-1.8-2157-4.zip"),
            new Dl("rewinside.tv-1.8-2157-6 (2015-11-14)", "bedwars_spawn_8_teams/rewinside.tv-1.8-2157-6.zip"),
            new Dl("rewinside.tv-1.8-2157-8 (2015-11-14)", "bedwars_spawn_8_teams/rewinside.tv-1.8-2157-8.zip"),
            new Dl("rewinside.tv-1.8-2157-10 (2015-11-14)", "bedwars_spawn_8_teams/rewinside.tv-1.8-2157-10.zip"),
            new Dl("rewinside.tv-1.8-2157-12 (2015-11-14)", "bedwars_spawn_8_teams/rewinside.tv-1.8-2157-12.zip"),
            new Dl("rewinside.tv-1.8-2157-14 (2015-11-14)", "bedwars_spawn_8_teams/rewinside.tv-1.8-2157-14.zip"),
            new Dl("rewinside.tv-1.8-2157-16 (2015-11-14)", "bedwars_spawn_8_teams/rewinside.tv-1.8-2157-16.zip"),
            new Dl("rewinside.tv-1.8-3106-2 (2016-02-21)", "bedwars_spawn_8_teams/rewinside.tv-1.8-3106-2.zip"),
            new Dl("rewinside.tv-1.8-3106-4 (2016-02-21)", "bedwars_spawn_8_teams/rewinside.tv-1.8-3106-4.zip"),
            new Dl("rewinside.tv-1.8-3106-6 (2016-02-21)", "bedwars_spawn_8_teams/rewinside.tv-1.8-3106-6.zip"),
            new Dl("rewinside.tv-1.8-3106-8 (2016-02-21)", "bedwars_spawn_8_teams/rewinside.tv-1.8-3106-8.zip"),
            new Dl("rewinside.tv-1.8-3288-2 (2016-03-16)", "bedwars_spawn_8_teams/rewinside.tv-1.8-3288-2.zip"),
            new Dl("rewinside.tv-1.8-3288-4 (2016-03-16)", "bedwars_spawn_8_teams/rewinside.tv-1.8-3288-4.zip"),
            new Dl("rewinside.tv-1.8-3730-2 (2016-05-24)", "bedwars_spawn_8_teams/rewinside.tv-1.8-3730-2.zip"),
            new Dl("rewinside.tv-1.8-3730-5 (2016-05-24)", "bedwars_spawn_8_teams/rewinside.tv-1.8-3730-5.zip"),
            new Dl("rewinside.tv-1.8-3730-8 (2016-05-24)", "bedwars_spawn_8_teams/rewinside.tv-1.8-3730-8.zip"),
            new Dl("rewinside.tv-1.8-3730-10 (2016-05-24)", "bedwars_spawn_8_teams/rewinside.tv-1.8-3730-10.zip"),
        ],
        [
            rs("mc.rewinside.tv-1.8-1175", "2015-09-02 12:32:49 UTC"),
            rs("rewinside.tv-1.8-2157", "2015-11-14 12:46:46 UTC"),
            rs("rewinside.tv-1.8-3106", "2016-02-21 13:33:33 UTC"),
            rs("rewinside.tv-1.8-3288", "2016-03-16 08:55:11 UTC"),
            rs("rewinside.tv-1.8-3730", "2016-05-24 17:45:29 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "BedWars Spawn (4 Teams)",
        [
            new Dl("Main download (merged)", "bedwars_spawn_4_teams/merged.zip"),
            new Dl("rewinside.tv-1.8-673-4 (2015-08-18)", "bedwars_spawn_4_teams/rewinside.tv-1.8-673-4.zip"),
            new Dl("rewinside.tv-1.8-649-2 (2015-08-18)", "bedwars_spawn_4_teams/rewinside.tv-1.8-649-2.zip"),
            new Dl("rewinside.tv-1.8-649-4 (2015-08-18)", "bedwars_spawn_4_teams/rewinside.tv-1.8-649-4.zip"),
            new Dl("rewinside.tv-1.8-649-6 (2015-08-18)", "bedwars_spawn_4_teams/rewinside.tv-1.8-649-6.zip"),
            new Dl("rewinside.tv-1.8-1629-2 (2015-10-03)", "bedwars_spawn_4_teams/rewinside.tv-1.8-1629-2.zip"),
            new Dl("rewinside.tv-1.8-3104-2 (2016-02-21)", "bedwars_spawn_4_teams/rewinside.tv-1.8-3104-2.zip"),
            new Dl("rewinside.tv-1.8-3745-2 (2016-05-27)", "bedwars_spawn_4_teams/rewinside.tv-1.8-3745-2.zip"),
            new Dl("rewinside.tv-1.8-3745-4 (2016-05-27)", "bedwars_spawn_4_teams/rewinside.tv-1.8-3745-4.zip"),
        ],
        [
            rs("rewinside.tv-1.8-673", "2015-08-18 16:58:48 UTC"),
            rs("rewinside.tv-1.8-649", "2015-08-18 22:48:35 UTC"),
            rs("rewinside.tv-1.8-1629", "2015-10-03 13:00:47 UTC"),
            rs("rewinside.tv-1.8-3104", "2016-02-21 12:37:46 UTC"),
            rs("rewinside.tv-1.8-3745", "2016-05-27 20:23:24 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "BedWars Spawn (8 Players, Old? v1)",
        [
            new Dl("Main download (merged)", "bedwars_spawn_8_players_old_v1/merged.zip"),
            new Dl("rewinside.de-1.8.9-6540-2 (2017-09-02)", "bedwars_spawn_8_players_old_v1/rewinside.de-1.8.9-6540-2.zip"),
            new Dl("rewinside.de-1.8.9-6540-4 (2017-09-02)", "bedwars_spawn_8_players_old_v1/rewinside.de-1.8.9-6540-4.zip"),
        ],
        [
            rs("rewinside.de-1.8.9-6540", "2017-09-02 11:24:19 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "BedWars Spawn (8 Players, Old? v2)",
        [
            new Dl("Main download (merged)", "bedwars_spawn_8_players_old_v2/merged.zip"),
            new Dl("rewinside.tv-1.11.2-5429-2 (2017-07-02)", "bedwars_spawn_8_players_old_v2/rewinside.tv-1.11.2-5429-2.zip"),
            new Dl("rewinside.tv-1.8.9-8583-2 (2017-12-29)", "bedwars_spawn_8_players_old_v2/rewinside.tv-1.8.9-8583-2.zip"),
        ],
        [
            rs("rewinside.tv-1.11.2-5429", "2017-07-02 12:49:49 UTC"),
            rs("rewinside.tv-1.8.9-8583", "2017-12-29 09:57:28 UTC"),
        ],
        true,
        "Very similar to BedWars Spawn (8 Players, Old? v1)."
    ),
    new RewiMap(
        Game[0], "BedWars Spawn (8 Teams Halloween)",
        [
            new Dl("mc.rewinside.tv-1.8-2026-2 (2015-11-01)", "bedwars_spawn_8_teams_halloween/mc.rewinside.tv-1.8-2026-2.zip"),
        ],
        [
            rs("mc.rewinside.tv-1.8-2026", "2015-11-01 16:58:07 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[0], "BridgeBuilders Spawn",
        [
            new Dl("Main download (merged)", "bridgebuilders_spawn/merged.zip"),
            new Dl("rewinside.tv-1.8-4424-2 (2016-11-06)", "bridgebuilders_spawn/rewinside.tv-1.8-4424-2.zip"),
            new Dl("rewinside.tv-1.8-4424-4 (2016-11-06)", "bridgebuilders_spawn/rewinside.tv-1.8-4424-4.zip"),
            new Dl("rewinside.tv-1.8-4424-6 (2016-11-06)", "bridgebuilders_spawn/rewinside.tv-1.8-4424-6.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4424", "2016-11-06 13:12:18 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "GetDown Spawn",
        [
            new Dl("Main download (merged)", "getdown_spawn/merged.zip"),
            new Dl("rewinside.tv-1.8.9-9193-2 (2018-02-06)", "getdown_spawn/rewinside.tv-1.8.9-9193-2.zip"),
            new Dl("rewinside.tv-1.8-10351-4 (2018-05-26)", "getdown_spawn/rewinside.tv-1.8-10351-4.zip"),
        ],
        [
            rs("rewinside.tv-1.8.9-9193", "2018-02-06 06:19:33 UTC"),
            rs("rewinside.tv-1.8-10351", "2018-05-26 09:39:50 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "GetDown Spawn Halloween",
        [
            new Dl("Main download (merged)", "getdown_spawn_halloween/merged.zip"),
            new Dl("rewinside.tv-1.8-1933-2 (2015-10-24)", "getdown_spawn_halloween/rewinside.tv-1.8-1933-2.zip"),
            new Dl("rewinside.tv-1.8-1933-6 (2015-10-24)", "getdown_spawn_halloween/rewinside.tv-1.8-1933-6.zip"),
            new Dl("rewinside.tv-1.8-1933-8 (2015-10-24)", "getdown_spawn_halloween/rewinside.tv-1.8-1933-8.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1933", "2015-10-24 18:02:07 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "GetDown Spawn Christmas",
        [
            new Dl("Main download (merged)", "getdown_spawn_christmas/merged.zip"),
            new Dl("rewinside.tv-1.8-4706-2 (2017-01-05)", "getdown_spawn_christmas/rewinside.tv-1.8-4706-2.zip"),
            new Dl("rewinside.tv-1.8-4706-6 (2017-01-05)", "getdown_spawn_christmas/rewinside.tv-1.8-4706-6.zip"),
            new Dl("rewinside.tv-1.8-4881-2 (2017-01-28)", "getdown_spawn_christmas/rewinside.tv-1.8-4881-2.zip"),
            new Dl("rewinside.tv-1.8-4881-6 (2017-01-28)", "getdown_spawn_christmas/rewinside.tv-1.8-4881-6.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4706", "2017-01-05 08:38:36 UTC"),
            rs("rewinside.tv-1.8-4881", "2017-01-28 18:35:38 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "MLGRush Spawn (2 Teams)",
        [
            new Dl("Main download (merged)", "mlgrush_spawn_2_teams/merged.zip"),
            new Dl("rewinside.tv-1.8.9-10435-2 (2018-06-01)", "mlgrush_spawn_2_teams/rewinside.tv-1.8.9-10435-2.zip"),
            new Dl("rewinside.tv-1.8.9-10435-4 (2018-06-01)", "mlgrush_spawn_2_teams/rewinside.tv-1.8.9-10435-4.zip"),
            new Dl("rewinside.tv-1.8.9-10435-6 (2018-06-01)", "mlgrush_spawn_2_teams/rewinside.tv-1.8.9-10435-6.zip"),
            new Dl("rewinside.tv-1.8.9-10435-8 (2018-06-01)", "mlgrush_spawn_2_teams/rewinside.tv-1.8.9-10435-8.zip"),
            new Dl("rewinside.tv-1.8.9-10435-10 (2018-06-01)", "mlgrush_spawn_2_teams/rewinside.tv-1.8.9-10435-10.zip"),
            new Dl("rewinside.tv-1.8.9-10435-12 (2018-06-01)", "mlgrush_spawn_2_teams/rewinside.tv-1.8.9-10435-12.zip"),
        ],
        [
            rs("rewinside.tv-1.8.9-10435", "2018-06-01 18:59:40 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "PixelGliders Spawn",
        [
            new Dl("Main download (merged)", "pixelgliders_spawn/merged.zip"),
            new Dl("rewinside.tv-1.11-4686-2 (2017-01-01)", "pixelgliders_spawn/rewinside.tv-1.11-4686-2.zip"),
            new Dl("rewinside.tv-1.11-4686-4 (2017-01-01)", "pixelgliders_spawn/rewinside.tv-1.11-4686-4.zip"),
        ],
        [
            rs("rewinside.tv-1.11-4686", "2017-01-01 19:50:33 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Revo Spawn",
        [
            new Dl("Main download (merged)", "revo_spawn/merged.zip"),
            new Dl("rewinside.tv-1.8-1349-2 (2015-09-13)", "revo_spawn/rewinside.tv-1.8-1349-2.zip"),
            new Dl("rewinside.tv-1.8-1349-5 (2015-09-13)", "revo_spawn/rewinside.tv-1.8-1349-5.zip"),
            new Dl("rewinside.tv-1.8-2335-2 (2015-11-29)", "revo_spawn/rewinside.tv-1.8-2335-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1349", "2015-09-13 09:58:02 UTC"),
            rs("rewinside.tv-1.8-2335", "2015-11-29 10:36:04 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Revo Spawn (Unmerged)",
        [
            new Dl("rewinside.tv-1.8-4507-2 (2016-11-28)", "revo_spawn_unmerged/rewinside.tv-1.8-4507-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4507", "2016-11-28 19:38:21 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[0], "Rush Spawn",
        [
            new Dl("Main download (merged)", "rush_spawn/merged.zip"),
            new Dl("Rewinside.tv-1.8.9-12120-2 (2019-02-20)", "rush_spawn/rewinside.tv-1.8.9-12120-2.zip"),
            new Dl("Rewinside.tv-1.8.9-12120-4 (2019-02-20)", "rush_spawn/rewinside.tv-1.8.9-12120-4.zip"),
        ],
        [
            rs("Rewinside.tv-1.8.9-12120", "2019-02-20 14:37:30 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "Rush Spawn (Blue Pepsi?)",
        [
            new Dl("Main download (merged)", "rush_spawn_blue_pepsi/merged.zip"),
            new Dl("rewinside.tv-1.8-2654-3 (2016-01-01)", "rush_spawn_blue_pepsi/rewinside.tv-1.8-2654-3.zip"),
            new Dl("rewinside.tv-1.8-2654-6 (2016-01-01)", "rush_spawn_blue_pepsi/rewinside.tv-1.8-2654-6.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2654", "2016-01-01 19:53:16 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "SurvivalGames Spawn",
        [
            new Dl("Main download (merged)", "survivalgames_spawn/merged.zip"),
            new Dl("rewimc14.rewinside.tv.-1.8-208-2 (2015-08-14)", "survivalgames_spawn/rewimc14.rewinside.tv.-1.8-208-2.zip"),
            new Dl("mc.rewinside.tv-1.8-956-2 (2015-08-25)", "survivalgames_spawn/mc.rewinside.tv-1.8-956-2.zip"),
            new Dl("mc.rewinside.tv-1.8-956-5 (2015-08-25)", "survivalgames_spawn/mc.rewinside.tv-1.8-956-5.zip"),
            new Dl("mc.rewinside.tv-1.8-956-8 (2015-08-25)", "survivalgames_spawn/mc.rewinside.tv-1.8-956-8.zip"),
            new Dl("rewinside.tv-1.8-916-2 (2015-08-25)", "survivalgames_spawn/rewinside.tv-1.8-916-2.zip"),
            new Dl("rewinside.tv-1.8-916-4 (2015-08-25)", "survivalgames_spawn/rewinside.tv-1.8-916-4.zip"),
            new Dl("rewinside.tv-1.8-999-2 (2015-08-27)", "survivalgames_spawn/rewinside.tv-1.8-999-2.zip"),
            new Dl("rewinside.tv-1.8-1063-2 (2015-08-29)", "survivalgames_spawn/rewinside.tv-1.8-1063-2.zip"),
            new Dl("rewinside.tv-1.8-1180-2 (2015-09-02)", "survivalgames_spawn/rewinside.tv-1.8-1180-2.zip"),
            new Dl("rewinside.tv-1.8-1555-2 (2015-09-27)", "survivalgames_spawn/rewinside.tv-1.8-1555-2.zip"),
            new Dl("rewinside.tv-1.8-1555-5 (2015-09-27)", "survivalgames_spawn/rewinside.tv-1.8-1555-5.zip"),
            new Dl("rewinside.tv-1.8-1555-9 (2015-09-27)", "survivalgames_spawn/rewinside.tv-1.8-1555-9.zip"),
            new Dl("rewinside.tv-1.8-1555-12 (2015-09-27)", "survivalgames_spawn/rewinside.tv-1.8-1555-12.zip"),
            new Dl("rewinside.tv-1.8-1555-15 (2015-09-27)", "survivalgames_spawn/rewinside.tv-1.8-1555-15.zip"),
            new Dl("rewinside.tv-1.8-1617-2 (2015-10-02)", "survivalgames_spawn/rewinside.tv-1.8-1617-2.zip"),
            new Dl("rewinside.tv-1.8-1617-5 (2015-10-02)", "survivalgames_spawn/rewinside.tv-1.8-1617-5.zip"),
            new Dl("rewinside.tv-1.8-3108-2 (2016-02-21)", "survivalgames_spawn/rewinside.tv-1.8-3108-2.zip"),
            new Dl("rewinside.tv-1.8-3108-5 (2016-02-21)", "survivalgames_spawn/rewinside.tv-1.8-3108-5.zip"),
            new Dl("rewinside.tv-1.8-3108-8 (2016-02-21)", "survivalgames_spawn/rewinside.tv-1.8-3108-8.zip"),
            new Dl("rewinside.tv-1.8-3108-11 (2016-02-21)", "survivalgames_spawn/rewinside.tv-1.8-3108-11.zip"),
            new Dl("rewinside.tv-1.8-3108-14 (2016-02-21)", "survivalgames_spawn/rewinside.tv-1.8-3108-14.zip"),
            new Dl("rewinside.tv-1.8-3108-17 (2016-02-21)", "survivalgames_spawn/rewinside.tv-1.8-3108-17.zip"),
            new Dl("rewinside.tv-1.8-3146-2 (2016-02-26)", "survivalgames_spawn/rewinside.tv-1.8-3146-2.zip"),
            new Dl("rewinside.tv-1.8-3146-8 (2016-02-26)", "survivalgames_spawn/rewinside.tv-1.8-3146-8.zip"),
        ],
        [
            rs("rewimc14.rewinside.tv.-1.8-208", "2015-08-14 07:39:00 UTC"),
            rs("mc.rewinside.tv-1.8-956", "2015-08-25 08:49:27 UTC"),
            rs("rewinside.tv-1.8-916", "2015-08-25 12:19:03 UTC"),
            rs("rewinside.tv-1.8-999", "2015-08-27 19:56:43 UTC"),
            rs("rewinside.tv-1.8-1063", "2015-08-29 13:58:00 UTC"),
            rs("rewinside.tv-1.8-1180", "2015-09-02 15:10:33 UTC"),
            rs("rewinside.tv-1.8-1555", "2015-09-27 14:08:02 UTC"),
            rs("rewinside.tv-1.8-1617", "2015-10-02 15:05:33 UTC"),
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
            rs("rewinside.tv-1.8-3146", "2016-02-26 18:28:47 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[0], "SurvivalGames Spawn Halloween",
        [
            new Dl("rewinside.tv-1.8-2156-2 (2015-10-25)", "survivalgames_spawn_halloween/rewinside.tv-1.8-2156-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2156", "2015-10-25 10:34:17 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[0], "TNTWars Spawn",
        [
            new Dl("rewinside.tv-1.8.9-12968-2 (2019-07-02)", "tntwars_spawn/rewinside.tv-1.8.9-12968-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8.9-12968", "2019-07-02 06:44:33 UTC"),
        ],
        false
    ),

    new RewiMap(
        Game[1], "Stone (?)",
        [
            new Dl("Main download (merged)", "stone/merged.zip"),
            new Dl("rewinside.tv-1.8-2996-1 (2016-02-07)", "stone/rewinside.tv-1.8-2996-1.zip"),
            new Dl("rewinside.tv-1.8-8164-1 (2017-11-29)", "stone/rewinside.tv-1.8-8164-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2996", "2016-02-07 20:02:04 UTC"),
            rs("rewinside.tv-1.8-8164", "2017-11-29 19:11:33 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[1], "4 Teams - Heaven (?)",
        [
            new Dl("Main download (merged)", "4_teams_heaven/merged.zip"),
            new Dl("rewinside.tv-1.8-3672-1 (2016-05-07)", "4_teams_heaven/rewinside.tv-1.8-3672-1.zip"),
            new Dl("rewinside.tv-1.8-8831-1 (2018-01-14)", "4_teams_heaven/rewinside.tv-1.8-8831-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3672", "2016-05-07 19:53:11 UTC"),
            rs("rewinside.tv-1.8-8831", "2018-01-14 16:47:01 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[1], "Camping",
        [
            new Dl("mc.rewinside.tv-1.8-1175-3 (2015-09-02)", "camping/mc.rewinside.tv-1.8-1175-3.zip"),
            new Dl("rewinside.tv-1.8-2157-17 (2015-11-14)", "camping/rewinside.tv-1.8-2157-17.zip"),
        ],
        [
            rs("mc.rewinside.tv-1.8-1175", "2015-09-02 12:32:49 UTC"),
            rs("rewinside.tv-1.8-2157", "2015-11-14 12:46:46 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Western",
        [
            new Dl("mc.rewinside.tv-1.8-2026-3 (2015-11-01)", "western/mc.rewinside.tv-1.8-2026-3.zip"),
        ],
        [
            rs("mc.rewinside.tv-1.8-2026", "2015-11-01 16:58:07 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Crumble",
        [
            new Dl("rewinside.tv-1.11.2-5429-3 (2017-07-02)", "crumble/rewinside.tv-1.11.2-5429-3.zip"),
        ],
        [
            rs("rewinside.tv-1.11.2-5429", "2017-07-02 12:49:49 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Donut v1",
        [
            new Dl("rewinside.tv-1.8-3106-9 (2016-02-21)", "donut_v1/rewinside.tv-1.8-3106-9.zip"),
            new Dl("rewinside.tv-1.8-3288-3 (2016-03-16)", "donut_v1/rewinside.tv-1.8-3288-3.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3106", "2016-02-21 13:33:33 UTC"),
            rs("rewinside.tv-1.8-3288", "2016-03-16 08:55:11 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Donut v2",
        [
            new Dl("rewinside.tv-1.8-9425-1 (2018-02-24)", "donut_v2/rewinside.tv-1.8-9425-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-9425", "2018-02-24 20:47:28 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Elysium",
        [
            new Dl("rewinside.tv-1.8-673-5 (2015-08-18)", "elysium/rewinside.tv-1.8-673-5.zip"),
        ],
        [
            rs("rewinside.tv-1.8-673", "2015-08-18 16:58:48 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Miniland",
        [
            new Dl("rewinside.de-1.8.9-6540-3 (2017-09-02)", "miniland/rewinside.de-1.8.9-6540-3.zip"),
        ],
        [
            rs("rewinside.de-1.8.9-6540", "2017-09-02 11:24:19 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Mushroom",
        [
            new Dl("rewinside.tv-1.8-2971-1 (2016-02-05)", "mushroom/rewinside.tv-1.8-2971-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2971", "2016-02-05 21:38:59 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Pixel",
        [
            new Dl("rewinside.tv-1.8-6804-1 (2017-09-16)", "pixel/rewinside.tv-1.8-6804-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-6804", "2017-09-16 08:47:43 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Platzangst",
        [
            new Dl("rewinside.tv-1.8-2157-11 (2015-11-14)", "platzangst/rewinside.tv-1.8-2157-11.zip"),
            new Dl("rewinside.tv-1.8-3447-1 (2016-03-31)", "platzangst/rewinside.tv-1.8-3447-1.zip"),
            new Dl("rewinside.tv-1.8-3730-6 (2016-05-24)", "platzangst/rewinside.tv-1.8-3730-6.zip"),
            new Dl("rewinside.tv-1.8-3730-11 (2016-05-24)", "platzangst/rewinside.tv-1.8-3730-11.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2157", "2015-11-14 12:46:46 UTC"),
            rs("rewinside.tv-1.8-3447", "2016-03-31 15:30:46 UTC"),
            rs("rewinside.tv-1.8-3730", "2016-05-24 17:45:29 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Pokémon",
        [
            new Dl("rewinside.tv-1.8-6021-1 (2017-08-05)", "pokemon/rewinside.tv-1.8-6021-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-6021", "2017-08-05 21:16:10 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Tartaros",
        [
            new Dl("rewinside.tv-1.8-3745-3 (2016-05-27)", "tartaros/rewinside.tv-1.8-3745-3.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3745", "2016-05-27 20:23:24 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Totoroworld",
        [
            new Dl("rewinside.tv-1.8-1629-3 (2015-10-03)", "totoroworld/rewinside.tv-1.8-1629-3.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1629", "2015-10-03 13:00:47 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Ufo",
        [
            new Dl("rewinside.tv-1.8-2985-1 (2016-02-06)", "ufo/rewinside.tv-1.8-2985-1.zip"),
            new Dl("rewinside.tv-1.8-3106-5 (2016-02-21)", "ufo/rewinside.tv-1.8-3106-5.zip"),
            new Dl("rewinside.tv-1.8-3730-3 (2016-05-24)", "ufo/rewinside.tv-1.8-3730-3.zip"),
            new Dl("rewinside.tv-1.8-6800-1 (2017-09-17)", "ufo/rewinside.tv-1.8-6800-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2985", "2016-02-06 21:54:14 UTC"),
            rs("rewinside.tv-1.8-3106", "2016-02-21 13:33:33 UTC"),
            rs("rewinside.tv-1.8-3730", "2016-05-24 17:45:29 UTC"),
            rs("rewinside.tv-1.8-6800", "2017-09-17 15:26:58 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Windmills",
        [
            new Dl("rewinside.tv-1.8-649-5 (2015-08-18)", "windmills/rewinside.tv-1.8-649-5.zip"),
        ],
        [
            rs("rewinside.tv-1.8-649", "2015-08-18 22:48:35 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "4 Player Houses (?)",
        [
            new Dl("rewinside.tv-1.8-673-2 (2015-08-18)", "4_player_houses/rewinside.tv-1.8-673-2.zip"),
            new Dl("rewinside.tv-1.8-3101-1 (2016-02-21)", "4_player_houses/rewinside.tv-1.8-3101-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-673", "2015-08-18 16:58:48 UTC"),
            rs("rewinside.tv-1.8-3101", "2016-02-21 08:36:17 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "4 Teams - Rainbow (?)",
        [
            new Dl("rewinside.tv-1.8-3709-1 (2016-05-17)", "4_teams_rainbow/rewinside.tv-1.8-3709-1.zip"),
            new Dl("rewinside.tv-1.8.9-8583-3 (2017-12-29)", "4_teams_rainbow/rewinside.tv-1.8.9-8583-3.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3709", "2016-05-17 13:38:40 UTC"),
            rs("rewinside.tv-1.8.9-8583", "2017-12-29 09:57:28 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "4 Teams - Dragon Sakura (?)",
        [
            new Dl("rewinside.tv-1.8-4100-1 (2016-08-03)", "4_teams_dragon_sakura/rewinside.tv-1.8-4100-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4100", "2016-08-03 18:50:15 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "4 Teams - Mushroom House (?)",
        [
            new Dl("rewinside.tv-1.8-3713-1 (2016-05-19)", "4_teams_mushroom_house/rewinside.tv-1.8-3713-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3713", "2016-05-19 21:33:19 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "4 Teams - Pirate (?)",
        [
            new Dl("rewinside.tv-1.8-4020-1 (2016-07-16)", "4_teams_pirate/rewinside.tv-1.8-4020-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4020", "2016-07-16 10:40:37 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "4 Teams - Turtle (?)",
        [
            new Dl("rewinside.tv-1.8-4103-1 (2016-08-04)", "4_teams_turtle/rewinside.tv-1.8-4103-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4103", "2016-08-04 07:07:45 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "4 Teams - Simple Grass Stone",
        [
            new Dl("rewinside.tv-1.8.9-11288-2 (2018-09-23)", "4_teams_simple_grass_stone/rewinside.tv-1.8.9-11288-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8.9-11288", "2018-09-23 10:04:35 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "8 Players - Red Sand Huts (?)",
        [
            new Dl("rewinside.tv-1.8-3574-1 (2016-04-22)", "8_players_red_sand_huts/rewinside.tv-1.8-3574-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3574", "2016-04-22 14:54:25 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "8 Teams - Flags (?)",
        [
            new Dl("rewinside.tv-1.8-4391-1 (2016-10-27)", "8_teams_flags/rewinside.tv-1.8-4391-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4391", "2016-10-27 15:02:29 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "8 Teams - Pine Trees Tents (?)",
        [
            new Dl("rewinside.tv-1.8-3734-1 (2016-05-22)", "8_teams_pine_trees_tents/rewinside.tv-1.8-3734-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3734", "2016-05-22 17:43:15 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Dinosaur (?)",
        [
            new Dl("rewinside.tv-1.8-3104-3 (2016-02-21)", "dinosaur/rewinside.tv-1.8-3104-3.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3104", "2016-02-21 12:37:46 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Moulins à vent (?)",
        [
            new Dl("rewinside.tv-1.8-2987-1 (2016-02-07)", "moulins_a_vent/rewinside.tv-1.8-2987-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2987", "2016-02-07 00:18:13 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[1], "Very Small Map (?)",
        [
            new Dl("rewinside.tv-1.8-2968-1 (2016-02-05)", "very_small_map/rewinside.tv-1.8-2968-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2968", "2016-02-05 19:17:21 UTC"),
        ],
        false
    ),

    new RewiMap(
        Game[2], "Exodus",
        [
            new Dl("rewinside.tv-1.8-4226-1 (2016-09-05)", "exodus/rewinside.tv-1.8-4226-1.zip"),
            new Dl("rewinside.tv-1.8-4424-5 (2016-11-06)", "exodus/rewinside.tv-1.8-4424-5.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4226", "2016-09-05 21:06:20 UTC"),
            rs("rewinside.tv-1.8-4424", "2016-11-06 13:12:18 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[2], "Futuristic House & Acacia (?)",
        [
            new Dl("rewinside.tv-1.8-4537-1 (2016-12-06)", "futuristic_house_acacia/rewinside.tv-1.8-4537-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4537", "2016-12-06 18:18:45 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[2], "German House Brick Roof (?)",
        [
            new Dl("rewinside.tv-1.8-4591-1 (2016-12-18)", "german_house_brick_roof/rewinside.tv-1.8-4591-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4591", "2016-12-18 15:32:11 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[2], "Sandbox (Moon Symbol)",
        [
            new Dl("rewinside.tv-1.8-12091-1 (2019-02-16)", "sandbox_moon_symbol/rewinside.tv-1.8-12091-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-12091", "2019-02-16 12:02:14 UTC"),
        ],
        false
    ),

    new RewiMap(
        Game[3], "Shop Phase",
        [
            new Dl("Main download (merged)", "shop_phase/merged.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-3 (2015-09-23)", "shop_phase/premium.rewinside.tv-1.8-1503-3.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-7 (2015-09-23)", "shop_phase/premium.rewinside.tv-1.8-1503-7.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-12 (2015-09-23)", "shop_phase/premium.rewinside.tv-1.8-1503-12.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-14 (2015-09-23)", "shop_phase/premium.rewinside.tv-1.8-1503-14.zip"),
            new Dl("premium.rewinside.tv-1.8-1505-1 (2015-09-25)", "shop_phase/premium.rewinside.tv-1.8-1505-1.zip"),
            new Dl("rewinside.tv-1.8-2806-2 (2016-01-21)", "shop_phase/rewinside.tv-1.8-2806-2.zip"),
            new Dl("rewinside.tv-1.8-2983-2 (2016-02-06)", "shop_phase/rewinside.tv-1.8-2983-2.zip"),
            new Dl("rewinside.tv-1.8-2983-6 (2016-02-06)", "shop_phase/rewinside.tv-1.8-2983-6.zip"),
            new Dl("rewinside.tv-1.8-2983-8 (2016-02-06)", "shop_phase/rewinside.tv-1.8-2983-8.zip"),
            new Dl("rewinside.tv-1.8-3039-4 (2016-02-13)", "shop_phase/rewinside.tv-1.8-3039-4.zip"),
            new Dl("rewinside.tv-1.8-3108-19 (2016-02-21)", "shop_phase/rewinside.tv-1.8-3108-19.zip"),
            new Dl("rewinside.tv-1.8-3108-21 (2016-02-21)", "shop_phase/rewinside.tv-1.8-3108-21.zip"),
            new Dl("rewinside.tv-1.8-3108-25 (2016-02-21)", "shop_phase/rewinside.tv-1.8-3108-25.zip"),
            new Dl("rewinside.tv-1.8-3108-28 (2016-02-21)", "shop_phase/rewinside.tv-1.8-3108-28.zip"),
            new Dl("rewinside.tv-1.8-3108-32 (2016-02-21)", "shop_phase/rewinside.tv-1.8-3108-32.zip"),
            new Dl("rewinside.tv-1.8-3108-35 (2016-02-21)", "shop_phase/rewinside.tv-1.8-3108-35.zip"),
            new Dl("rewinside.tv-1.8-3422-4 (2016-03-28)", "shop_phase/rewinside.tv-1.8-3422-4.zip"),
        ],
        [
            rs("premium.rewinside.tv-1.8-1503", "2015-09-23 13:31:50 UTC"),
            rs("premium.rewinside.tv-1.8-1505", "2015-09-25 20:43:30 UTC"),
            rs("rewinside.tv-1.8-2806", "2016-01-21 14:53:04 UTC"),
            rs("rewinside.tv-1.8-2983", "2016-02-06 14:36:32 UTC"),
            rs("rewinside.tv-1.8-3039", "2016-02-13 11:15:15 UTC"),
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
            rs("rewinside.tv-1.8-3422", "2016-03-28 19:28:42 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[3], "Atlantis v1",
        [
            new Dl("Main download (merged)", "atlantis_v1/merged.zip"),
            new Dl("rewinside.tv-1.8-1933-4 (2015-10-24)", "atlantis_v1/rewinside.tv-1.8-1933-4.zip"),
            new Dl("rewinside.tv-1.8-2983-5 (2016-02-06)", "atlantis_v1/rewinside.tv-1.8-2983-5.zip"),
            new Dl("rewinside.tv-1.8-3108-24 (2016-02-21)", "atlantis_v1/rewinside.tv-1.8-3108-24.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1933", "2015-10-24 18:02:07 UTC"),
            rs("rewinside.tv-1.8-2983", "2016-02-06 14:36:32 UTC"),
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[3], "Atlantis v2",
        [
            new Dl("rewinside.tv-1.8-4706-5 (2017-01-05)", "atlantis_v2/rewinside.tv-1.8-4706-5.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4706", "2017-01-05 08:38:36 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Baum des Lebens",
        [
            new Dl("Main download (merged)", "baum_des_lebens/merged.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-1 (2015-09-23)", "baum_des_lebens/premium.rewinside.tv-1.8-1503-1.zip"),
            new Dl("premium.rewinside.tv-1.8-1505-2 (2015-09-25)", "baum_des_lebens/premium.rewinside.tv-1.8-1505-2.zip"),
        ],
        [
            rs("premium.rewinside.tv-1.8-1503", "2015-09-23 13:31:50 UTC"),
            rs("premium.rewinside.tv-1.8-1505", "2015-09-25 20:43:30 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[3], "Baum des Lebens (Unmerged)",
        [
            new Dl("premium.rewinside.tv-1.8-1503-5 (2015-09-23)", "baum_des_lebens_unmerged/premium.rewinside.tv-1.8-1503-5.zip"),
            new Dl("rewinside.tv-1.8-3108-31 (2016-02-21)", "baum_des_lebens_unmerged/rewinside.tv-1.8-3108-31.zip"),
        ],
        [
            rs("premium.rewinside.tv-1.8-1503", "2015-09-23 13:31:50 UTC"),
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Bunker",
        [
            new Dl("Main download (merged)", "bunker/merged.zip"),
            new Dl("rewinside.tv-1.8-1933-3 (2015-10-24)", "bunker/rewinside.tv-1.8-1933-3.zip"),
            new Dl("rewinside.tv-1.8-2983-4 (2016-02-06)", "bunker/rewinside.tv-1.8-2983-4.zip"),
            new Dl("rewinside.tv-1.8-3039-2 (2016-02-13)", "bunker/rewinside.tv-1.8-3039-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1933", "2015-10-24 18:02:07 UTC"),
            rs("rewinside.tv-1.8-2983", "2016-02-06 14:36:32 UTC"),
            rs("rewinside.tv-1.8-3039", "2016-02-13 11:15:15 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[3], "Chill Green Guy (?)",
        [
            new Dl("Main download (merged)", "chill_green_guy/merged.zip"),
            new Dl("rewinside.tv-1.8-1933-5 (2015-10-24)", "chill_green_guy/rewinside.tv-1.8-1933-5.zip"),
            new Dl("rewinside.tv-1.8-3422-2 (2016-03-28)", "chill_green_guy/rewinside.tv-1.8-3422-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1933", "2015-10-24 18:02:07 UTC"),
            rs("rewinside.tv-1.8-3422", "2016-03-28 19:28:42 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[3], "Edgar v1",
        [
            new Dl("rewinside.tv-1.8-3108-30 (2016-02-21)", "edgar_v1/rewinside.tv-1.8-3108-30.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Edgar v2",
        [
            new Dl("rewinside.tv-1.8-10351-1 (2018-05-26)", "edgar_v2/rewinside.tv-1.8-10351-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-10351", "2018-05-26 09:39:50 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Ice Flocon",
        [
            new Dl("premium.rewinside.tv-1.8-1503-10 (2015-09-23)", "ice_flocon/premium.rewinside.tv-1.8-1503-10.zip"),
        ],
        [
            rs("premium.rewinside.tv-1.8-1503", "2015-09-23 13:31:50 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "It's me Mario",
        [
            new Dl("Main download (merged)", "its_me_mario/merged.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-6 (2015-09-23)", "its_me_mario/premium.rewinside.tv-1.8-1503-6.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-11 (2015-09-23)", "its_me_mario/premium.rewinside.tv-1.8-1503-11.zip"),
            new Dl("premium.rewinside.tv-1.8-1505-4 (2015-09-25)", "its_me_mario/premium.rewinside.tv-1.8-1505-4.zip"),
            new Dl("rewinside.tv-1.8-2806-3 (2016-01-21)", "its_me_mario/rewinside.tv-1.8-2806-3.zip"),
            new Dl("rewinside.tv-1.8-3039-3 (2016-02-13)", "its_me_mario/rewinside.tv-1.8-3039-3.zip"),
            new Dl("rewinside.tv-1.8-3108-22 (2016-02-21)", "its_me_mario/rewinside.tv-1.8-3108-22.zip"),
            new Dl("rewinside.tv-1.8-3422-3 (2016-03-28)", "its_me_mario/rewinside.tv-1.8-3422-3.zip"),
        ],
        [
            rs("premium.rewinside.tv-1.8-1503", "2015-09-23 13:31:50 UTC"),
            rs("premium.rewinside.tv-1.8-1505", "2015-09-25 20:43:30 UTC"),
            rs("rewinside.tv-1.8-2806", "2016-01-21 14:53:04 UTC"),
            rs("rewinside.tv-1.8-3039", "2016-02-13 11:15:15 UTC"),
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
            rs("rewinside.tv-1.8-3422", "2016-03-28 19:28:42 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[3], "LSD",
        [
            new Dl("Main download (merged)", "lsd/merged.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-4 (2015-09-23)", "lsd/premium.rewinside.tv-1.8-1503-4.zip"),
            new Dl("premium.rewinside.tv-1.8-1505-3 (2015-09-25)", "lsd/premium.rewinside.tv-1.8-1505-3.zip"),
            new Dl("rewinside.tv-1.8-2983-3 (2016-02-06)", "lsd/rewinside.tv-1.8-2983-3.zip"),
            new Dl("rewinside.tv-1.8-3039-1 (2016-02-13)", "lsd/rewinside.tv-1.8-3039-1.zip"),
            new Dl("rewinside.tv-1.8-3108-29 (2016-02-21)", "lsd/rewinside.tv-1.8-3108-29.zip"),
            new Dl("rewinside.tv-1.8-3422-1 (2016-03-28)", "lsd/rewinside.tv-1.8-3422-1.zip"),
            new Dl("rewinside.tv-1.8-4706-3 (2017-01-05)", "lsd/rewinside.tv-1.8-4706-3.zip"),
            new Dl("rewinside.tv-1.8-4881-3 (2017-01-28)", "lsd/rewinside.tv-1.8-4881-3.zip"),
        ],
        [
            rs("premium.rewinside.tv-1.8-1503", "2015-09-23 13:31:50 UTC"),
            rs("premium.rewinside.tv-1.8-1505", "2015-09-25 20:43:30 UTC"),
            rs("rewinside.tv-1.8-2983", "2016-02-06 14:36:32 UTC"),
            rs("rewinside.tv-1.8-3039", "2016-02-13 11:15:15 UTC"),
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
            rs("rewinside.tv-1.8-3422", "2016-03-28 19:28:42 UTC"),
            rs("rewinside.tv-1.8-4706", "2017-01-05 08:38:36 UTC"),
            rs("rewinside.tv-1.8-4881", "2017-01-28 18:35:38 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[3], "Nether",
        [
            new Dl("rewinside.tv-1.8-4706-4 (2017-01-05)", "nether/rewinside.tv-1.8-4706-4.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4706", "2017-01-05 08:38:36 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Pacman",
        [
            new Dl("rewinside.tv-1.8-10351-3 (2018-05-26)", "pacman/rewinside.tv-1.8-10351-3.zip"),
        ],
        [
            rs("rewinside.tv-1.8-10351", "2018-05-26 09:39:50 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Steinwürmer",
        [
            new Dl("rewinside.tv-1.8-3108-23 (2016-02-21)", "steinwuermer/rewinside.tv-1.8-3108-23.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Thunder",
        [
            new Dl("rewinside.tv-1.8-4881-5 (2017-01-28)", "thunder/rewinside.tv-1.8-4881-5.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4881", "2017-01-28 18:35:38 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Zauberfabrik",
        [
            new Dl("Main download (merged)", "zauberfabrik/merged.zip"),
            new Dl("rewinside.tv-1.8-4881-4 (2017-01-28)", "zauberfabrik/rewinside.tv-1.8-4881-4.zip"),
            new Dl("rewinside.tv-1.8-10351-2 (2018-05-26)", "zauberfabrik/rewinside.tv-1.8-10351-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4881", "2017-01-28 18:35:38 UTC"),
            rs("rewinside.tv-1.8-10351", "2018-05-26 09:39:50 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[3], "End Podium",
        [
            new Dl("premium.rewinside.tv-1.8-1505-5 (2015-09-25)", "end_podium/premium.rewinside.tv-1.8-1505-5.zip"),
        ],
        [
            rs("premium.rewinside.tv-1.8-1505", "2015-09-25 20:43:30 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Deathmatch - Beach (?)",
        [
            new Dl("Main download (merged)", "deathmatch_beach/merged.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-8 (2015-09-23)", "deathmatch_beach/premium.rewinside.tv-1.8-1503-8.zip"),
            new Dl("premium.rewinside.tv-1.8-1503-13 (2015-09-23)", "deathmatch_beach/premium.rewinside.tv-1.8-1503-13.zip"),
        ],
        [
            rs("premium.rewinside.tv-1.8-1503", "2015-09-23 13:31:50 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[3], "Deathmatch - Beach v2 (?)",
        [
            new Dl("rewinside.tv-1.8-3108-26 (2016-02-21)", "deathmatch_beach_v2/rewinside.tv-1.8-3108-26.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Deathmatch - Beach v3 (?)",
        [
            new Dl("rewinside.tv-1.8-3422-5 (2016-03-28)", "deathmatch_beach_v3/rewinside.tv-1.8-3422-5.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3422", "2016-03-28 19:28:42 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Deathmatch - Sand Train (?)",
        [
            new Dl("Main download (merged)", "deathmatch_sand_train/merged.zip"),
            new Dl("rewinside.tv-1.8-1933-7 (2015-10-24)", "deathmatch_sand_train/rewinside.tv-1.8-1933-7.zip"),
            new Dl("rewinside.tv-1.8-2983-7 (2016-02-06)", "deathmatch_sand_train/rewinside.tv-1.8-2983-7.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1933", "2015-10-24 18:02:07 UTC"),
            rs("rewinside.tv-1.8-2983", "2016-02-06 14:36:32 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[3], "Deathmatch - Sand Train (Unmerged)",
        [
            new Dl("rewinside.tv-1.8-4881-7 (2017-01-28)", "deathmatch_sand_train_unmerged/rewinside.tv-1.8-4881-7.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4881", "2017-01-28 18:35:38 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Deathmatch - Underground Ship v1 (?)",
        [
            new Dl("Main download (merged)", "deathmatch_underground_ship_v1/merged.zip"),
            new Dl("rewinside.tv-1.8-3039-5 (2016-02-13)", "deathmatch_underground_ship_v1/rewinside.tv-1.8-3039-5.zip"),
            new Dl("rewinside.tv-1.8-3108-33 (2016-02-21)", "deathmatch_underground_ship_v1/rewinside.tv-1.8-3108-33.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3039", "2016-02-13 11:15:15 UTC"),
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[3], "Deathmatch - Underground Ship v2 (?)",
        [
            new Dl("rewinside.tv-1.8-10351-5 (2018-05-26)", "deathmatch_underground_ship_v2/rewinside.tv-1.8-10351-5.zip"),
        ],
        [
            rs("rewinside.tv-1.8-10351", "2018-05-26 09:39:50 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[3], "Deathmatch - Turtle Oasis (Very Incomplete)",
        [
            new Dl("rewinside.tv-1.8-4706-7 (2017-01-05)", "deathmatch_turtle_oasis/rewinside.tv-1.8-4706-7.zip"),
        ],
        [
            rs("rewinside.tv-1.8-4706", "2017-01-05 08:38:36 UTC"),
        ],
        false
    ),

    new RewiMap(
        Game[4], "1v1",
        [
            new Dl("Main download (merged)", "1v1/merged.zip"),
            new Dl("rewinside.tv-1.8.9-10435-3 (2018-06-01)", "1v1/rewinside.tv-1.8.9-10435-3.zip"),
            new Dl("rewinside.tv-1.8.9-10435-11 (2018-06-01)", "1v1/rewinside.tv-1.8.9-10435-11.zip"),
        ],
        [
            rs("rewinside.tv-1.8.9-10435", "2018-06-01 18:59:40 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[4], "Tetris",
        [
            new Dl("rewinside.tv-1.8.9-10435-7 (2018-06-01)", "tetris/rewinside.tv-1.8.9-10435-7.zip"),
        ],
        [
            rs("rewinside.tv-1.8.9-10435", "2018-06-01 18:59:40 UTC"),
        ],
        false
    ),

    new RewiMap(
        Game[5], "Sky",
        [
            new Dl("rewinside.tv-1.11-4686-3 (2017-01-01)", "sky/rewinside.tv-1.11-4686-3.zip"),
        ],
        [
            rs("rewinside.tv-1.11-4686", "2017-01-01 19:50:33 UTC"),
        ],
        false
    ),

    new RewiMap(
        Game[6], "Plains (?)",
        [
            new Dl("rewinside.tv-1.8-1349-3 (2015-09-13)", "plains/rewinside.tv-1.8-1349-3.zip"),
            new Dl("rewinside.tv-1.8-1349-6 (2015-09-13)", "plains/rewinside.tv-1.8-1349-6.zip"),
            new Dl("rewinside.tv-1.8-2335-3 (2015-11-29)", "plains/rewinside.tv-1.8-2335-3.zip"),
            new Dl("rewinside.tv-1.8-3104-5 (2016-02-21)", "plains/rewinside.tv-1.8-3104-5.zip"),
            new Dl("rewinside.tv-1.8-4294-1 (2016-10-02)", "plains/rewinside.tv-1.8-4294-1.zip"),
            new Dl("rewinside.tv-1.8-4507-3 (2016-11-28)", "plains/rewinside.tv-1.8-4507-3.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1349", "2015-09-13 09:58:02 UTC"),
            rs("rewinside.tv-1.8-2335", "2015-11-29 10:36:04 UTC"),
            rs("rewinside.tv-1.8-3104", "2016-02-21 12:37:46 UTC"),
            rs("rewinside.tv-1.8-4294", "2016-10-02 15:37:38 UTC"),
            rs("rewinside.tv-1.8-4507", "2016-11-28 19:38:21 UTC"),
        ],
        false
    ),

    new RewiMap(
        Game[7], "Unknown Map (?)",
        [
            new Dl("Main download (merged)", "unknown_map/merged.zip"),
            new Dl("rewinside.tv-1.8-7712-1 (2017-11-04)", "unknown_map/rewinside.tv-1.8-7712-1.zip"),
            new Dl("rewinside.tv-1.8-9226-1 (2018-01-23)", "unknown_map/rewinside.tv-1.8-9226-1.zip"),
            new Dl("rewinside.tv-1.8-9227-1 (2018-02-01)", "unknown_map/rewinside.tv-1.8-9227-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-7712", "2017-11-04 12:12:45 UTC"),
            rs("rewinside.tv-1.8-9226", "2018-01-23 22:27:21 UTC"),
            rs("rewinside.tv-1.8-9227", "2018-02-01 19:50:51 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[7], "2 Teams - Heaven (?)",
        [
            new Dl("Main download (merged)", "2_teams_heaven/merged.zip"),
            new Dl("rewinside.tv-1.8-3004-1 (2016-02-08)", "2_teams_heaven/rewinside.tv-1.8-3004-1.zip"),
            new Dl("rewinside.tv-1.8-3045-1 (2016-02-13)", "2_teams_heaven/rewinside.tv-1.8-3045-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3004", "2016-02-08 15:45:09 UTC"),
            rs("rewinside.tv-1.8-3045", "2016-02-13 19:20:59 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[7], "Pixel",
        [
            new Dl("Rewinside.tv-1.8.9-12120-5 (2019-02-20)", "pixel/rewinside.tv-1.8.9-12120-5.zip"),
        ],
        [
            rs("Rewinside.tv-1.8.9-12120", "2019-02-20 14:37:30 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[7], "Rainbow",
        [
            new Dl("rewinside.tv-1.8-2654-4 (2016-01-01)", "rainbow/rewinside.tv-1.8-2654-4.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2654", "2016-01-01 19:53:16 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[7], "Deathmatch - Rainbow (?)",
        [
            new Dl("rewinside.tv-1.8-2654-5 (2016-01-01)", "deathmatch_rainbow/rewinside.tv-1.8-2654-5.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2654", "2016-01-01 19:53:16 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[7], "1v1 (?)",
        [
            new Dl("rewinside.tv-1.8-3003-1 (2016-02-08)", "1v1/rewinside.tv-1.8-3003-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3003", "2016-02-08 15:20:33 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[7], "4 Teams - Flat (?)",
        [
            new Dl("rewinside.tv-1.8-9904-1 (2018-04-08)", "4_teams_flat/rewinside.tv-1.8-9904-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-9904", "2018-04-08 12:00:09 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[7], "4 Teams - Simple (?)",
        [
            new Dl("rewinside.tv-1.8-7102-1 (2017-10-03)", "4_teams_simple/rewinside.tv-1.8-7102-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-7102", "2017-10-03 14:29:58 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[7], "Nemo (?)",
        [
            new Dl("rewinside.tv-1.8-8680-1 (2018-01-02)", "nemo/rewinside.tv-1.8-8680-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-8680", "2018-01-02 14:26:53 UTC"),
        ],
        false
    ),

    new RewiMap(
        Game[8], "BreezeIsland 2",
        [
            new Dl("Main download (merged)", "breezeisland_2/merged.zip"),
            new Dl("rewinside.tv-1.8-1555-16 (2015-09-27)", "breezeisland_2/rewinside.tv-1.8-1555-16.zip"),
            new Dl("rewinside.tv-1.8-3146-9 (2016-02-26)", "breezeisland_2/rewinside.tv-1.8-3146-9.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1555", "2015-09-27 14:08:02 UTC"),
            rs("rewinside.tv-1.8-3146", "2016-02-26 18:28:47 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[8], "Candyland",
        [
            new Dl("Main download (merged)", "candyland/merged.zip"),
            new Dl("rewimc14.rewinside.tv.-1.8-208-3 (2015-08-14)", "candyland/rewimc14.rewinside.tv.-1.8-208-3.zip"),
            new Dl("rewinside.tv-1.8-1617-3 (2015-10-02)", "candyland/rewinside.tv-1.8-1617-3.zip"),
        ],
        [
            rs("rewimc14.rewinside.tv.-1.8-208", "2015-08-14 07:39:00 UTC"),
            rs("rewinside.tv-1.8-1617", "2015-10-02 15:05:33 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[8], "MurmeltierGames",
        [
            new Dl("Main download (merged)", "murmeltiergames/merged.zip"),
            new Dl("mc.rewinside.tv-1.8-956-6 (2015-08-25)", "murmeltiergames/mc.rewinside.tv-1.8-956-6.zip"),
            new Dl("rewinside.tv-1.8-1180-3 (2015-09-02)", "murmeltiergames/rewinside.tv-1.8-1180-3.zip"),
            new Dl("rewinside.tv-1.8-3108-3 (2016-02-21)", "murmeltiergames/rewinside.tv-1.8-3108-3.zip"),
            new Dl("rewinside.tv-1.8-3108-6 (2016-02-21)", "murmeltiergames/rewinside.tv-1.8-3108-6.zip"),
            new Dl("mc.rewinside.tv-1.8-3575-2 (2016-04-22)", "murmeltiergames/mc.rewinside.tv-1.8-3575-2.zip"),
            new Dl("mc.rewinside.tv-1.8-3575-5 (2016-04-22)", "murmeltiergames/mc.rewinside.tv-1.8-3575-5.zip"),
            new Dl("rewinside.tv-1.8-4828-1 (2016-12-18)", "murmeltiergames/rewinside.tv-1.8-4828-1.zip"),
        ],
        [
            rs("mc.rewinside.tv-1.8-956", "2015-08-25 08:49:27 UTC"),
            rs("rewinside.tv-1.8-1180", "2015-09-02 15:10:33 UTC"),
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
            rs("mc.rewinside.tv-1.8-3575", "2016-04-22 20:27:18 UTC"),
            rs("rewinside.tv-1.8-4828", "2016-12-18 14:00:32 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[8], "MurmeltierGames (Unmerged)",
        [
            new Dl("rewinside.tv-1.8-3026-1 (2016-02-09)", "murmeltiergames_unmerged/rewinside.tv-1.8-3026-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3026", "2016-02-09 16:00:18 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "SurvivalGames 4",
        [
            new Dl("Main download (merged)", "survivalgames_4/merged.zip"),
            new Dl("rewinside.tv-1.8-1063-3 (2015-08-29)", "survivalgames_4/rewinside.tv-1.8-1063-3.zip"),
            new Dl("rewinside.tv-1.8-3108-12 (2016-02-21)", "survivalgames_4/rewinside.tv-1.8-3108-12.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1063", "2015-08-29 13:58:00 UTC"),
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[8], "SurvivalGames 4 (Unmerged)",
        [
            new Dl("rewinside.tv-1.8-2975-1 (2016-02-05)", "survivalgames_4_unmerged/rewinside.tv-1.8-2975-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2975", "2016-02-05 22:05:14 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "SurvivalGames 6",
        [
            new Dl("Main download (merged)", "survivalgames_6/merged.zip"),
            new Dl("rewinside.tv-1.8-1555-3 (2015-09-27)", "survivalgames_6/rewinside.tv-1.8-1555-3.zip"),
            new Dl("rewinside.tv-1.8-1555-6 (2015-09-27)", "survivalgames_6/rewinside.tv-1.8-1555-6.zip"),
            new Dl("rewinside.tv-1.8-3108-9 (2016-02-21)", "survivalgames_6/rewinside.tv-1.8-3108-9.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1555", "2015-09-27 14:08:02 UTC"),
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[8], "SurvivalGames 7",
        [
            new Dl("Main download (merged)", "survivalgames_7/merged.zip"),
            new Dl("mc.rewinside.tv-1.8-956-3 (2015-08-25)", "survivalgames_7/mc.rewinside.tv-1.8-956-3.zip"),
            new Dl("mc.rewinside.tv-1.8-956-9 (2015-08-25)", "survivalgames_7/mc.rewinside.tv-1.8-956-9.zip"),
            new Dl("rewinside.tv-1.8-1555-13 (2015-09-27)", "survivalgames_7/rewinside.tv-1.8-1555-13.zip"),
            new Dl("rewinside.tv-1.8-2156-3 (2015-10-25)", "survivalgames_7/rewinside.tv-1.8-2156-3.zip"),
        ],
        [
            rs("mc.rewinside.tv-1.8-956", "2015-08-25 08:49:27 UTC"),
            rs("rewinside.tv-1.8-1555", "2015-09-27 14:08:02 UTC"),
            rs("rewinside.tv-1.8-2156", "2015-10-25 10:34:17 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[8], "Aura",
        [
            new Dl("rewinside.tv-1.8-3108-15 (2016-02-21)", "aura/rewinside.tv-1.8-3108-15.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3108", "2016-02-21 14:27:46 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "Fallen Colossi Games",
        [
            new Dl("rewinside.tv-1.8-999-3 (2015-08-27)", "fallen_colossi_games/rewinside.tv-1.8-999-3.zip"),
        ],
        [
            rs("rewinside.tv-1.8-999", "2015-08-27 19:56:43 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "Highway",
        [
            new Dl("rewinside.tv-1.8-1555-10 (2015-09-27)", "highway/rewinside.tv-1.8-1555-10.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1555", "2015-09-27 14:08:02 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "IslaDelRosa",
        [
            new Dl("rewinside.tv-1.8-2974-1 (2016-02-06)", "isladelrosa/rewinside.tv-1.8-2974-1.zip"),
            new Dl("rewinside.tv-1.8-3146-3 (2016-02-26)", "isladelrosa/rewinside.tv-1.8-3146-3.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2974", "2016-02-06 00:38:50 UTC"),
            rs("rewinside.tv-1.8-3146", "2016-02-26 18:28:47 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "VolcanoOfDeath",
        [
            new Dl("rewinside.tv-1.8-916-5 (2015-08-25)", "volcanoofdeath/rewinside.tv-1.8-916-5.zip"),
        ],
        [
            rs("rewinside.tv-1.8-916", "2015-08-25 12:19:03 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "Futuristic City (?)",
        [
            new Dl("rewinside.tv-1.8-3355-1 (2016-03-24)", "futuristic_city/rewinside.tv-1.8-3355-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3355", "2016-03-24 14:08:11 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "Small City (?)",
        [
            new Dl("rewinside.tv-1.8-8751-1 (2018-01-04)", "small_city/rewinside.tv-1.8-8751-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-8751", "2018-01-04 18:14:25 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "Deathmatch - IslaDelRosa? (Wooden Colosseum Lava Pit)",
        [
            new Dl("Main download (merged)", "deathmatch_isladelrosa/merged.zip"),
            new Dl("rewimc14.rewinside.tv.-1.8-208-4 (2015-08-14)", "deathmatch_isladelrosa/rewimc14.rewinside.tv.-1.8-208-4.zip"),
            new Dl("rewinside.tv-1.8-3355-2 (2016-03-24)", "deathmatch_isladelrosa/rewinside.tv-1.8-3355-2.zip"),
        ],
        [
            rs("rewimc14.rewinside.tv.-1.8-208", "2015-08-14 07:39:00 UTC"),
            rs("rewinside.tv-1.8-3355", "2016-03-24 14:08:11 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[8], "Deathmatch - IslaDelRosa? (Unmerged)",
        [
            new Dl("rewinside.tv-1.8-2974-2 (2016-02-06)", "deathmatch_isladelrosa_unmerged/rewinside.tv-1.8-2974-2.zip"),
            new Dl("rewinside.tv-1.8-4828-2 (2016-12-18)", "deathmatch_isladelrosa_unmerged/rewinside.tv-1.8-4828-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2974", "2016-02-06 00:38:50 UTC"),
            rs("rewinside.tv-1.8-4828", "2016-12-18 14:00:32 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "Deathmatch - Quartz Lab (?)",
        [
            new Dl("Main download (merged)", "deathmatch_quartz_lab/merged.zip"),
            new Dl("rewinside.tv-1.8-1063-4 (2015-08-29)", "deathmatch_quartz_lab/rewinside.tv-1.8-1063-4.zip"),
            new Dl("rewinside.tv-1.8-1180-4 (2015-09-02)", "deathmatch_quartz_lab/rewinside.tv-1.8-1180-4.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1063", "2015-08-29 13:58:00 UTC"),
            rs("rewinside.tv-1.8-1180", "2015-09-02 15:10:33 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[8], "Deathmatch - Sand (?)",
        [
            new Dl("Main download (merged)", "deathmatch_sand/merged.zip"),
            new Dl("rewinside.tv-1.8-1555-17 (2015-09-27)", "deathmatch_sand/rewinside.tv-1.8-1555-17.zip"),
            new Dl("rewinside.tv-1.8-3146-4 (2016-02-26)", "deathmatch_sand/rewinside.tv-1.8-3146-4.zip"),
            new Dl("mc.rewinside.tv-1.8-3575-3 (2016-04-22)", "deathmatch_sand/mc.rewinside.tv-1.8-3575-3.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1555", "2015-09-27 14:08:02 UTC"),
            rs("rewinside.tv-1.8-3146", "2016-02-26 18:28:47 UTC"),
            rs("mc.rewinside.tv-1.8-3575", "2016-04-22 20:27:18 UTC"),
        ],
        true
    ),
    new RewiMap(
        Game[8], "Deathmatch - MurmeltierGames",
        [
            new Dl("rewinside.tv-1.8-3026-2 (2016-02-09)", "deathmatch_murmeltiergames/rewinside.tv-1.8-3026-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8-3026", "2016-02-09 16:00:18 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "Deathmatch - SurvivalGames 4",
        [
            new Dl("rewinside.tv-1.8-2975-2 (2016-02-05)", "deathmatch_survivalgames_4/rewinside.tv-1.8-2975-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8-2975", "2016-02-05 22:05:14 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "Deathmatch - SurvivalGames 6 (?)",
        [
            new Dl("rewinside.tv-1.8-1555-7 (2015-09-27)", "deathmatch_survivalgames_6/rewinside.tv-1.8-1555-7.zip"),
        ],
        [
            rs("rewinside.tv-1.8-1555", "2015-09-27 14:08:02 UTC"),
        ],
        false
    ),
    new RewiMap(
        Game[8], "Deathmatch - Small City (?)",
        [
            new Dl("rewinside.tv-1.8-8751-2 (2018-01-04)", "deathmatch_small_city/rewinside.tv-1.8-8751-2.zip"),
        ],
        [
            rs("rewinside.tv-1.8-8751", "2018-01-04 18:14:25 UTC"),
        ],
        false
    ),

    new RewiMap(
        Game[9], "StoneBricks / HardenedClay (?)",
        [
            new Dl("rewinside.tv-1.8-6367-1 (2017-08-22)", "stonebricks_hardenedclay/rewinside.tv-1.8-6367-1.zip"),
        ],
        [
            rs("rewinside.tv-1.8-6367", "2017-08-22 16:31:33 UTC"),
        ],
        false
    ),
];

export const REWINSIDE_TAGS: ITagsMeta = new Map(Object.entries({
    "game": Game,
    "merged": ["true", "false"],
}));
