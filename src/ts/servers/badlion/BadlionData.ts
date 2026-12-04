import { ITagsMeta } from "@/ts/server/IServerMeta";
import { BadlionMap as BadMap, ReplaySource } from "./BadlionMap";
import { Download as Dl } from "@/ts/server/ServerMap";

const Game: Array<string> = [
    "Lobby",
    "ArenaPvP",
    "Capture The Wool",
    "Survival Games",
    "UHC",
];

function rs(replay: string, date: string): ReplaySource {
    return { replay, date };
}

export const BADLION_MAPS: Array<BadMap> = [
    new BadMap(
        Game[0], "Main Hub (2015 Cherry Blossom)",
        [
            new Dl("Main download (merged)", "main_hub_2015_cherry_blossom/merged.zip"),
            new Dl("na.badlion.net-1.8-117-1 (2015-08-13)", "main_hub_2015_cherry_blossom/na.badlion.net-1.8-117-1.zip"),
            new Dl("na.badlion.net-1.8-422-1 (2015-08-16)", "main_hub_2015_cherry_blossom/na.badlion.net-1.8-422-1.zip"),
            new Dl("NA.BADLION.NET-1.8-1212-1 (2015-09-04)", "main_hub_2015_cherry_blossom/na.badlion.net-1.8-1212-1.zip"),
            new Dl("eu.badlion.net-1.8-1499-1 (2015-09-25)", "main_hub_2015_cherry_blossom/eu.badlion.net-1.8-1499-1.zip"),
            new Dl("eu.badlion.net-1.8-1781-1 (2015-10-14)", "main_hub_2015_cherry_blossom/eu.badlion.net-1.8-1781-1.zip"),
            new Dl("eu.badlion.net-1.8-2023-1 (2015-11-01)", "main_hub_2015_cherry_blossom/eu.badlion.net-1.8-2023-1.zip"),
            new Dl("eu.badlion.net-1.8-2081-1 (2015-11-08)", "main_hub_2015_cherry_blossom/eu.badlion.net-1.8-2081-1.zip"),
            new Dl("na.badlion.net-1.8-2128-1 (2015-11-13)", "main_hub_2015_cherry_blossom/na.badlion.net-1.8-2128-1.zip"),
            new Dl("na.badlion.net-1.8-2128-2 (2015-11-13)", "main_hub_2015_cherry_blossom/na.badlion.net-1.8-2128-2.zip"),
            new Dl("eu.badlion.net-1.8-2237-1 (2015-11-22)", "main_hub_2015_cherry_blossom/eu.badlion.net-1.8-2237-1.zip"),
            new Dl("eu.badlion.net-1.8-2238-1 (2015-11-22)", "main_hub_2015_cherry_blossom/eu.badlion.net-1.8-2238-1.zip"),
            new Dl("eu.badlion.net-1.8-2354-1 (2015-12-02)", "main_hub_2015_cherry_blossom/eu.badlion.net-1.8-2354-1.zip"),
            new Dl("eu.badlion.net-1.8-2367-1 (2015-12-05)", "main_hub_2015_cherry_blossom/eu.badlion.net-1.8-2367-1.zip"),
            new Dl("eu.badlion.net-1.8-2367-5 (2015-12-05)", "main_hub_2015_cherry_blossom/eu.badlion.net-1.8-2367-5.zip"),
            new Dl("na.badlion.net-1.8-2516-1 (2015-12-16)", "main_hub_2015_cherry_blossom/na.badlion.net-1.8-2516-1.zip"),
        ],
        [
            rs("na.badlion.net-1.8-117", "2015-08-13 00:57:05 UTC"),
            rs("na.badlion.net-1.8-422", "2015-08-16 05:32:24 UTC"),
            rs("NA.BADLION.NET-1.8-1212", "2015-09-04 01:23:59 UTC"),
            rs("eu.badlion.net-1.8-1499", "2015-09-25 05:37:03 UTC"),
            rs("eu.badlion.net-1.8-1781", "2015-10-14 14:34:10 UTC"),
            rs("eu.badlion.net-1.8-2023", "2015-11-01 13:29:45 UTC"),
            rs("eu.badlion.net-1.8-2081", "2015-11-08 00:20:42 UTC"),
            rs("na.badlion.net-1.8-2128", "2015-11-13 01:26:37 UTC"),
            rs("eu.badlion.net-1.8-2237", "2015-11-22 13:49:18 UTC"),
            rs("eu.badlion.net-1.8-2238", "2015-11-22 14:20:34 UTC"),
            rs("eu.badlion.net-1.8-2354", "2015-12-02 18:46:33 UTC"),
            rs("eu.badlion.net-1.8-2367", "2015-12-05 12:38:24 UTC"),
            rs("na.badlion.net-1.8-2516", "2015-12-16 21:34:17 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[0], "Main Hub (2016 Winter Castle Islands)",
        [
            new Dl("Main download (merged)", "main_hub_2016_winter_castle_islands/merged.zip"),
            new Dl("na.badlion.net-1.8-2908-1 (2016-01-30)", "main_hub_2016_winter_castle_islands/na.badlion.net-1.8-2908-1.zip"),
            new Dl("au.badlion.net-1.8-2931-1 (2016-02-01)", "main_hub_2016_winter_castle_islands/au.badlion.net-1.8-2931-1.zip"),
            new Dl("eu.badlion.net-1.8-2966-1 (2016-02-05)", "main_hub_2016_winter_castle_islands/eu.badlion.net-1.8-2966-1.zip"),
            new Dl("na.badlion.net-1.8-3023-1 (2016-02-11)", "main_hub_2016_winter_castle_islands/na.badlion.net-1.8-3023-1.zip"),
        ],
        [
            rs("na.badlion.net-1.8-2908", "2016-01-30 21:36:06 UTC"),
            rs("au.badlion.net-1.8-2931", "2016-02-01 07:02:44 UTC"),
            rs("eu.badlion.net-1.8-2966", "2016-02-05 15:52:13 UTC"),
            rs("na.badlion.net-1.8-3023", "2016-02-11 17:23:32 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[0], "Main Hub (2016 Castle Islands)",
        [
            new Dl("Main download (merged)", "main_hub_2016_castle_islands/merged.zip"),
            new Dl("eu.badlion.net-1.8-3539-1 (2016-04-15)", "main_hub_2016_castle_islands/eu.badlion.net-1.8-3539-1.zip"),
            new Dl("na.badlion.net-1.8-3576-1 (2016-04-22)", "main_hub_2016_castle_islands/na.badlion.net-1.8-3576-1.zip"),
            new Dl("na.badlion.net-1.8-3576-4 (2016-04-22)", "main_hub_2016_castle_islands/na.badlion.net-1.8-3576-4.zip"),
            new Dl("na.badlion.net-1.8-3959-1 (2016-07-04)", "main_hub_2016_castle_islands/na.badlion.net-1.8-3959-1.zip"),
            new Dl("eu.badlion.net-1.8-4122-1 (2016-08-08)", "main_hub_2016_castle_islands/eu.badlion.net-1.8-4122-1.zip"),
            new Dl("eu.badlion.net-1.8-4257-1 (2016-09-16)", "main_hub_2016_castle_islands/eu.badlion.net-1.8-4257-1.zip"),
            new Dl("na.badlion.net-1.8-4315-1 (2016-10-08)", "main_hub_2016_castle_islands/na.badlion.net-1.8-4315-1.zip"),
        ],
        [
            rs("eu.badlion.net-1.8-3539", "2016-04-15 22:04:46 UTC"),
            rs("na.badlion.net-1.8-3576", "2016-04-22 03:01:00 UTC"),
            rs("na.badlion.net-1.8-3959", "2016-07-04 17:45:33 UTC"),
            rs("eu.badlion.net-1.8-4122", "2016-08-08 23:58:45 UTC"),
            rs("eu.badlion.net-1.8-4257", "2016-09-16 05:43:11 UTC"),
            rs("na.badlion.net-1.8-4315", "2016-10-08 21:22:49 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[0], "Main Hub (2017 Winter Christmas Village)",
        [
            new Dl("Main download (merged)", "main_hub_2017_winter_christmas_village/merged.zip"),
            new Dl("na.badlion.net-1.8-4753-1 (2017-01-10)", "main_hub_2017_winter_christmas_village/na.badlion.net-1.8-4753-1.zip"),
            new Dl("na.badlion.net-1.8.9-4840-1 (2017-01-22)", "main_hub_2017_winter_christmas_village/na.badlion.net-1.8.9-4840-1.zip"),
            new Dl("na.badlion.net-1.8-4918-1 (2017-02-07)", "main_hub_2017_winter_christmas_village/na.badlion.net-1.8-4918-1.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-1 (2017-02-08)", "main_hub_2017_winter_christmas_village/na.badlion.net-1.8.9-4928-1.zip"),
        ],
        [
            rs("na.badlion.net-1.8-4753", "2017-01-10 20:31:46 UTC"),
            rs("na.badlion.net-1.8.9-4840", "2017-01-22 01:23:55 UTC"),
            rs("na.badlion.net-1.8-4918", "2017-02-07 12:59:27 UTC"),
            rs("NA.BADLION.NET-1.8.9-4928", "2017-02-08 01:03:22 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[0], "Main Hub (2017 Medieval Village - Dark Oak)",
        [
            new Dl("Main download (merged)", "main_hub_2017_medieval_village_dark_oak/merged.zip"),
            new Dl("na.badlion.net-1.8.9-5205-1 (2017-06-17)", "main_hub_2017_medieval_village_dark_oak/na.badlion.net-1.8.9-5205-1.zip"),
            new Dl("na.badlion.net-1.8.9-5534-1 (2017-07-08)", "main_hub_2017_medieval_village_dark_oak/na.badlion.net-1.8.9-5534-1.zip"),
            new Dl("au.badlion.net-1.8.9-5624-1 (2017-07-14)", "main_hub_2017_medieval_village_dark_oak/au.badlion.net-1.8.9-5624-1.zip"),
            new Dl("eu.badlion.net-1.8.9-5725-1 (2017-07-21)", "main_hub_2017_medieval_village_dark_oak/eu.badlion.net-1.8.9-5725-1.zip"),
            new Dl("na.badlion.net-1.8.9-6126-1 (2017-08-10)", "main_hub_2017_medieval_village_dark_oak/na.badlion.net-1.8.9-6126-1.zip"),
            new Dl("na.badlion.net-1.8.9-6232-1 (2017-08-14)", "main_hub_2017_medieval_village_dark_oak/na.badlion.net-1.8.9-6232-1.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-1 (2017-09-02)", "main_hub_2017_medieval_village_dark_oak/eu.badlion.net-1.11.2-6549-1.zip"),
            new Dl("au.badlion.net-1.8.9-6604-1 (2017-09-05)", "main_hub_2017_medieval_village_dark_oak/au.badlion.net-1.8.9-6604-1.zip"),
            new Dl("na.badlion.net-1.8.9-6631-1 (2017-09-07)", "main_hub_2017_medieval_village_dark_oak/na.badlion.net-1.8.9-6631-1.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-1 (2017-09-09)", "main_hub_2017_medieval_village_dark_oak/eu.badlion.net-1.8.9-6656-1.zip"),
            new Dl("na.badlion.net-1.8.9-6745-1 (2017-09-13)", "main_hub_2017_medieval_village_dark_oak/na.badlion.net-1.8.9-6745-1.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-5205", "2017-06-17 01:29:09 UTC"),
            rs("na.badlion.net-1.8.9-5534", "2017-07-08 16:51:57 UTC"),
            rs("au.badlion.net-1.8.9-5624", "2017-07-14 11:40:17 UTC"),
            rs("eu.badlion.net-1.8.9-5725", "2017-07-21 07:05:07 UTC"),
            rs("na.badlion.net-1.8.9-6126", "2017-08-10 00:47:14 UTC"),
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
            rs("eu.badlion.net-1.11.2-6549", "2017-09-02 13:55:43 UTC"),
            rs("au.badlion.net-1.8.9-6604", "2017-09-05 13:15:59 UTC"),
            rs("na.badlion.net-1.8.9-6631", "2017-09-07 18:33:26 UTC"),
            rs("EU.BADLION.NET-1.8.9-6656", "2017-09-09 12:43:48 UTC"),
            rs("na.badlion.net-1.8.9-6745", "2017-09-13 04:01:51 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[0], "Main Hub (2017 v2 Medieval Village - Spruce)",
        [
            new Dl("Main download (merged)", "main_hub_2017_v2_medieval_village_spruce/merged.zip"),
            new Dl("na.badlion.net-1.8.9-6972-1 (2017-09-26)", "main_hub_2017_v2_medieval_village_spruce/na.badlion.net-1.8.9-6972-1.zip"),
            new Dl("na.badlion.net-1.8.9-6972-3 (2017-09-26)", "main_hub_2017_v2_medieval_village_spruce/na.badlion.net-1.8.9-6972-3.zip"),
            new Dl("na.badlion.net-1.8.9-7323-1 (2017-10-15)", "main_hub_2017_v2_medieval_village_spruce/na.badlion.net-1.8.9-7323-1.zip"),
            new Dl("eu.badlion.net_25565-1.8.9-7371-1 (2017-10-18)", "main_hub_2017_v2_medieval_village_spruce/eu.badlion.net_25565-1.8.9-7371-1.zip"),
            new Dl("au.badlion.net-1.8.9-7446-1 (2017-10-21)", "main_hub_2017_v2_medieval_village_spruce/au.badlion.net-1.8.9-7446-1.zip"),
            new Dl("au.badlion.net_25565-1.8.9-7850-1 (2017-11-12)", "main_hub_2017_v2_medieval_village_spruce/au.badlion.net_25565-1.8.9-7850-1.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6972", "2017-09-26 15:56:21 UTC"),
            rs("na.badlion.net-1.8.9-7323", "2017-10-15 21:38:48 UTC"),
            rs("eu.badlion.net_25565-1.8.9-7371", "2017-10-18 07:09:07 UTC"),
            rs("au.badlion.net-1.8.9-7446", "2017-10-21 04:40:30 UTC"),
            rs("au.badlion.net_25565-1.8.9-7850", "2017-11-12 01:08:35 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[0], "Main Hub (2018 Winter Alpine Village, Incomplete)",
        [
            new Dl("na.badlion.net-1.8.9-8841-1 (2018-01-15)", "main_hub_2018_winter_alpine_village/na.badlion.net-1.8.9-8841-1.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-8841", "2018-01-15 03:09:40 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[0], "ArenaPvP Lobby (2016-2017 Mountain Island Lion)",
        [
            new Dl("Main download (merged)", "arenapvp_lobby_2016_2017_mountain_lion/merged.zip"),
            new Dl("eu.badlion.net-1.8-4122-2 (2016-08-08)", "arenapvp_lobby_2016_2017_mountain_lion/eu.badlion.net-1.8-4122-2.zip"),
            new Dl("eu.badlion.net-1.8-4122-4 (2016-08-08)", "arenapvp_lobby_2016_2017_mountain_lion/eu.badlion.net-1.8-4122-4.zip"),
            new Dl("eu.badlion.net-1.8-4257-2 (2016-09-16)", "arenapvp_lobby_2016_2017_mountain_lion/eu.badlion.net-1.8-4257-2.zip"),
            new Dl("eu.badlion.net-1.8-4257-4 (2016-09-16)", "arenapvp_lobby_2016_2017_mountain_lion/eu.badlion.net-1.8-4257-4.zip"),
            new Dl("eu.badlion.net-1.8-4257-6 (2016-09-16)", "arenapvp_lobby_2016_2017_mountain_lion/eu.badlion.net-1.8-4257-6.zip"),
            new Dl("na.badlion.net-1.8-4315-2 (2016-10-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4315-2.zip"),
            new Dl("na.badlion.net-1.8-4315-4 (2016-10-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4315-4.zip"),
            new Dl("na.badlion.net-1.8-4315-6 (2016-10-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4315-6.zip"),
            new Dl("na.badlion.net-1.8-4315-8 (2016-10-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4315-8.zip"),
            new Dl("na.badlion.net-1.8-4315-10 (2016-10-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4315-10.zip"),
            new Dl("na.badlion.net-1.8-4315-13 (2016-10-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4315-13.zip"),
            new Dl("na.badlion.net-1.8-4315-15 (2016-10-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4315-15.zip"),
            new Dl("na.badlion.net-1.8-4315-18 (2016-10-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4315-18.zip"),
            new Dl("na.badlion.net-1.8-4753-2 (2017-01-10)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4753-2.zip"),
            new Dl("na.badlion.net-1.8-4753-4 (2017-01-10)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4753-4.zip"),
            new Dl("na.badlion.net-1.8-4753-6 (2017-01-10)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4753-6.zip"),
            new Dl("na.badlion.net-1.8.9-4840-2 (2017-01-22)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-4840-2.zip"),
            new Dl("na.badlion.net-1.8.9-4840-4 (2017-01-22)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-4840-4.zip"),
            new Dl("na.badlion.net-1.8-4918-2 (2017-02-07)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4918-2.zip"),
            new Dl("na.badlion.net-1.8-4918-4 (2017-02-07)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8-4918-4.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-2 (2017-02-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-4928-2.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-4 (2017-02-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-4928-4.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-6 (2017-02-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-4928-6.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-8 (2017-02-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-4928-8.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-10 (2017-02-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-4928-10.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-12 (2017-02-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-4928-12.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-14 (2017-02-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-4928-14.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-16 (2017-02-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-4928-16.zip"),
            new Dl("na.badlion.net-1.8.9-5534-2 (2017-07-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-5534-2.zip"),
            new Dl("na.badlion.net-1.8.9-5534-4 (2017-07-08)", "arenapvp_lobby_2016_2017_mountain_lion/na.badlion.net-1.8.9-5534-4.zip"),
            new Dl("eu.badlion.net-1.8.9-5725-2 (2017-07-21)", "arenapvp_lobby_2016_2017_mountain_lion/eu.badlion.net-1.8.9-5725-2.zip"),
            new Dl("eu.badlion.net-1.8.9-5725-4 (2017-07-21)", "arenapvp_lobby_2016_2017_mountain_lion/eu.badlion.net-1.8.9-5725-4.zip"),
            new Dl("eu.badlion.net-1.8.9-5725-6 (2017-07-21)", "arenapvp_lobby_2016_2017_mountain_lion/eu.badlion.net-1.8.9-5725-6.zip"),
        ],
        [
            rs("eu.badlion.net-1.8-4122", "2016-08-08 23:58:45 UTC"),
            rs("eu.badlion.net-1.8-4257", "2016-09-16 05:43:11 UTC"),
            rs("na.badlion.net-1.8-4315", "2016-10-08 21:22:49 UTC"),
            rs("na.badlion.net-1.8-4753", "2017-01-10 20:31:46 UTC"),
            rs("na.badlion.net-1.8.9-4840", "2017-01-22 01:23:55 UTC"),
            rs("na.badlion.net-1.8-4918", "2017-02-07 12:59:27 UTC"),
            rs("NA.BADLION.NET-1.8.9-4928", "2017-02-08 01:03:22 UTC"),
            rs("na.badlion.net-1.8.9-5534", "2017-07-08 16:51:57 UTC"),
            rs("eu.badlion.net-1.8.9-5725", "2017-07-21 07:05:07 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[0], "ArenaPvP Lobby (Season 15 Floating Islands)",
        [
            new Dl("Main download (merged)", "arenapvp_lobby_s15_floating_islands/merged.zip"),
            new Dl("na.badlion.net-1.8.9-6232-2 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-2.zip"),
            new Dl("na.badlion.net-1.8.9-6232-4 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-4.zip"),
            new Dl("na.badlion.net-1.8.9-6232-6 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-6.zip"),
            new Dl("na.badlion.net-1.8.9-6232-8 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-8.zip"),
            new Dl("na.badlion.net-1.8.9-6232-10 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-10.zip"),
            new Dl("na.badlion.net-1.8.9-6232-12 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-12.zip"),
            new Dl("na.badlion.net-1.8.9-6232-14 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-14.zip"),
            new Dl("na.badlion.net-1.8.9-6232-16 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-16.zip"),
            new Dl("na.badlion.net-1.8.9-6232-18 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-18.zip"),
            new Dl("na.badlion.net-1.8.9-6232-20 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-20.zip"),
            new Dl("na.badlion.net-1.8.9-6232-22 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-22.zip"),
            new Dl("na.badlion.net-1.8.9-6232-24 (2017-08-14)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6232-24.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-2 (2017-09-02)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.11.2-6549-2.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-4 (2017-09-02)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.11.2-6549-4.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-6 (2017-09-02)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.11.2-6549-6.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-8 (2017-09-02)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.11.2-6549-8.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-10 (2017-09-02)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.11.2-6549-10.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-12 (2017-09-02)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.11.2-6549-12.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-14 (2017-09-02)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.11.2-6549-14.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-16 (2017-09-02)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.11.2-6549-16.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-18 (2017-09-02)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.11.2-6549-18.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-20 (2017-09-02)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.11.2-6549-20.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-22 (2017-09-02)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.11.2-6549-22.zip"),
            new Dl("au.badlion.net-1.8.9-6604-2 (2017-09-05)", "arenapvp_lobby_s15_floating_islands/au.badlion.net-1.8.9-6604-2.zip"),
            new Dl("na.badlion.net-1.8.9-6631-2 (2017-09-07)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6631-2.zip"),
            new Dl("na.badlion.net-1.8.9-6631-4 (2017-09-07)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6631-4.zip"),
            new Dl("na.badlion.net-1.8.9-6632-4 (2017-09-07)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6632-4.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-2 (2017-09-09)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.8.9-6656-2.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-4 (2017-09-09)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.8.9-6656-4.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-6 (2017-09-09)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.8.9-6656-6.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-8 (2017-09-09)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.8.9-6656-8.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-10 (2017-09-09)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.8.9-6656-10.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-12 (2017-09-09)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.8.9-6656-12.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-14 (2017-09-09)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.8.9-6656-14.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-18 (2017-09-09)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.8.9-6656-18.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-20 (2017-09-09)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.8.9-6656-20.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-22 (2017-09-09)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net-1.8.9-6656-22.zip"),
            new Dl("na.badlion.net-1.8.9-6745-2 (2017-09-13)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6745-2.zip"),
            new Dl("na.badlion.net-1.8.9-6972-4 (2017-09-26)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6972-4.zip"),
            new Dl("na.badlion.net-1.8.9-6972-6 (2017-09-26)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6972-6.zip"),
            new Dl("na.badlion.net-1.8.9-6972-8 (2017-09-26)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6972-8.zip"),
            new Dl("na.badlion.net-1.8.9-6972-10 (2017-09-26)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6972-10.zip"),
            new Dl("na.badlion.net-1.8.9-6972-12 (2017-09-26)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-6972-12.zip"),
            new Dl("na.badlion.net-1.8.9-7323-2 (2017-10-15)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-7323-2.zip"),
            new Dl("na.badlion.net-1.8.9-7323-4 (2017-10-15)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-7323-4.zip"),
            new Dl("eu.badlion.net_25565-1.8.9-7371-2 (2017-10-18)", "arenapvp_lobby_s15_floating_islands/eu.badlion.net_25565-1.8.9-7371-2.zip"),
            new Dl("au.badlion.net-1.8.9-7446-2 (2017-10-21)", "arenapvp_lobby_s15_floating_islands/au.badlion.net-1.8.9-7446-2.zip"),
            new Dl("au.badlion.net-1.8.9-7446-4 (2017-10-21)", "arenapvp_lobby_s15_floating_islands/au.badlion.net-1.8.9-7446-4.zip"),
            new Dl("au.badlion.net-1.8.9-7446-6 (2017-10-21)", "arenapvp_lobby_s15_floating_islands/au.badlion.net-1.8.9-7446-6.zip"),
            new Dl("au.badlion.net-1.8.9-7446-8 (2017-10-21)", "arenapvp_lobby_s15_floating_islands/au.badlion.net-1.8.9-7446-8.zip"),
            new Dl("au.badlion.net-1.8.9-7446-10 (2017-10-21)", "arenapvp_lobby_s15_floating_islands/au.badlion.net-1.8.9-7446-10.zip"),
            new Dl("au.badlion.net-1.8.9-7446-12 (2017-10-21)", "arenapvp_lobby_s15_floating_islands/au.badlion.net-1.8.9-7446-12.zip"),
            new Dl("au.badlion.net-1.8.9-7446-14 (2017-10-21)", "arenapvp_lobby_s15_floating_islands/au.badlion.net-1.8.9-7446-14.zip"),
            new Dl("au.badlion.net_25565-1.8.9-7850-2 (2017-11-12)", "arenapvp_lobby_s15_floating_islands/au.badlion.net_25565-1.8.9-7850-2.zip"),
            new Dl("au.badlion.net_25565-1.8.9-7850-5 (2017-11-12)", "arenapvp_lobby_s15_floating_islands/au.badlion.net_25565-1.8.9-7850-5.zip"),
            new Dl("au.badlion.net_25565-1.8.9-7850-7 (2017-11-12)", "arenapvp_lobby_s15_floating_islands/au.badlion.net_25565-1.8.9-7850-7.zip"),
            new Dl("na.badlion.net-1.8.9-8841-2 (2018-01-15)", "arenapvp_lobby_s15_floating_islands/na.badlion.net-1.8.9-8841-2.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
            rs("eu.badlion.net-1.11.2-6549", "2017-09-02 13:55:43 UTC"),
            rs("au.badlion.net-1.8.9-6604", "2017-09-05 13:15:59 UTC"),
            rs("na.badlion.net-1.8.9-6631", "2017-09-07 18:33:26 UTC"),
            rs("na.badlion.net-1.8.9-6632", "2017-09-07 18:33:26 UTC"),
            rs("EU.BADLION.NET-1.8.9-6656", "2017-09-09 12:43:48 UTC"),
            rs("na.badlion.net-1.8.9-6745", "2017-09-13 04:01:51 UTC"),
            rs("na.badlion.net-1.8.9-6972", "2017-09-26 15:56:21 UTC"),
            rs("na.badlion.net-1.8.9-7323", "2017-10-15 21:38:48 UTC"),
            rs("eu.badlion.net_25565-1.8.9-7371", "2017-10-18 07:09:07 UTC"),
            rs("au.badlion.net-1.8.9-7446", "2017-10-21 04:40:30 UTC"),
            rs("au.badlion.net_25565-1.8.9-7850", "2017-11-12 01:08:35 UTC"),
            rs("na.badlion.net-1.8.9-8841", "2018-01-15 03:09:40 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[0], "Survival Games Beta Lobby (2015)",
        [
            new Dl("Main download (merged)", "survival_games_beta_lobby_2015/merged.zip"),
            new Dl("eu.badlion.net-1.8-1499-2 (2015-09-25)", "survival_games_beta_lobby_2015/eu.badlion.net-1.8-1499-2.zip"),
            new Dl("eu.badlion.net-1.8-2367-2 (2015-12-05)", "survival_games_beta_lobby_2015/eu.badlion.net-1.8-2367-2.zip"),
        ],
        [
            rs("eu.badlion.net-1.8-1499", "2015-09-25 05:37:03 UTC"),
            rs("eu.badlion.net-1.8-2367", "2015-12-05 12:38:24 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[0], "UHC 6.0 Waiting Lobby (2017)",
        [
            new Dl("Main download (merged)", "uhc_6_0_waiting_lobby_2017/merged.zip"),
            new Dl("na.badlion.net-1.8.9-6745-3 (2017-09-13)", "uhc_6_0_waiting_lobby_2017/na.badlion.net-1.8.9-6745-3.zip"),
            new Dl("na.badlion.net-1.8.9-6745-7 (2017-09-13)", "uhc_6_0_waiting_lobby_2017/na.badlion.net-1.8.9-6745-7.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6745", "2017-09-13 04:01:51 UTC"),
        ],
        true
    ),

    new BadMap(
        Game[1], "2015 Mega-World (Lobby + Arenas + Suburban FFA + KOTH)",
        [
            new Dl("Main download (merged)", "2015_mega_world/merged.zip"),
            new Dl("na.badlion.net-1.8-117-2 (2015-08-13)", "2015_mega_world/na.badlion.net-1.8-117-2.zip"),
            new Dl("na.badlion.net-1.8-422-2 (2015-08-16)", "2015_mega_world/na.badlion.net-1.8-422-2.zip"),
            new Dl("NA.BADLION.NET-1.8-1212-2 (2015-09-04)", "2015_mega_world/na.badlion.net-1.8-1212-2.zip"),
            new Dl("eu.badlion.net-1.8-1781-2 (2015-10-14)", "2015_mega_world/eu.badlion.net-1.8-1781-2.zip"),
            new Dl("eu.badlion.net-1.8-2023-2 (2015-11-01)", "2015_mega_world/eu.badlion.net-1.8-2023-2.zip"),
            new Dl("eu.badlion.net-1.8-2081-2 (2015-11-08)", "2015_mega_world/eu.badlion.net-1.8-2081-2.zip"),
            new Dl("na.badlion.net-1.8-2128-3 (2015-11-13)", "2015_mega_world/na.badlion.net-1.8-2128-3.zip"),
            new Dl("eu.badlion.net-1.8-2237-2 (2015-11-22)", "2015_mega_world/eu.badlion.net-1.8-2237-2.zip"),
            new Dl("eu.badlion.net-1.8-2238-2 (2015-11-22)", "2015_mega_world/eu.badlion.net-1.8-2238-2.zip"),
            new Dl("eu.badlion.net-1.8-2354-2 (2015-12-02)", "2015_mega_world/eu.badlion.net-1.8-2354-2.zip"),
        ],
        [
            rs("na.badlion.net-1.8-117", "2015-08-13 00:57:05 UTC"),
            rs("na.badlion.net-1.8-422", "2015-08-16 05:32:24 UTC"),
            rs("NA.BADLION.NET-1.8-1212", "2015-09-04 01:23:59 UTC"),
            rs("eu.badlion.net-1.8-1781", "2015-10-14 14:34:10 UTC"),
            rs("eu.badlion.net-1.8-2023", "2015-11-01 13:29:45 UTC"),
            rs("eu.badlion.net-1.8-2081", "2015-11-08 00:20:42 UTC"),
            rs("na.badlion.net-1.8-2128", "2015-11-13 01:26:37 UTC"),
            rs("eu.badlion.net-1.8-2237", "2015-11-22 13:49:18 UTC"),
            rs("eu.badlion.net-1.8-2238", "2015-11-22 14:20:34 UTC"),
            rs("eu.badlion.net-1.8-2354", "2015-12-02 18:46:33 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[1], "2015-2016 Winter Mega-World (Snowy Lodge + Kit Creation)",
        [
            new Dl("Main download (merged)", "2015_2016_winter_mega_world/merged.zip"),
            new Dl("na.badlion.net-1.8-2516-2 (2015-12-16)", "2015_2016_winter_mega_world/na.badlion.net-1.8-2516-2.zip"),
            new Dl("au.badlion.net-1.8-2931-2 (2016-02-01)", "2015_2016_winter_mega_world/au.badlion.net-1.8-2931-2.zip"),
        ],
        [
            rs("na.badlion.net-1.8-2516", "2015-12-16 21:34:17 UTC"),
            rs("au.badlion.net-1.8-2931", "2016-02-01 07:02:44 UTC"),
        ],
        true,
        "Same lobby as 2016 Winter Mega-World."
    ),
    new BadMap(
        Game[1], "2016 Winter Mega-World (Snowy Lodge + Arenas)",
        [
            new Dl("Main download (merged)", "2016_winter_mega_world/merged.zip"),
            new Dl("na.badlion.net-1.8-2908-2 (2016-01-30)", "2016_winter_mega_world/na.badlion.net-1.8-2908-2.zip"),
            new Dl("eu.badlion.net-1.8-2966-2 (2016-02-05)", "2016_winter_mega_world/eu.badlion.net-1.8-2966-2.zip"),
            new Dl("na.badlion.net-1.8-3023-2 (2016-02-11)", "2016_winter_mega_world/na.badlion.net-1.8-3023-2.zip"),
        ],
        [
            rs("na.badlion.net-1.8-2908", "2016-01-30 21:36:06 UTC"),
            rs("eu.badlion.net-1.8-2966", "2016-02-05 15:52:13 UTC"),
            rs("na.badlion.net-1.8-3023", "2016-02-11 17:23:32 UTC"),
        ],
        true,
        "Same lobby as 2015-2016 Winter Mega-World."
    ),
    new BadMap(
        Game[1], "2016 Mega-World (Floating Lodge + Arenas)",
        [
            new Dl("Main download (merged)", "2016_mega_world/merged.zip"),
            new Dl("eu.badlion.net-1.8-3539-2 (2016-04-15)", "2016_mega_world/eu.badlion.net-1.8-3539-2.zip"),
            new Dl("na.badlion.net-1.8-3576-3 (2016-04-22)", "2016_mega_world/na.badlion.net-1.8-3576-3.zip"),
            new Dl("na.badlion.net-1.8-3576-5 (2016-04-22)", "2016_mega_world/na.badlion.net-1.8-3576-5.zip"),
            new Dl("na.badlion.net-1.8-3959-2 (2016-07-04)", "2016_mega_world/na.badlion.net-1.8-3959-2.zip"),
        ],
        [
            rs("eu.badlion.net-1.8-3539", "2016-04-15 22:04:46 UTC"),
            rs("na.badlion.net-1.8-3576", "2016-04-22 03:01:00 UTC"),
            rs("na.badlion.net-1.8-3959", "2016-07-04 17:45:33 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[1], "S15 Multi-Arena (Savannah, Colour, Winter, Pine_Forest)",
        [
            new Dl("Main download (merged)", "s15_multi_arena/merged.zip"),
            new Dl("na.badlion.net-1.8.9-6631-3 (2017-09-07)", "s15_multi_arena/na.badlion.net-1.8.9-6631-3.zip"),
            new Dl("na.badlion.net-1.8.9-6632-3 (2017-09-07)", "s15_multi_arena/na.badlion.net-1.8.9-6632-3.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6631", "2017-09-07 18:33:26 UTC"),
            rs("na.badlion.net-1.8.9-6632", "2017-09-07 18:33:26 UTC"),
        ],
        true,
        "Contains multiple arenas in one world (Savannah_2, Savannah, Colour, Winter, Pine_Forest); needs reprocessing/splitting."
    ),
    new BadMap(
        Game[1], "Multi-Arena (Desert + Dark-Oak Starburst)",
        [
            new Dl("na.badlion.net-1.8-4315-3 (2016-10-08)", "multi_arena_desert_starburst/na.badlion.net-1.8-4315-3.zip"),
        ],
        [
            rs("na.badlion.net-1.8-4315", "2016-10-08 21:22:49 UTC"),
        ],
        false,
        "Contains multiple arenas in one world; needs reprocessing/splitting."
    ),
    new BadMap(
        Game[1], "Area_51",
        [
            new Dl("na.badlion.net-1.8.9-6972-5 (2017-09-26)", "area_51/na.badlion.net-1.8.9-6972-5.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6972", "2017-09-26 15:56:21 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Badlion Football Stadium",
        [
            new Dl("eu.badlion.net-1.8-4122-3 (2016-08-08)", "badlion_football_stadium/eu.badlion.net-1.8-4122-3.zip"),
        ],
        [
            rs("eu.badlion.net-1.8-4122", "2016-08-08 23:58:45 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Calm_Forest",
        [
            new Dl("na.badlion.net-1.8-4753-3 (2017-01-10)", "calm_forest/na.badlion.net-1.8-4753-3.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-15 (2017-02-08)", "calm_forest/na.badlion.net-1.8.9-4928-15.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-5 (2017-09-02)", "calm_forest/eu.badlion.net-1.11.2-6549-5.zip"),
        ],
        [
            rs("na.badlion.net-1.8-4753", "2017-01-10 20:31:46 UTC"),
            rs("NA.BADLION.NET-1.8.9-4928", "2017-02-08 01:03:22 UTC"),
            rs("eu.badlion.net-1.11.2-6549", "2017-09-02 13:55:43 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Castle Gate Canyon Courtyard",
        [
            new Dl("eu.badlion.net-1.8-4257-5 (2016-09-16)", "castle_gate_canyon_courtyard/eu.badlion.net-1.8-4257-5.zip"),
        ],
        [
            rs("eu.badlion.net-1.8-4257", "2016-09-16 05:43:11 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Cliffside",
        [
            new Dl("au.badlion.net_25565-1.8.9-7850-6 (2017-11-12)", "cliffside/au.badlion.net_25565-1.8.9-7850-6.zip"),
        ],
        [
            rs("au.badlion.net_25565-1.8.9-7850", "2017-11-12 01:08:35 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Colour",
        [
            new Dl("Main download (merged)", "colour/merged.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-11 (2017-09-09)", "colour/eu.badlion.net-1.8.9-6656-11.zip"),
            new Dl("au.badlion.net-1.8.9-7446-3 (2017-10-21)", "colour/au.badlion.net-1.8.9-7446-3.zip"),
        ],
        [
            rs("EU.BADLION.NET-1.8.9-6656", "2017-09-09 12:43:48 UTC"),
            rs("au.badlion.net-1.8.9-7446", "2017-10-21 04:40:30 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[1], "Colour (Unmerged)",
        [
            new Dl("eu.badlion.net-1.8.9-5725-3 (2017-07-21)", "colour_unmerged/eu.badlion.net-1.8.9-5725-3.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-9 (2017-09-02)", "colour_unmerged/eu.badlion.net-1.11.2-6549-9.zip"),
        ],
        [
            rs("eu.badlion.net-1.8.9-5725", "2017-07-21 07:05:07 UTC"),
            rs("eu.badlion.net-1.11.2-6549", "2017-09-02 13:55:43 UTC"),
        ],
        false,
        "Same map as Colour."
    ),
    new BadMap(
        Game[1], "Desert",
        [
            new Dl("eu.badlion.net-1.11.2-6549-11 (2017-09-02)", "desert/eu.badlion.net-1.11.2-6549-11.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-3 (2017-09-09)", "desert/eu.badlion.net-1.8.9-6656-3.zip"),
        ],
        [
            rs("eu.badlion.net-1.11.2-6549", "2017-09-02 13:55:43 UTC"),
            rs("EU.BADLION.NET-1.8.9-6656", "2017-09-09 12:43:48 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Electricity",
        [
            new Dl("na.badlion.net-1.8.9-6232-17 (2017-08-14)", "electricity/na.badlion.net-1.8.9-6232-17.zip"),
            new Dl("na.badlion.net-1.8.9-6232-21 (2017-08-14)", "electricity/na.badlion.net-1.8.9-6232-21.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Ender",
        [
            new Dl("Main download (merged)", "ender/merged.zip"),
            new Dl("na.badlion.net-1.8.9-7323-3 (2017-10-15)", "ender/na.badlion.net-1.8.9-7323-3.zip"),
            new Dl("au.badlion.net-1.8.9-7446-9 (2017-10-21)", "ender/au.badlion.net-1.8.9-7446-9.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-7323", "2017-10-15 21:38:48 UTC"),
            rs("au.badlion.net-1.8.9-7446", "2017-10-21 04:40:30 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[1], "Ender (Unmerged)",
        [
            new Dl("NA.BADLION.NET-1.8.9-4928-7 (2017-02-08)", "ender_unmerged/na.badlion.net-1.8.9-4928-7.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-7 (2017-09-02)", "ender_unmerged/eu.badlion.net-1.11.2-6549-7.zip"),
        ],
        [
            rs("NA.BADLION.NET-1.8.9-4928", "2017-02-08 01:03:22 UTC"),
            rs("eu.badlion.net-1.11.2-6549", "2017-09-02 13:55:43 UTC"),
        ],
        false,
        "Same map as Ender."
    ),
    new BadMap(
        Game[1], "Fall_Forest",
        [
            new Dl("na.badlion.net-1.8-4315-12 (2016-10-08)", "fall_forest/na.badlion.net-1.8-4315-12.zip"),
            new Dl("na.badlion.net-1.8.9-4840-3 (2017-01-22)", "fall_forest/na.badlion.net-1.8.9-4840-3.zip"),
            new Dl("au.badlion.net-1.8.9-7446-11 (2017-10-21)", "fall_forest/au.badlion.net-1.8.9-7446-11.zip"),
        ],
        [
            rs("na.badlion.net-1.8-4315", "2016-10-08 21:22:49 UTC"),
            rs("na.badlion.net-1.8.9-4840", "2017-01-22 01:23:55 UTC"),
            rs("au.badlion.net-1.8.9-7446", "2017-10-21 04:40:30 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Fall_Trees",
        [
            new Dl("Main download (merged)", "fall_trees/merged.zip"),
            new Dl("na.badlion.net-1.8.9-6232-23 (2017-08-14)", "fall_trees/na.badlion.net-1.8.9-6232-23.zip"),
            new Dl("na.badlion.net-1.8.9-6972-9 (2017-09-26)", "fall_trees/na.badlion.net-1.8.9-6972-9.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
            rs("na.badlion.net-1.8.9-6972", "2017-09-26 15:56:21 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[1], "Fantasy_Forest",
        [
            new Dl("na.badlion.net-1.8.9-6232-19 (2017-08-14)", "fantasy_forest/na.badlion.net-1.8.9-6232-19.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Flat Grass Plains (128x128)",
        [
            new Dl("NA.BADLION.NET-1.8.9-4928-3 (2017-02-08)", "flat_grass_plains_128x128/na.badlion.net-1.8.9-4928-3.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-9 (2017-02-08)", "flat_grass_plains_128x128/na.badlion.net-1.8.9-4928-9.zip"),
        ],
        [
            rs("NA.BADLION.NET-1.8.9-4928", "2017-02-08 01:03:22 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Gallery",
        [
            new Dl("Main download (merged)", "gallery/merged.zip"),
            new Dl("na.badlion.net-1.8.9-6232-7 (2017-08-14)", "gallery/na.badlion.net-1.8.9-6232-7.zip"),
            new Dl("au.badlion.net_25565-1.8.9-7850-3 (2017-11-12)", "gallery/au.badlion.net_25565-1.8.9-7850-3.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
            rs("au.badlion.net_25565-1.8.9-7850", "2017-11-12 01:08:35 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[1], "Gallery (Unmerged)",
        [
            new Dl("eu.badlion.net_25565-1.8.9-7371-3 (2017-10-18)", "gallery_unmerged/eu.badlion.net_25565-1.8.9-7371-3.zip"),
        ],
        [
            rs("eu.badlion.net_25565-1.8.9-7371", "2017-10-18 07:09:07 UTC"),
        ],
        false,
        "Same map as Gallery."
    ),
    new BadMap(
        Game[1], "Jungle",
        [
            new Dl("na.badlion.net-1.8-4315-7 (2016-10-08)", "jungle/na.badlion.net-1.8-4315-7.zip"),
            new Dl("na.badlion.net-1.8-4753-5 (2017-01-10)", "jungle/na.badlion.net-1.8-4753-5.zip"),
            new Dl("na.badlion.net-1.8.9-6232-9 (2017-08-14)", "jungle/na.badlion.net-1.8.9-6232-9.zip"),
        ],
        [
            rs("na.badlion.net-1.8-4315", "2016-10-08 21:22:49 UTC"),
            rs("na.badlion.net-1.8-4753", "2017-01-10 20:31:46 UTC"),
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Lionshine",
        [
            new Dl("au.badlion.net-1.8.9-7446-13 (2017-10-21)", "lionshine/au.badlion.net-1.8.9-7446-13.zip"),
        ],
        [
            rs("au.badlion.net-1.8.9-7446", "2017-10-21 04:40:30 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Pine_Forest",
        [
            new Dl("eu.badlion.net-1.11.2-6549-19 (2017-09-02)", "pine_forest/eu.badlion.net-1.11.2-6549-19.zip"),
        ],
        [
            rs("eu.badlion.net-1.11.2-6549", "2017-09-02 13:55:43 UTC"),
        ],
        false,
        "Sub-split from S15 Multi-Arena (not merged)."
    ),
    new BadMap(
        Game[1], "Pine_Forest (Unmerged)",
        [
            new Dl("na.badlion.net-1.8-4315-5 (2016-10-08)", "pine_forest_unmerged/na.badlion.net-1.8-4315-5.zip"),
        ],
        [
            rs("na.badlion.net-1.8-4315", "2016-10-08 21:22:49 UTC"),
        ],
        false,
        "Same map as Pine_Forest."
    ),
    new BadMap(
        Game[1], "Purple (+ Railroad & The_Time_Gate)",
        [
            new Dl("Main download (merged)", "purple_multi_arena/merged.zip"),
            new Dl("na.badlion.net-1.8.9-6631-5 (2017-09-07)", "purple_multi_arena/na.badlion.net-1.8.9-6631-5.zip"),
            new Dl("na.badlion.net-1.8.9-6632-5 (2017-09-07)", "purple_multi_arena/na.badlion.net-1.8.9-6632-5.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6631", "2017-09-07 18:33:26 UTC"),
            rs("na.badlion.net-1.8.9-6632", "2017-09-07 18:33:26 UTC"),
        ],
        true,
        "Includes multi-arena chunks from Railroad and The_Time_Gate."
    ),
    new BadMap(
        Game[1], "Railroad",
        [
            new Dl("na.badlion.net-1.8-4315-14 (2016-10-08)", "railroad/na.badlion.net-1.8-4315-14.zip"),
            new Dl("na.badlion.net-1.8.9-6232-15 (2017-08-14)", "railroad/na.badlion.net-1.8.9-6232-15.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-15 (2017-09-09)", "railroad/eu.badlion.net-1.8.9-6656-15.zip"),
        ],
        [
            rs("na.badlion.net-1.8-4315", "2016-10-08 21:22:49 UTC"),
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
            rs("EU.BADLION.NET-1.8.9-6656", "2017-09-09 12:43:48 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Red_Desert",
        [
            new Dl("na.badlion.net-1.8.9-6232-13 (2017-08-14)", "red_desert/na.badlion.net-1.8.9-6232-13.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Rocky (SkyWars 1v1)",
        [
            new Dl("EU.BADLION.NET-1.8.9-6656-23 (2017-09-09)", "rocky_skywars_1v1/eu.badlion.net-1.8.9-6656-23.zip"),
        ],
        [
            rs("EU.BADLION.NET-1.8.9-6656", "2017-09-09 12:43:48 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Savannah",
        [
            new Dl("EU.BADLION.NET-1.8.9-6656-5 (2017-09-09)", "savannah/eu.badlion.net-1.8.9-6656-5.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-7 (2017-09-09)", "savannah/eu.badlion.net-1.8.9-6656-7.zip"),
        ],
        [
            rs("EU.BADLION.NET-1.8.9-6656", "2017-09-09 12:43:48 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Savannah_2",
        [
            new Dl("Main download (merged)", "savannah_2/merged.zip"),
            new Dl("na.badlion.net-1.8.9-6232-11 (2017-08-14)", "savannah_2/na.badlion.net-1.8.9-6232-11.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-21 (2017-09-02)", "savannah_2/eu.badlion.net-1.11.2-6549-21.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
            rs("eu.badlion.net-1.11.2-6549", "2017-09-02 13:55:43 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[1], "Savannah_2 (Unmerged)",
        [
            new Dl("eu.badlion.net-1.8-4257-3 (2016-09-16)", "savannah_2_unmerged/eu.badlion.net-1.8-4257-3.zip"),
            new Dl("na.badlion.net-1.8.9-6232-3 (2017-08-14)", "savannah_2_unmerged/na.badlion.net-1.8.9-6232-3.zip"),
            new Dl("au.badlion.net-1.8.9-7446-5 (2017-10-21)", "savannah_2_unmerged/au.badlion.net-1.8.9-7446-5.zip"),
        ],
        [
            rs("eu.badlion.net-1.8-4257", "2016-09-16 05:43:11 UTC"),
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
            rs("au.badlion.net-1.8.9-7446", "2017-10-21 04:40:30 UTC"),
        ],
        false,
        "Same map as Savannah_2."
    ),
    new BadMap(
        Game[1], "Side_Beach",
        [
            new Dl("na.badlion.net-1.8-4315-11 (2016-10-08)", "side_beach/na.badlion.net-1.8-4315-11.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-5 (2017-02-08)", "side_beach/na.badlion.net-1.8.9-4928-5.zip"),
            new Dl("na.badlion.net-1.8.9-5534-3 (2017-07-08)", "side_beach/na.badlion.net-1.8.9-5534-3.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-3 (2017-09-02)", "side_beach/eu.badlion.net-1.11.2-6549-3.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-17 (2017-09-02)", "side_beach/eu.badlion.net-1.11.2-6549-17.zip"),
        ],
        [
            rs("na.badlion.net-1.8-4315", "2016-10-08 21:22:49 UTC"),
            rs("NA.BADLION.NET-1.8.9-4928", "2017-02-08 01:03:22 UTC"),
            rs("na.badlion.net-1.8.9-5534", "2017-07-08 16:51:57 UTC"),
            rs("eu.badlion.net-1.11.2-6549", "2017-09-02 13:55:43 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Simple_Desert",
        [
            new Dl("EU.BADLION.NET-1.8.9-6656-21 (2017-09-09)", "simple_desert/eu.badlion.net-1.8.9-6656-21.zip"),
        ],
        [
            rs("EU.BADLION.NET-1.8.9-6656", "2017-09-09 12:43:48 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Swift",
        [
            new Dl("au.badlion.net-1.8.9-7446-7 (2017-10-21)", "swift/au.badlion.net-1.8.9-7446-7.zip"),
        ],
        [
            rs("au.badlion.net-1.8.9-7446", "2017-10-21 04:40:30 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "The_Show",
        [
            new Dl("na.badlion.net-1.8.9-6972-7 (2017-09-26)", "the_show/na.badlion.net-1.8.9-6972-7.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6972", "2017-09-26 15:56:21 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Trails",
        [
            new Dl("na.badlion.net-1.8.9-6232-5 (2017-08-14)", "trails/na.badlion.net-1.8.9-6232-5.zip"),
            new Dl("EU.BADLION.NET-1.8.9-6656-19 (2017-09-09)", "trails/eu.badlion.net-1.8.9-6656-19.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6232", "2017-08-14 16:51:10 UTC"),
            rs("EU.BADLION.NET-1.8.9-6656", "2017-09-09 12:43:48 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Valley_River (Pre-S15)",
        [
            new Dl("Main download (merged)", "valley_river_pre_s15/merged.zip"),
            new Dl("NA.BADLION.NET-1.8.9-4928-11 (2017-02-08)", "valley_river_pre_s15/na.badlion.net-1.8.9-4928-11.zip"),
            new Dl("eu.badlion.net-1.8.9-5725-5 (2017-07-21)", "valley_river_pre_s15/eu.badlion.net-1.8.9-5725-5.zip"),
        ],
        [
            rs("NA.BADLION.NET-1.8.9-4928", "2017-02-08 01:03:22 UTC"),
            rs("eu.badlion.net-1.8.9-5725", "2017-07-21 07:05:07 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[1], "Valley_River (Unmerged)",
        [
            new Dl("eu.badlion.net-1.11.2-6549-13 (2017-09-02)", "valley_river_unmerged/eu.badlion.net-1.11.2-6549-13.zip"),
            new Dl("na.badlion.net-1.8.9-8841-3 (2018-01-15)", "valley_river_unmerged/na.badlion.net-1.8.9-8841-3.zip"),
        ],
        [
            rs("eu.badlion.net-1.11.2-6549", "2017-09-02 13:55:43 UTC"),
            rs("na.badlion.net-1.8.9-8841", "2018-01-15 03:09:40 UTC"),
        ],
        false,
        "Same map as Valley_River (Pre-S15)."
    ),
    new BadMap(
        Game[1], "Venice Canal Street",
        [
            new Dl("na.badlion.net-1.8-4315-16 (2016-10-08)", "venice_canal_street/na.badlion.net-1.8-4315-16.zip"),
        ],
        [
            rs("na.badlion.net-1.8-4315", "2016-10-08 21:22:49 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "War",
        [
            new Dl("EU.BADLION.NET-1.8.9-6656-13 (2017-09-09)", "war/eu.badlion.net-1.8.9-6656-13.zip"),
            new Dl("na.badlion.net-1.8.9-6972-11 (2017-09-26)", "war/na.badlion.net-1.8.9-6972-11.zip"),
        ],
        [
            rs("EU.BADLION.NET-1.8.9-6656", "2017-09-09 12:43:48 UTC"),
            rs("na.badlion.net-1.8.9-6972", "2017-09-26 15:56:21 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "White Mandala Floor",
        [
            new Dl("na.badlion.net-1.8-4315-17 (2016-10-08)", "white_mandala_floor/na.badlion.net-1.8-4315-17.zip"),
            new Dl("na.badlion.net-1.8-4918-3 (2017-02-07)", "white_mandala_floor/na.badlion.net-1.8-4918-3.zip"),
        ],
        [
            rs("na.badlion.net-1.8-4315", "2016-10-08 21:22:49 UTC"),
            rs("na.badlion.net-1.8-4918", "2017-02-07 12:59:27 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[1], "Winter",
        [
            new Dl("EU.BADLION.NET-1.8.9-6656-9 (2017-09-09)", "winter/eu.badlion.net-1.8.9-6656-9.zip"),
        ],
        [
            rs("EU.BADLION.NET-1.8.9-6656", "2017-09-09 12:43:48 UTC"),
        ],
        false,
        "Sub-split from S15 Multi-Arena (not merged)."
    ),
    new BadMap(
        Game[1], "Winter (Unmerged)",
        [
            new Dl("na.badlion.net-1.8-4315-9 (2016-10-08)", "winter_unmerged/na.badlion.net-1.8-4315-9.zip"),
        ],
        [
            rs("na.badlion.net-1.8-4315", "2016-10-08 21:22:49 UTC"),
        ],
        false,
        "Same map as Winter."
    ),
    new BadMap(
        Game[1], "Winter_2",
        [
            new Dl("NA.BADLION.NET-1.8.9-4928-13 (2017-02-08)", "winter_2/na.badlion.net-1.8.9-4928-13.zip"),
            new Dl("eu.badlion.net-1.11.2-6549-15 (2017-09-02)", "winter_2/eu.badlion.net-1.11.2-6549-15.zip"),
        ],
        [
            rs("NA.BADLION.NET-1.8.9-4928", "2017-02-08 01:03:22 UTC"),
            rs("eu.badlion.net-1.11.2-6549", "2017-09-02 13:55:43 UTC"),
        ],
        false
    ),

    new BadMap(
        Game[2], "Mushroom Gorge",
        [
            new Dl("na.badlion.net-1.8.9-5205-2 (2017-06-17)", "mushroom_gorge/na.badlion.net-1.8.9-5205-2.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-5205", "2017-06-17 01:29:09 UTC"),
        ],
        false
    ),

    new BadMap(
        Game[3], "Alaskan Village",
        [
            new Dl("eu.badlion.net-1.8-2367-3 (2015-12-05)", "alaskan_village/eu.badlion.net-1.8-2367-3.zip"),
        ],
        [
            rs("eu.badlion.net-1.8-2367", "2015-12-05 12:38:24 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[3], "Turbulence",
        [
            new Dl("eu.badlion.net-1.8-1499-3 (2015-09-25)", "turbulence/eu.badlion.net-1.8-1499-3.zip"),
        ],
        [
            rs("eu.badlion.net-1.8-1499", "2015-09-25 05:37:03 UTC"),
        ],
        false
    ),

    new BadMap(
        Game[4], "UHC 6.0 Practice Arena (Partial NE Corner)",
        [
            new Dl("Main download (merged)", "uhc_6_0_practice_arena_ne/merged.zip"),
            new Dl("na.badlion.net-1.8.9-6745-4 (2017-09-13)", "uhc_6_0_practice_arena_ne/na.badlion.net-1.8.9-6745-4.zip"),
            new Dl("na.badlion.net-1.8.9-6745-6 (2017-09-13)", "uhc_6_0_practice_arena_ne/na.badlion.net-1.8.9-6745-6.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6745", "2017-09-13 04:01:51 UTC"),
        ],
        true
    ),
    new BadMap(
        Game[4], "UHC 6.0 Practice Arena (Partial SW Desert, Unmerged)",
        [
            new Dl("na.badlion.net-1.8.9-6745-5 (2017-09-13)", "uhc_6_0_practice_arena_sw_unmerged/na.badlion.net-1.8.9-6745-5.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6745", "2017-09-13 04:01:51 UTC"),
        ],
        false,
        "Same arena as UHC 6.0 Practice Arena (Partial NE Corner); to merge later."
    ),
    new BadMap(
        Game[4], "UHC FFA - Red Walls River (2016)",
        [
            new Dl("na.badlion.net-1.8-3576-2 (2016-04-22)", "uhc_ffa_2016_red_walls_river/na.badlion.net-1.8-3576-2.zip"),
        ],
        [
            rs("na.badlion.net-1.8-3576", "2016-04-22 03:01:00 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[4], "UHC FFA - Circular Forest & River",
        [
            new Dl("na.badlion.net-1.8.9-6972-2 (2017-09-26)", "uhc_ffa_circular_forest_river/na.badlion.net-1.8.9-6972-2.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6972", "2017-09-26 15:56:21 UTC"),
        ],
        false
    ),
    new BadMap(
        Game[4], "UHC FFA - Square Forest & Lakes",
        [
            new Dl("na.badlion.net-1.8.9-6126-2 (2017-08-10)", "uhc_ffa_square_forest_lakes/na.badlion.net-1.8.9-6126-2.zip"),
        ],
        [
            rs("na.badlion.net-1.8.9-6126", "2017-08-10 00:47:14 UTC"),
        ],
        false
    ),
];

export const BADLION_TAGS: ITagsMeta = new Map(Object.entries({
    "game": Game,
    "merged": ["true", "false"],
}));
