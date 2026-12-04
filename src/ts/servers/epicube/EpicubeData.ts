import { ITagsMeta } from "@/ts/server/IServerMeta";
import { EpicubeMap as EpiMap, ReplaySource } from "./EpicubeMap";
import { Download as Dl } from "@/ts/server/ServerMap";

const Game: Array<string> = [
    "Lobby",
    "Arrow",
    "BuildWar",
    "DiscoSheep",
    "EpicSmash",
    "Fallen Kingdoms",
    "FightClub",
    "Hunger Games",
    "IceRunner",
    "KOTH",
    "MLG Rush",
    "PayDay",
    "Pitchout",
    "PvPSwap",
    "Rush",
    "SheepWars",
    "SkyFall",
    "Survivor",
    "Totem",
    "UHC",
    "Inconnu",
];

function rs(replay: string, date: string): ReplaySource {
    return { replay, date };
}

export const EPICUBE_MAPS: Array<EpiMap> = [
    new EpiMap(
        Game[0], "Spawn",
        [
            new Dl("Téléchargement principal (fusionné)", "spawn/merged.zip"),
            new Dl("play.epicube.fr-1.8-139-1 (2015-08-13)", "spawn/play.epicube.fr-1.8-139-1.zip"),
            new Dl("play.epicube.fr-1.8-139-3 (2015-08-13)", "spawn/play.epicube.fr-1.8-139-3.zip"),
            new Dl("play.epicube.fr-1.8-211-1 (2015-08-14)", "spawn/play.epicube.fr-1.8-211-1.zip"),
            new Dl("play.epicube.fr-1.8-211-3 (2015-08-14)", "spawn/play.epicube.fr-1.8-211-3.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-254-1 (2015-08-14)", "spawn/play.epicube.fr-1.8-254-1.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-254-20 (2015-08-14)", "spawn/play.epicube.fr-1.8-254-20.zip"),
            new Dl("play.epicube.fr-1.8-732-1 (2015-08-14)", "spawn/play.epicube.fr-1.8-732-1.zip"),
            new Dl("play.epicube.fr-1.8-334-1 (2015-08-15)", "spawn/play.epicube.fr-1.8-334-1.zip"),
            new Dl("play.epicube.fr-1.8-347-1 (2015-08-15)", "spawn/play.epicube.fr-1.8-347-1.zip"),
            new Dl("play.epicube.fr-1.8-347-3 (2015-08-15)", "spawn/play.epicube.fr-1.8-347-3.zip"),
            new Dl("play.epicube.fr-1.8-347-5 (2015-08-15)", "spawn/play.epicube.fr-1.8-347-5.zip"),
            new Dl("play.epicube.fr-1.8-600-1 (2015-08-15)", "spawn/play.epicube.fr-1.8-600-1.zip"),
            new Dl("play.epicube.fr-1.8-600-3 (2015-08-15)", "spawn/play.epicube.fr-1.8-600-3.zip"),
            new Dl("play.epicube.fr-1.8-600-5 (2015-08-15)", "spawn/play.epicube.fr-1.8-600-5.zip"),
            new Dl("play.epicube.fr-1.8-600-7 (2015-08-15)", "spawn/play.epicube.fr-1.8-600-7.zip"),
            new Dl("play.epicube.fr-1.8-600-9 (2015-08-15)", "spawn/play.epicube.fr-1.8-600-9.zip"),
            new Dl("play.epicube.fr-1.8-449-1 (2015-08-16)", "spawn/play.epicube.fr-1.8-449-1.zip"),
            new Dl("play.epicube.fr-1.8-449-3 (2015-08-16)", "spawn/play.epicube.fr-1.8-449-3.zip"),
            new Dl("play.epicube.fr-1.8-449-5 (2015-08-16)", "spawn/play.epicube.fr-1.8-449-5.zip"),
            new Dl("play.epicube.fr-1.8-449-7 (2015-08-16)", "spawn/play.epicube.fr-1.8-449-7.zip"),
            new Dl("play.epicube.fr-1.8-449-9 (2015-08-16)", "spawn/play.epicube.fr-1.8-449-9.zip"),
            new Dl("play.epicube.fr-1.8-449-11 (2015-08-16)", "spawn/play.epicube.fr-1.8-449-11.zip"),
            new Dl("play.epicube.fr-1.8-455-1 (2015-08-16)", "spawn/play.epicube.fr-1.8-455-1.zip"),
            new Dl("play.epicube.fr-1.8-455-3 (2015-08-16)", "spawn/play.epicube.fr-1.8-455-3.zip"),
            new Dl("play.epicube.fr-1.8-456-1 (2015-08-16)", "spawn/play.epicube.fr-1.8-456-1.zip"),
            new Dl("play.epicube.fr-1.8-456-3 (2015-08-16)", "spawn/play.epicube.fr-1.8-456-3.zip"),
            new Dl("play.epicube.fr-1.8-623-1 (2015-08-18)", "spawn/play.epicube.fr-1.8-623-1.zip"),
            new Dl("play.epicube.fr-1.8-623-3 (2015-08-18)", "spawn/play.epicube.fr-1.8-623-3.zip"),
            new Dl("play.epicube.fr-1.8-623-5 (2015-08-18)", "spawn/play.epicube.fr-1.8-623-5.zip"),
            new Dl("play.epicube.fr-1.8-623-7 (2015-08-18)", "spawn/play.epicube.fr-1.8-623-7.zip"),
            new Dl("play.epicube.fr-1.8-623-9 (2015-08-18)", "spawn/play.epicube.fr-1.8-623-9.zip"),
            new Dl("play.epicube.fr-1.8-623-11 (2015-08-18)", "spawn/play.epicube.fr-1.8-623-11.zip"),
            new Dl("play.epicube.fr-1.8-623-13 (2015-08-18)", "spawn/play.epicube.fr-1.8-623-13.zip"),
            new Dl("play.epicube.fr-1.8-670-1 (2015-08-19)", "spawn/play.epicube.fr-1.8-670-1.zip"),
            new Dl("play.epicube.fr-1.8-843-1 (2015-08-23)", "spawn/play.epicube.fr-1.8-843-1.zip"),
            new Dl("play.epicube.fr-1.8-843-3 (2015-08-23)", "spawn/play.epicube.fr-1.8-843-3.zip"),
            new Dl("play.epicube.fr-1.8-843-5 (2015-08-23)", "spawn/play.epicube.fr-1.8-843-5.zip"),
            new Dl("play.epicube.fr-1.8-843-7 (2015-08-23)", "spawn/play.epicube.fr-1.8-843-7.zip"),
            new Dl("play.epicube.fr-1.8-842-1 (2015-08-23)", "spawn/play.epicube.fr-1.8-842-1.zip"),
            new Dl("play.epicube.fr-1.8-842-3 (2015-08-23)", "spawn/play.epicube.fr-1.8-842-3.zip"),
            new Dl("play.epicube.fr-1.8-887-1 (2015-08-24)", "spawn/play.epicube.fr-1.8-887-1.zip"),
            new Dl("play.epicube.fr-1.8-887-3 (2015-08-24)", "spawn/play.epicube.fr-1.8-887-3.zip"),
            new Dl("play.epicube.fr-1.8-885-1 (2015-08-24)", "spawn/play.epicube.fr-1.8-885-1.zip"),
            new Dl("play.epicube.fr-1.8-885-3 (2015-08-24)", "spawn/play.epicube.fr-1.8-885-3.zip"),
            new Dl("play.epicube.fr-1.8-957-1 (2015-08-26)", "spawn/play.epicube.fr-1.8-957-1.zip"),
            new Dl("play.epicube.fr-1.8-957-3 (2015-08-26)", "spawn/play.epicube.fr-1.8-957-3.zip"),
            new Dl("play.epicube.fr-1.8-974-1 (2015-08-27)", "spawn/play.epicube.fr-1.8-974-1.zip"),
            new Dl("play.epicube.fr-1.8-974-3 (2015-08-27)", "spawn/play.epicube.fr-1.8-974-3.zip"),
            new Dl("play.epicube.fr-1.8-977-1 (2015-08-27)", "spawn/play.epicube.fr-1.8-977-1.zip"),
            new Dl("play.epicube.fr-1.8-977-3 (2015-08-27)", "spawn/play.epicube.fr-1.8-977-3.zip"),
            new Dl("play.epicube.fr-1.8-1163-1 (2015-09-01)", "spawn/play.epicube.fr-1.8-1163-1.zip"),
            new Dl("play.epicube.fr-1.8-1201-1 (2015-09-03)", "spawn/play.epicube.fr-1.8-1201-1.zip"),
            new Dl("play.epicube.fr-1.8-1201-3 (2015-09-03)", "spawn/play.epicube.fr-1.8-1201-3.zip"),
            new Dl("play.epicube.fr-1.8-1240-2 (2015-09-05)", "spawn/play.epicube.fr-1.8-1240-2.zip"),
            new Dl("play.epicube.fr-1.8-1389-1 (2015-09-16)", "spawn/play.epicube.fr-1.8-1389-1.zip"),
            new Dl("play.epicube.fr-1.8-1389-3 (2015-09-16)", "spawn/play.epicube.fr-1.8-1389-3.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-1428-1 (2015-09-19)", "spawn/play.epicube.fr-1.8-1428-1.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-1428-3 (2015-09-19)", "spawn/play.epicube.fr-1.8-1428-3.zip"),
            new Dl("play.epicube.fr-1.8-1443-1 (2015-09-20)", "spawn/play.epicube.fr-1.8-1443-1.zip"),
            new Dl("play.epicube.fr-1.8-1443-3 (2015-09-20)", "spawn/play.epicube.fr-1.8-1443-3.zip"),
            new Dl("play.epicube.fr-1.8-1604-1 (2015-10-01)", "spawn/play.epicube.fr-1.8-1604-1.zip"),
            new Dl("play.epicube.fr-1.8-1604-3 (2015-10-01)", "spawn/play.epicube.fr-1.8-1604-3.zip"),
            new Dl("play.epicube.fr-1.8-1658-1 (2015-10-04)", "spawn/play.epicube.fr-1.8-1658-1.zip"),
            new Dl("play.epicube.fr-1.8-1658-3 (2015-10-04)", "spawn/play.epicube.fr-1.8-1658-3.zip"),
            new Dl("play.epicube.fr-1.8-1658-5 (2015-10-04)", "spawn/play.epicube.fr-1.8-1658-5.zip"),
            new Dl("play.epicube.fr-1.8-1686-1 (2015-10-07)", "spawn/play.epicube.fr-1.8-1686-1.zip"),
            new Dl("play.epicube.fr-1.8-1686-3 (2015-10-07)", "spawn/play.epicube.fr-1.8-1686-3.zip"),
            new Dl("play.epicube.fr-1.8-1715-1 (2015-10-10)", "spawn/play.epicube.fr-1.8-1715-1.zip"),
            new Dl("play.epicube.fr-1.8-1763-1 (2015-10-13)", "spawn/play.epicube.fr-1.8-1763-1.zip"),
            new Dl("play.epicube.fr-1.8-1763-3 (2015-10-13)", "spawn/play.epicube.fr-1.8-1763-3.zip"),
            new Dl("play.epicube.fr-1.8-1766-1 (2015-10-13)", "spawn/play.epicube.fr-1.8-1766-1.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-1767-1 (2015-10-13)", "spawn/play.epicube.fr-1.8-1767-1.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-1767-3 (2015-10-13)", "spawn/play.epicube.fr-1.8-1767-3.zip"),
            new Dl("play.epicube.fr-1.8-1769-1 (2015-10-13)", "spawn/play.epicube.fr-1.8-1769-1.zip"),
            new Dl("play.epicube.fr-1.8-1769-7 (2015-10-13)", "spawn/play.epicube.fr-1.8-1769-7.zip"),
            new Dl("play.epicube.fr-1.8-1780-1 (2015-10-14)", "spawn/play.epicube.fr-1.8-1780-1.zip"),
            new Dl("play.epicube.fr-1.8-2031-1 (2015-11-02)", "spawn/play.epicube.fr-1.8-2031-1.zip"),
            new Dl("play.epicube.fr-1.8-2031-3 (2015-11-02)", "spawn/play.epicube.fr-1.8-2031-3.zip"),
            new Dl("play.epicube.fr-1.8-2200-1 (2015-11-18)", "spawn/play.epicube.fr-1.8-2200-1.zip"),
            new Dl("play.epicube.fr-1.8-2255-1 (2015-11-23)", "spawn/play.epicube.fr-1.8-2255-1.zip"),
            new Dl("play.epicube.fr-1.8-2310-1 (2015-11-28)", "spawn/play.epicube.fr-1.8-2310-1.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-139", "2015-08-13 16:32:50 UTC"),
            rs("play.epicube.fr-1.8-211", "2015-08-14 09:00:43 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-254", "2015-08-14 17:03:10 UTC"),
            rs("play.epicube.fr-1.8-732", "2015-08-14 22:19:55 UTC"),
            rs("play.epicube.fr-1.8-334", "2015-08-15 12:25:14 UTC"),
            rs("play.epicube.fr-1.8-347", "2015-08-15 14:45:32 UTC"),
            rs("play.epicube.fr-1.8-600", "2015-08-15 15:36:00 UTC"),
            rs("play.epicube.fr-1.8-449", "2015-08-16 10:55:41 UTC"),
            rs("play.epicube.fr-1.8-455", "2015-08-16 12:18:10 UTC"),
            rs("play.epicube.fr-1.8-456", "2015-08-16 12:18:10 UTC"),
            rs("play.epicube.fr-1.8-623", "2015-08-18 14:52:54 UTC"),
            rs("play.epicube.fr-1.8-670", "2015-08-19 11:37:28 UTC"),
            rs("play.epicube.fr-1.8-843", "2015-08-23 13:18:49 UTC"),
            rs("play.epicube.fr-1.8-842", "2015-08-23 13:44:20 UTC"),
            rs("play.epicube.fr-1.8-887", "2015-08-24 12:21:39 UTC"),
            rs("play.epicube.fr-1.8-885", "2015-08-24 12:42:18 UTC"),
            rs("play.epicube.fr-1.8-957", "2015-08-26 12:18:06 UTC"),
            rs("play.epicube.fr-1.8-974", "2015-08-27 00:49:31 UTC"),
            rs("play.epicube.fr-1.8-977", "2015-08-27 03:19:14 UTC"),
            rs("play.epicube.fr-1.8-1163", "2015-09-01 09:24:21 UTC"),
            rs("play.epicube.fr-1.8-1201", "2015-09-03 19:35:36 UTC"),
            rs("play.epicube.fr-1.8-1240", "2015-09-05 16:27:27 UTC"),
            rs("play.epicube.fr-1.8-1389", "2015-09-16 15:16:39 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-1428", "2015-09-19 15:43:36 UTC"),
            rs("play.epicube.fr-1.8-1443", "2015-09-20 11:11:15 UTC"),
            rs("play.epicube.fr-1.8-1604", "2015-10-01 18:08:47 UTC"),
            rs("play.epicube.fr-1.8-1658", "2015-10-04 17:01:03 UTC"),
            rs("play.epicube.fr-1.8-1686", "2015-10-07 12:36:53 UTC"),
            rs("play.epicube.fr-1.8-1715", "2015-10-10 16:17:22 UTC"),
            rs("play.epicube.fr-1.8-1763", "2015-10-13 13:32:44 UTC"),
            rs("play.epicube.fr-1.8-1766", "2015-10-13 14:35:27 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-1767", "2015-10-13 14:58:11 UTC"),
            rs("play.epicube.fr-1.8-1769", "2015-10-13 16:16:50 UTC"),
            rs("play.epicube.fr-1.8-1780", "2015-10-14 14:15:09 UTC"),
            rs("play.epicube.fr-1.8-2031", "2015-11-02 12:19:33 UTC"),
            rs("play.epicube.fr-1.8-2200", "2015-11-18 22:47:37 UTC"),
            rs("play.epicube.fr-1.8-2255", "2015-11-23 22:09:28 UTC"),
            rs("play.epicube.fr-1.8-2310", "2015-11-28 20:24:17 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[0], "Spawn (Plus récent)",
        [
            new Dl("Téléchargement principal (fusionné)", "spawn_plus_recent/merged.zip"),
            new Dl("play.epicube.fr-1.8-2777-1 (2016-01-17)", "spawn_plus_recent/play.epicube.fr-1.8-2777-1.zip"),
            new Dl("play.epicube.fr-1.8-2777-3 (2016-01-17)", "spawn_plus_recent/play.epicube.fr-1.8-2777-3.zip"),
            new Dl("play.epicube.fr-1.8-2944-1 (2016-02-02)", "spawn_plus_recent/play.epicube.fr-1.8-2944-1.zip"),
            new Dl("play.epicube.fr-1.8-2944-3 (2016-02-02)", "spawn_plus_recent/play.epicube.fr-1.8-2944-3.zip"),
            new Dl("play.epicube.fr-1.8-3141-1 (2016-02-25)", "spawn_plus_recent/play.epicube.fr-1.8-3141-1.zip"),
            new Dl("play.epicube.fr-1.8-3141-3 (2016-02-25)", "spawn_plus_recent/play.epicube.fr-1.8-3141-3.zip"),
            new Dl("play.epicube.fr-1.8-3141-5 (2016-02-25)", "spawn_plus_recent/play.epicube.fr-1.8-3141-5.zip"),
            new Dl("play.epicube.fr-1.8-3141-9 (2016-02-25)", "spawn_plus_recent/play.epicube.fr-1.8-3141-9.zip"),
            new Dl("play.epicube.fr-1.8-3210-1 (2016-03-05)", "spawn_plus_recent/play.epicube.fr-1.8-3210-1.zip"),
            new Dl("play.epicube.fr-1.8-3210-3 (2016-03-05)", "spawn_plus_recent/play.epicube.fr-1.8-3210-3.zip"),
            new Dl("play.epicube.fr-1.8-3433-1 (2016-03-30)", "spawn_plus_recent/play.epicube.fr-1.8-3433-1.zip"),
            new Dl("play.epicube.fr-1.8-3622-1 (2016-04-30)", "spawn_plus_recent/play.epicube.fr-1.8-3622-1.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-2777", "2016-01-17 14:03:56 UTC"),
            rs("play.epicube.fr-1.8-2944", "2016-02-02 20:19:18 UTC"),
            rs("play.epicube.fr-1.8-3141", "2016-02-25 17:23:32 UTC"),
            rs("play.epicube.fr-1.8-3210", "2016-03-05 19:38:32 UTC"),
            rs("play.epicube.fr-1.8-3433", "2016-03-30 12:08:15 UTC"),
            rs("play.epicube.fr-1.8-3622", "2016-04-30 18:45:27 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[0], "Spawn Halloween",
        [
            new Dl("Téléchargement principal (fusionné)", "spawn_halloween/merged.zip"),
            new Dl("play.epicube.fr-1.8-1822-1 (2015-10-17)", "spawn_halloween/play.epicube.fr-1.8-1822-1.zip"),
            new Dl("play.epicube.fr-1.8-1822-3 (2015-10-17)", "spawn_halloween/play.epicube.fr-1.8-1822-3.zip"),
            new Dl("play.epicube.fr-1.8-1822-5 (2015-10-17)", "spawn_halloween/play.epicube.fr-1.8-1822-5.zip"),
            new Dl("play.epicube.fr-1.8-1822-7 (2015-10-17)", "spawn_halloween/play.epicube.fr-1.8-1822-7.zip"),
            new Dl("play.epicube.fr-1.8-1822-9 (2015-10-17)", "spawn_halloween/play.epicube.fr-1.8-1822-9.zip"),
            new Dl("play.epicube.fr-1.8-1820-1 (2015-10-17)", "spawn_halloween/play.epicube.fr-1.8-1820-1.zip"),
            new Dl("play.epicube.fr-1.8-1820-3 (2015-10-17)", "spawn_halloween/play.epicube.fr-1.8-1820-3.zip"),
            new Dl("play.epicube.fr-1.8-1887-1 (2015-10-22)", "spawn_halloween/play.epicube.fr-1.8-1887-1.zip"),
            new Dl("play.epicube.fr-1.8-2011-2 (2015-10-30)", "spawn_halloween/play.epicube.fr-1.8-2011-2.zip"),
            new Dl("play.epicube.fr-1.8-2006-1 (2015-10-31)", "spawn_halloween/play.epicube.fr-1.8-2006-1.zip"),
            new Dl("play.epicube.fr-1.8-2006-3 (2015-10-31)", "spawn_halloween/play.epicube.fr-1.8-2006-3.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1822", "2015-10-17 15:29:20 UTC"),
            rs("play.epicube.fr-1.8-1820", "2015-10-17 17:00:02 UTC"),
            rs("play.epicube.fr-1.8-1887", "2015-10-22 11:42:43 UTC"),
            rs("play.epicube.fr-1.8-2011", "2015-10-30 13:56:25 UTC"),
            rs("play.epicube.fr-1.8-2006", "2015-10-31 10:36:01 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[0], "Spawn Île Toits Bleus (1.11?)",
        [
            new Dl("Téléchargement principal (fusionné)", "spawn_ile_toits_bleus_1_11/merged.zip"),
            new Dl("play.epicube.fr-1.11.2-9573-1 (2018-03-10)", "spawn_ile_toits_bleus_1_11/play.epicube.fr-1.11.2-9573-1.zip"),
            new Dl("play.epicube.fr-1.11.2-9574-1 (2018-03-10)", "spawn_ile_toits_bleus_1_11/play.epicube.fr-1.11.2-9574-1.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-9573", "2018-03-10 17:24:12 UTC"),
            rs("play.epicube.fr-1.11.2-9574", "2018-03-10 17:24:12 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[0], "Lobby v1",
        [
            new Dl("Téléchargement principal (fusionné)", "lobby_v1/merged.zip"),
            new Dl("play.epicube.fr-1.8-3629-1 (2016-05-01)", "lobby_v1/play.epicube.fr-1.8-3629-1.zip"),
            new Dl("play.epicube.fr-1.8-3633-1 (2016-05-01)", "lobby_v1/play.epicube.fr-1.8-3633-1.zip"),
            new Dl("play.epicube.fr-1.8-3633-3 (2016-05-01)", "lobby_v1/play.epicube.fr-1.8-3633-3.zip"),
            new Dl("play.epicube.fr-1.8-3633-5 (2016-05-01)", "lobby_v1/play.epicube.fr-1.8-3633-5.zip"),
            new Dl("play.epicube.fr-1.8-3635-1 (2016-05-01)", "lobby_v1/play.epicube.fr-1.8-3635-1.zip"),
            new Dl("play.epicube.fr-1.8-3635-3 (2016-05-01)", "lobby_v1/play.epicube.fr-1.8-3635-3.zip"),
            new Dl("play.epicube.fr-1.8-3635-5 (2016-05-01)", "lobby_v1/play.epicube.fr-1.8-3635-5.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-3629", "2016-05-01 09:19:12 UTC"),
            rs("play.epicube.fr-1.8-3633", "2016-05-01 10:11:06 UTC"),
            rs("play.epicube.fr-1.8-3635", "2016-05-01 11:07:12 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[0], "Lobby v2",
        [
            new Dl("Téléchargement principal (fusionné)", "lobby_v2/merged.zip"),
            new Dl("play.epicube.fr-1.8.9-4938-1 (2017-02-13)", "lobby_v2/play.epicube.fr-1.8.9-4938-1.zip"),
            new Dl("play.epicube.fr-1.8.9-4938-3 (2017-02-13)", "lobby_v2/play.epicube.fr-1.8.9-4938-3.zip"),
            new Dl("play.epicube.fr-1.8.9-4938-5 (2017-02-13)", "lobby_v2/play.epicube.fr-1.8.9-4938-5.zip"),
            new Dl("play.epicube.fr-1.8.9-4938-7 (2017-02-13)", "lobby_v2/play.epicube.fr-1.8.9-4938-7.zip"),
            new Dl("play.epicube.fr-1.11-6489-1 (2017-08-30)", "lobby_v2/play.epicube.fr-1.11-6489-1.zip"),
        ],
        [
            rs("play.epicube.fr-1.8.9-4938", "2017-02-13 16:20:00 UTC"),
            rs("play.epicube.fr-1.11-6489", "2017-08-30 12:26:09 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[0], "Lobby Pâques",
        [
            new Dl("Téléchargement principal (fusionné)", "lobby_paques/merged.zip"),
            new Dl("play.epicube.fr-1.8-3417-1 (2016-03-28)", "lobby_paques/play.epicube.fr-1.8-3417-1.zip"),
            new Dl("play.epicube.fr-1.8-3417-3 (2016-03-28)", "lobby_paques/play.epicube.fr-1.8-3417-3.zip"),
            new Dl("play.epicube.fr-1.8-3417-5 (2016-03-28)", "lobby_paques/play.epicube.fr-1.8-3417-5.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-3417", "2016-03-28 01:50:52 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[0], "Spawns (Non fusionné)",
        [
            new Dl("play.epicube.fr-1.8-1154-1 (2015-09-01)", "spawns_unmatched/play.epicube.fr-1.8-1154-1.zip"),
            new Dl("play.epicube.fr-1.8-1361-1 (2015-09-13)", "spawns_unmatched/play.epicube.fr-1.8-1361-1.zip"),
            new Dl("play.epicube.fr-1.8-1481-1 (2015-09-22)", "spawns_unmatched/play.epicube.fr-1.8-1481-1.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-1783-1 (2015-10-14)", "spawns_unmatched/play.epicube.fr-1.8-1783-1.zip"),
            new Dl("play.epicube.fr-1.8-2884-1 (2016-01-29)", "spawns_unmatched/play.epicube.fr-1.8-2884-1.zip"),
            new Dl("play.epicube.fr-1.8-3144-1 (2016-02-25)", "spawns_unmatched/play.epicube.fr-1.8-3144-1.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1154", "2015-09-01 16:04:50 UTC"),
            rs("play.epicube.fr-1.8-1361", "2015-09-13 20:43:52 UTC"),
            rs("play.epicube.fr-1.8-1481", "2015-09-22 18:15:34 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-1783", "2015-10-14 16:35:18 UTC"),
            rs("play.epicube.fr-1.8-2884", "2016-01-29 20:27:10 UTC"),
            rs("play.epicube.fr-1.8-3144", "2016-02-25 20:30:49 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[0], "Spawn Halloween (Non fusionné)",
        [
            new Dl("play.epicube.fr-1.8-1818-1 (2015-10-17)", "spawn_halloween_unmatched/play.epicube.fr-1.8-1818-1.zip"),
            new Dl("play.epicube.fr-1.8-1911-1 (2015-10-23)", "spawn_halloween_unmatched/play.epicube.fr-1.8-1911-1.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1818", "2015-10-17 15:09:46 UTC"),
            rs("play.epicube.fr-1.8-1911", "2015-10-23 17:50:09 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[0], "Spawn Noël",
        [
            new Dl("play.epicube.fr-1.8-2479-1 (2015-12-13)", "spawn_noel/play.epicube.fr-1.8-2479-1.zip"),
            new Dl("play.epicube.fr-1.8-2481-1 (2015-12-13)", "spawn_noel/play.epicube.fr-1.8-2481-1.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-2479", "2015-12-13 09:46:44 UTC"),
            rs("play.epicube.fr-1.8-2481", "2015-12-13 12:17:55 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[0], "Lobby (Non fusionné)",
        [
            new Dl("play.epicube.fr-1.8-3796-1 (2016-06-07)", "lobby_unmatched/play.epicube.fr-1.8-3796-1.zip"),
            new Dl("play.epicube.fr-1.8-3811-1 (2016-06-11)", "lobby_unmatched/play.epicube.fr-1.8-3811-1.zip"),
            new Dl("play.epicube.fr-1.8-3811-3 (2016-06-11)", "lobby_unmatched/play.epicube.fr-1.8-3811-3.zip"),
            new Dl("play.EpiCube.fr-1.8-3915-1 (2016-06-27)", "lobby_unmatched/play.epicube.fr-1.8-3915-1.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-3967-1 (2016-07-05)", "lobby_unmatched/play.epicube.fr-1.8-3967-1.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-4086-1 (2016-08-01)", "lobby_unmatched/play.epicube.fr-1.8-4086-1.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-4086-3 (2016-08-01)", "lobby_unmatched/play.epicube.fr-1.8-4086-3.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-4086-5 (2016-08-01)", "lobby_unmatched/play.epicube.fr-1.8-4086-5.zip"),
            new Dl("play.epicube.fr-1.8-4104-1 (2016-08-04)", "lobby_unmatched/play.epicube.fr-1.8-4104-1.zip"),
            new Dl("play.epicube.fr-1.8-4136-2 (2016-08-13)", "lobby_unmatched/play.epicube.fr-1.8-4136-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-3796", "2016-06-07 14:37:30 UTC"),
            rs("play.epicube.fr-1.8-3811", "2016-06-11 07:51:34 UTC"),
            rs("play.EpiCube.fr-1.8-3915", "2016-06-27 18:41:49 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-3967", "2016-07-05 22:31:14 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-4086", "2016-08-01 14:35:01 UTC"),
            rs("play.epicube.fr-1.8-4104", "2016-08-04 10:24:30 UTC"),
            rs("play.epicube.fr-1.8-4136", "2016-08-13 07:47:10 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[0], "Lobby v2 (Non fusionné)",
        [
            new Dl("play.epicube.fr-1.11.2-5306-1 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-1.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-3 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-3.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-5 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-5.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-7 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-7.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-9 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-9.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-11 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-11.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-13 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-13.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-15 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-15.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-17 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-17.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-19 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-19.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-21 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-21.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-23 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-23.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-25 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-25.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-27 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-27.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-29 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-29.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-31 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-31.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-33 (2017-06-25)", "lobby_v2_unmatched/play.epicube.fr-1.11.2-5306-33.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-6661-1 (2017-09-09)", "lobby_v2_unmatched/play.epicube.fr-1.8-6661-1.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-5306", "2017-06-25 15:49:07 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-6661", "2017-09-09 16:05:17 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[0], "Lobby Halloween",
        [
            new Dl("play.EpiCube.fr-1.8-4385-1 (2016-10-26)", "lobby_halloween/play.epicube.fr-1.8-4385-1.zip"),
            new Dl("play.EpiCube.fr-1.8-4385-3 (2016-10-26)", "lobby_halloween/play.epicube.fr-1.8-4385-3.zip"),
        ],
        [
            rs("play.EpiCube.fr-1.8-4385", "2016-10-26 12:14:16 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[0], "Lobby Gladiators",
        [
            new Dl("play.epicube.fr-1.8-4428-1 (2016-11-08)", "lobby_gladiators/play.epicube.fr-1.8-4428-1.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-4428", "2016-11-08 18:29:21 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[0], "Lobby Chat Capybara (Incomplet)",
        [
            new Dl("play.epicube.fr-1.11-4762-1 (2017-01-12)", "lobby_chat_capybara_incomplet/play.epicube.fr-1.11-4762-1.zip"),
            new Dl("play.epicube.fr-1.8-4912-1 (2017-02-05)", "lobby_chat_capybara_incomplet/play.epicube.fr-1.8-4912-1.zip"),
        ],
        [
            rs("play.epicube.fr-1.11-4762", "2017-01-12 18:38:29 UTC"),
            rs("play.epicube.fr-1.8-4912", "2017-02-05 21:49:17 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[1], "Garden",
        [
            new Dl("Téléchargement principal (fusionné)", "garden/merged.zip"),
            new Dl("play.epicube.fr-1.8-732-2 (2015-08-14)", "garden/play.epicube.fr-1.8-732-2.zip"),
            new Dl("play.epicube.fr-1.8-3141-2 (2016-02-25)", "garden/play.epicube.fr-1.8-3141-2.zip"),
            new Dl("play.epicube.fr-1.8-3141-4 (2016-02-25)", "garden/play.epicube.fr-1.8-3141-4.zip"),
            new Dl("play.epicube.fr-1.8-3141-6 (2016-02-25)", "garden/play.epicube.fr-1.8-3141-6.zip"),
            new Dl("play.epicube.fr-1.8-3141-8 (2016-02-25)", "garden/play.epicube.fr-1.8-3141-8.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-732", "2015-08-14 22:19:55 UTC"),
            rs("play.epicube.fr-1.8-3141", "2016-02-25 17:23:32 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[1], "Star Wars (?)",
        [
            new Dl("play.epicube.fr-1.8-1780-2 (2015-10-14)", "star_wars/play.epicube.fr-1.8-1780-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1780", "2015-10-14 14:15:09 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[2], "BuildWar",
        [
            new Dl("play.epicube.fr-1.8-3622-2 (2016-04-30)", "buildwar/play.epicube.fr-1.8-3622-2.zip"),
            new Dl("play.epicube.fr-1.8-4427-1 (2016-11-07)", "buildwar/play.epicube.fr-1.8-4427-1.zip"),
            new Dl("play.epicube.fr-1.8-4428-2 (2016-11-08)", "buildwar/play.epicube.fr-1.8-4428-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-3622", "2016-04-30 18:45:27 UTC"),
            rs("play.epicube.fr-1.8-4427", "2016-11-07 17:42:31 UTC"),
            rs("play.epicube.fr-1.8-4428", "2016-11-08 18:29:21 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[3], "DiscoSheep",
        [
            new Dl("play.epicube.fr-1.8-600-2 (2015-08-15)", "discosheep/play.epicube.fr-1.8-600-2.zip"),
            new Dl("play.epicube.fr-1.8-600-4 (2015-08-15)", "discosheep/play.epicube.fr-1.8-600-4.zip"),
            new Dl("play.epicube.fr-1.8-600-6 (2015-08-15)", "discosheep/play.epicube.fr-1.8-600-6.zip"),
            new Dl("play.epicube.fr-1.8-600-8 (2015-08-15)", "discosheep/play.epicube.fr-1.8-600-8.zip"),
            new Dl("play.epicube.fr-1.8-600-10 (2015-08-15)", "discosheep/play.epicube.fr-1.8-600-10.zip"),
            new Dl("play.epicube.fr-1.8-455-2 (2015-08-16)", "discosheep/play.epicube.fr-1.8-455-2.zip"),
            new Dl("play.epicube.fr-1.8-456-2 (2015-08-16)", "discosheep/play.epicube.fr-1.8-456-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-600", "2015-08-15 15:36:00 UTC"),
            rs("play.epicube.fr-1.8-455", "2015-08-16 12:18:10 UTC"),
            rs("play.epicube.fr-1.8-456", "2015-08-16 12:18:10 UTC"),
        ],
        false,
        "Groupe non fusionné (sous-division)."
    ),
    new EpiMap(
        Game[3], "DiscoSheep (Non fusionné)",
        [
            new Dl("PLAY.EPICUBE.FR-1.8-4086-4 (2016-08-01)", "discosheep_unmatched/play.epicube.fr-1.8-4086-4.zip"),
        ],
        [
            rs("PLAY.EPICUBE.FR-1.8-4086", "2016-08-01 14:35:01 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[4], "Arena",
        [
            new Dl("Téléchargement principal (fusionné)", "arena/merged.zip"),
            new Dl("play.epicube.fr-1.8-1658-4 (2015-10-04)", "arena/play.epicube.fr-1.8-1658-4.zip"),
            new Dl("play.epicube.fr-1.8-1658-6 (2015-10-04)", "arena/play.epicube.fr-1.8-1658-6.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-1767-2 (2015-10-13)", "arena/play.epicube.fr-1.8-1767-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1658", "2015-10-04 17:01:03 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-1767", "2015-10-13 14:58:11 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[4], "Flower",
        [
            new Dl("play.epicube.fr-1.8-1658-2 (2015-10-04)", "flower/play.epicube.fr-1.8-1658-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1658", "2015-10-04 17:01:03 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[5], "Cactus",
        [
            new Dl("Téléchargement principal (fusionné)", "cactus/merged.zip"),
            new Dl("play.epicube.fr-1.8-623-2 (2015-08-18)", "cactus/play.epicube.fr-1.8-623-2.zip"),
            new Dl("play.epicube.fr-1.8-623-4 (2015-08-18)", "cactus/play.epicube.fr-1.8-623-4.zip"),
            new Dl("play.epicube.fr-1.8-623-6 (2015-08-18)", "cactus/play.epicube.fr-1.8-623-6.zip"),
            new Dl("play.epicube.fr-1.8-623-8 (2015-08-18)", "cactus/play.epicube.fr-1.8-623-8.zip"),
            new Dl("play.epicube.fr-1.8-623-10 (2015-08-18)", "cactus/play.epicube.fr-1.8-623-10.zip"),
            new Dl("play.epicube.fr-1.8-623-12 (2015-08-18)", "cactus/play.epicube.fr-1.8-623-12.zip"),
            new Dl("play.epicube.fr-1.8-843-6 (2015-08-23)", "cactus/play.epicube.fr-1.8-843-6.zip"),
            new Dl("play.epicube.fr-1.8-885-2 (2015-08-24)", "cactus/play.epicube.fr-1.8-885-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-623", "2015-08-18 14:52:54 UTC"),
            rs("play.epicube.fr-1.8-843", "2015-08-23 13:18:49 UTC"),
            rs("play.epicube.fr-1.8-885", "2015-08-24 12:42:18 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[5], "Dragon Volcan (?)",
        [
            new Dl("play.epicube.fr-1.8-1637-1 (2015-10-03)", "dragon_volcan/play.epicube.fr-1.8-1637-1.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-4086-6 (2016-08-01)", "dragon_volcan/play.epicube.fr-1.8-4086-6.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1637", "2015-10-03 14:07:29 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-4086", "2016-08-01 14:35:01 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[6], "Duels",
        [
            new Dl("play.epicube.fr-1.8-3811-2 (2016-06-11)", "duels/play.epicube.fr-1.8-3811-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-3811", "2016-06-11 07:51:34 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[6], "Duels (Autre map?)",
        [
            new Dl("play.epicube.fr-1.8-3811-4 (2016-06-11)", "duels_autre_map/play.epicube.fr-1.8-3811-4.zip"),
            new Dl("play.epicube.fr-1.8-4912-2 (2017-02-05)", "duels_autre_map/play.epicube.fr-1.8-4912-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-3811", "2016-06-11 07:51:34 UTC"),
            rs("play.epicube.fr-1.8-4912", "2017-02-05 21:49:17 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[7], "Embrasement",
        [
            new Dl("Téléchargement principal (fusionné)", "embrasement/merged.zip"),
            new Dl("play.epicube.fr-1.8-1389-2 (2015-09-16)", "embrasement/play.epicube.fr-1.8-1389-2.zip"),
            new Dl("play.epicube.fr-1.8-1604-2 (2015-10-01)", "embrasement/play.epicube.fr-1.8-1604-2.zip"),
            new Dl("play.epicube.fr-1.8-3635-2 (2016-05-01)", "embrasement/play.epicube.fr-1.8-3635-2.zip"),
            new Dl("play.epicube.fr-1.8-3635-4 (2016-05-01)", "embrasement/play.epicube.fr-1.8-3635-4.zip"),
            new Dl("play.epicube.fr-1.8-3635-6 (2016-05-01)", "embrasement/play.epicube.fr-1.8-3635-6.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1389", "2015-09-16 15:16:39 UTC"),
            rs("play.epicube.fr-1.8-1604", "2015-10-01 18:08:47 UTC"),
            rs("play.epicube.fr-1.8-3635", "2016-05-01 11:07:12 UTC"),
        ],
        true
    ),

    new EpiMap(
        Game[8], "IceRunner",
        [
            new Dl("play.epicube.fr-1.8-1163-2 (2015-09-01)", "icerunner/play.epicube.fr-1.8-1163-2.zip"),
            new Dl("play.epicube.fr-1.8-1686-2 (2015-10-07)", "icerunner/play.epicube.fr-1.8-1686-2.zip"),
            new Dl("play.epicube.fr-1.8-1820-2 (2015-10-17)", "icerunner/play.epicube.fr-1.8-1820-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1163", "2015-09-01 09:24:21 UTC"),
            rs("play.epicube.fr-1.8-1686", "2015-10-07 12:36:53 UTC"),
            rs("play.epicube.fr-1.8-1820", "2015-10-17 17:00:02 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[9], "Hill",
        [
            new Dl("play.EpiCube.fr-1.8-4385-2 (2016-10-26)", "hill/play.epicube.fr-1.8-4385-2.zip"),
            new Dl("play.EpiCube.fr-1.8-4385-4 (2016-10-26)", "hill/play.epicube.fr-1.8-4385-4.zip"),
        ],
        [
            rs("play.EpiCube.fr-1.8-4385", "2016-10-26 12:14:16 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[10], "1v1 (1.11)",
        [
            new Dl("Téléchargement principal (fusionné)", "1v1_1_11/merged.zip"),
            new Dl("play.epicube.fr-1.11.2-9573-2 (2018-03-10)", "1v1_1_11/play.epicube.fr-1.11.2-9573-2.zip"),
            new Dl("play.epicube.fr-1.11.2-9574-2 (2018-03-10)", "1v1_1_11/play.epicube.fr-1.11.2-9574-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-9573", "2018-03-10 17:24:12 UTC"),
            rs("play.epicube.fr-1.11.2-9574", "2018-03-10 17:24:12 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[10], "1v1 Hika",
        [
            new Dl("play.epicube.fr-1.11.2-5306-26 (2017-06-25)", "1v1_hika/play.epicube.fr-1.11.2-5306-26.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-5306", "2017-06-25 15:49:07 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[10], "2v2 Hika",
        [
            new Dl("play.epicube.fr-1.11.2-5306-12 (2017-06-25)", "2v2_hika/play.epicube.fr-1.11.2-5306-12.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-18 (2017-06-25)", "2v2_hika/play.epicube.fr-1.11.2-5306-18.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-22 (2017-06-25)", "2v2_hika/play.epicube.fr-1.11.2-5306-22.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-28 (2017-06-25)", "2v2_hika/play.epicube.fr-1.11.2-5306-28.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-32 (2017-06-25)", "2v2_hika/play.epicube.fr-1.11.2-5306-32.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-5306", "2017-06-25 15:49:07 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[10], "2v2 (Différente?)",
        [
            new Dl("play.epicube.fr-1.11.2-5306-2 (2017-06-25)", "2v2_differente/play.epicube.fr-1.11.2-5306-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-5306", "2017-06-25 15:49:07 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[11], "PayDay (Map inconnue?)",
        [
            new Dl("Téléchargement principal (fusionné)", "payday_map/merged.zip"),
            new Dl("play.epicube.fr-1.8-1201-2 (2015-09-03)", "payday_map/play.epicube.fr-1.8-1201-2.zip"),
            new Dl("play.epicube.fr-1.8-1201-4 (2015-09-03)", "payday_map/play.epicube.fr-1.8-1201-4.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1201", "2015-09-03 19:35:36 UTC"),
        ],
        true
    ),

    new EpiMap(
        Game[12], "Turtle",
        [
            new Dl("Téléchargement principal (fusionné)", "turtle/merged.zip"),
            new Dl("play.epicube.fr-1.8-1766-2 (2015-10-13)", "turtle/play.epicube.fr-1.8-1766-2.zip"),
            new Dl("play.epicube.fr-1.8-3210-2 (2016-03-05)", "turtle/play.epicube.fr-1.8-3210-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1766", "2015-10-13 14:35:27 UTC"),
            rs("play.epicube.fr-1.8-3210", "2016-03-05 19:38:32 UTC"),
        ],
        true
    ),

    new EpiMap(
        Game[13], "Duels",
        [
            new Dl("Téléchargement principal (fusionné)", "duels/merged.zip"),
            new Dl("play.epicube.fr-1.8-211-2 (2015-08-14)", "duels/play.epicube.fr-1.8-211-2.zip"),
            new Dl("play.epicube.fr-1.8-449-10 (2015-08-16)", "duels/play.epicube.fr-1.8-449-10.zip"),
            new Dl("play.epicube.fr-1.8-843-2 (2015-08-23)", "duels/play.epicube.fr-1.8-843-2.zip"),
            new Dl("play.epicube.fr-1.8-843-4 (2015-08-23)", "duels/play.epicube.fr-1.8-843-4.zip"),
            new Dl("play.epicube.fr-1.8-887-2 (2015-08-24)", "duels/play.epicube.fr-1.8-887-2.zip"),
            new Dl("play.epicube.fr-1.8-974-2 (2015-08-27)", "duels/play.epicube.fr-1.8-974-2.zip"),
            new Dl("play.epicube.fr-1.8-977-2 (2015-08-27)", "duels/play.epicube.fr-1.8-977-2.zip"),
            new Dl("play.epicube.fr-1.8-977-4 (2015-08-27)", "duels/play.epicube.fr-1.8-977-4.zip"),
            new Dl("play.epicube.fr-1.8-1240-1 (2015-09-05)", "duels/play.epicube.fr-1.8-1240-1.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-1428-2 (2015-09-19)", "duels/play.epicube.fr-1.8-1428-2.zip"),
            new Dl("play.epicube.fr-1.8-2200-2 (2015-11-18)", "duels/play.epicube.fr-1.8-2200-2.zip"),
            new Dl("play.epicube.fr-1.8-2255-2 (2015-11-23)", "duels/play.epicube.fr-1.8-2255-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-211", "2015-08-14 09:00:43 UTC"),
            rs("play.epicube.fr-1.8-449", "2015-08-16 10:55:41 UTC"),
            rs("play.epicube.fr-1.8-843", "2015-08-23 13:18:49 UTC"),
            rs("play.epicube.fr-1.8-887", "2015-08-24 12:21:39 UTC"),
            rs("play.epicube.fr-1.8-974", "2015-08-27 00:49:31 UTC"),
            rs("play.epicube.fr-1.8-977", "2015-08-27 03:19:14 UTC"),
            rs("play.epicube.fr-1.8-1240", "2015-09-05 16:27:27 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-1428", "2015-09-19 15:43:36 UTC"),
            rs("play.epicube.fr-1.8-2200", "2015-11-18 22:47:37 UTC"),
            rs("play.epicube.fr-1.8-2255", "2015-11-23 22:09:28 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[13], "EpiLab",
        [
            new Dl("Téléchargement principal (fusionné)", "epilab/merged.zip"),
            new Dl("play.epicube.fr-1.8-449-2 (2015-08-16)", "epilab/play.epicube.fr-1.8-449-2.zip"),
            new Dl("play.epicube.fr-1.8-449-6 (2015-08-16)", "epilab/play.epicube.fr-1.8-449-6.zip"),
            new Dl("play.epicube.fr-1.8-842-2 (2015-08-23)", "epilab/play.epicube.fr-1.8-842-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-449", "2015-08-16 10:55:41 UTC"),
            rs("play.epicube.fr-1.8-842", "2015-08-23 13:44:20 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[13], "Archipel",
        [
            new Dl("play.epicube.fr-1.8-449-8 (2015-08-16)", "archipel/play.epicube.fr-1.8-449-8.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-449", "2015-08-16 10:55:41 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[13], "Multi Skywars (?)",
        [
            new Dl("play.epicube.fr-1.8-449-4 (2015-08-16)", "multi_skywars/play.epicube.fr-1.8-449-4.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-449", "2015-08-16 10:55:41 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[13], "Map Andésite Gris (?)",
        [
            new Dl("play.epicube.fr-1.8-1443-2 (2015-09-20)", "map_andesite_gris/play.epicube.fr-1.8-1443-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1443", "2015-09-20 11:11:15 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[14], "1v1 à l'ancienne",
        [
            new Dl("PLAY.EPICUBE.FR-1.8-4086-2 (2016-08-01)", "1v1_a_lancienne/play.epicube.fr-1.8-4086-2.zip"),
        ],
        [
            rs("PLAY.EPICUBE.FR-1.8-4086", "2016-08-01 14:35:01 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[14], "4x1",
        [
            new Dl("play.epicube.fr-1.11-6489-2 (2017-08-30)", "4x1/play.epicube.fr-1.11-6489-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.11-6489", "2017-08-30 12:26:09 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[15], "Îlot",
        [
            new Dl("play.epicube.fr-1.8-2011-1 (2015-10-30)", "ilot/play.epicube.fr-1.8-2011-1.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-2011", "2015-10-30 13:56:25 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[15], "Dirigeables",
        [
            new Dl("play.epicube.fr-1.8-957-2 (2015-08-26)", "dirigeables/play.epicube.fr-1.8-957-2.zip"),
            new Dl("play.epicube.fr-1.8-1763-2 (2015-10-13)", "dirigeables/play.epicube.fr-1.8-1763-2.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-3348-1 (2016-03-21)", "dirigeables/play.epicube.fr-1.8-3348-1.zip"),
            new Dl("play.epicube.fr-1.8-3633-2 (2016-05-01)", "dirigeables/play.epicube.fr-1.8-3633-2.zip"),
            new Dl("play.epicube.fr-1.8-3633-4 (2016-05-01)", "dirigeables/play.epicube.fr-1.8-3633-4.zip"),
            new Dl("play.epicube.fr-1.8-4104-2 (2016-08-04)", "dirigeables/play.epicube.fr-1.8-4104-2.zip"),
            new Dl("play.epicube.fr-1.8-4136-1 (2016-08-13)", "dirigeables/play.epicube.fr-1.8-4136-1.zip"),
            new Dl("play.epicube.fr-1.8-4136-3 (2016-08-13)", "dirigeables/play.epicube.fr-1.8-4136-3.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-957", "2015-08-26 12:18:06 UTC"),
            rs("play.epicube.fr-1.8-1763", "2015-10-13 13:32:44 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-3348", "2016-03-21 17:11:16 UTC"),
            rs("play.epicube.fr-1.8-3633", "2016-05-01 10:11:06 UTC"),
            rs("play.epicube.fr-1.8-4104", "2016-08-04 10:24:30 UTC"),
            rs("play.epicube.fr-1.8-4136", "2016-08-13 07:47:10 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[15], "Arbres (?)",
        [
            new Dl("play.epicube.fr-1.8-334-2 (2015-08-15)", "arbres/play.epicube.fr-1.8-334-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-334", "2015-08-15 12:25:14 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[15], "Tours Avion (?)",
        [
            new Dl("play.epicube.fr-1.8-3629-2 (2016-05-01)", "tours_avion/play.epicube.fr-1.8-3629-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-3629", "2016-05-01 09:19:12 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[15], "Pétrole Mer (?)",
        [
            new Dl("play.epicube.fr-1.8-1715-2 (2015-10-10)", "petrole_mer/play.epicube.fr-1.8-1715-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1715", "2015-10-10 16:17:22 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[15], "Halloween",
        [
            new Dl("play.epicube.fr-1.8-1887-2 (2015-10-22)", "halloween/play.epicube.fr-1.8-1887-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1887", "2015-10-22 11:42:43 UTC"),
        ],
        false,
        "Même map que Totem Halloween."
    ),
    new EpiMap(
        Game[15], "Galions (+ Votemap)",
        [
            new Dl("play.epicube.fr-1.11.2-5306-30 (2017-06-25)", "galions_votemap/play.epicube.fr-1.11.2-5306-30.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-5306", "2017-06-25 15:49:07 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[15], "Pétrol (+ Votemap)",
        [
            new Dl("play.epicube.fr-1.11.2-5306-6 (2017-06-25)", "petrol_votemap/play.epicube.fr-1.11.2-5306-6.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-20 (2017-06-25)", "petrol_votemap/play.epicube.fr-1.11.2-5306-20.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-5306", "2017-06-25 15:49:07 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[15], "Space (+ Votemap)",
        [
            new Dl("play.epicube.fr-1.11.2-5306-14 (2017-06-25)", "space_votemap/play.epicube.fr-1.11.2-5306-14.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-5306", "2017-06-25 15:49:07 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[15], "StarDestroyer (+ Votemap)",
        [
            new Dl("play.epicube.fr-1.11.2-5306-10 (2017-06-25)", "stardestroyer_votemap/play.epicube.fr-1.11.2-5306-10.zip"),
            new Dl("play.epicube.fr-1.11.2-5306-16 (2017-06-25)", "stardestroyer_votemap/play.epicube.fr-1.11.2-5306-16.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-5306", "2017-06-25 15:49:07 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[15], "Steampunk (+ Votemap)",
        [
            new Dl("play.epicube.fr-1.11.2-5306-4 (2017-06-25)", "steampunk_votemap/play.epicube.fr-1.11.2-5306-4.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-5306", "2017-06-25 15:49:07 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[15], "Théâtre (+ Votemap)",
        [
            new Dl("play.epicube.fr-1.11.2-5306-24 (2017-06-25)", "theatre_votemap/play.epicube.fr-1.11.2-5306-24.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-5306", "2017-06-25 15:49:07 UTC"),
        ],
        false
    ),
    new EpiMap(
        Game[15], "Villa (+ Votemap)",
        [
            new Dl("play.epicube.fr-1.11.2-5306-8 (2017-06-25)", "villa_votemap/play.epicube.fr-1.11.2-5306-8.zip"),
        ],
        [
            rs("play.epicube.fr-1.11.2-5306", "2017-06-25 15:49:07 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[16], "Solo (?)",
        [
            new Dl("play.epicube.fr-1.8-3433-2 (2016-03-30)", "solo/play.epicube.fr-1.8-3433-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-3433", "2016-03-30 12:08:15 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[17], "Asylum",
        [
            new Dl("Téléchargement principal (fusionné)", "asylum/merged.zip"),
            new Dl("play.epicube.fr-1.8-3417-4 (2016-03-28)", "asylum/play.epicube.fr-1.8-3417-4.zip"),
            new Dl("play.epicube.fr-1.8.9-4938-2 (2017-02-13)", "asylum/play.epicube.fr-1.8.9-4938-2.zip"),
            new Dl("play.epicube.fr-1.8.9-4938-4 (2017-02-13)", "asylum/play.epicube.fr-1.8.9-4938-4.zip"),
            new Dl("play.epicube.fr-1.8.9-4938-6 (2017-02-13)", "asylum/play.epicube.fr-1.8.9-4938-6.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-3417", "2016-03-28 01:50:52 UTC"),
            rs("play.epicube.fr-1.8.9-4938", "2017-02-13 16:20:00 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[17], "Zombies Classic - Bunker",
        [
            new Dl("play.epicube.fr-1.8-3417-2 (2016-03-28)", "zombies_classic_bunker/play.epicube.fr-1.8-3417-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-3417", "2016-03-28 01:50:52 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[18], "Halloween",
        [
            new Dl("Téléchargement principal (fusionné)", "halloween/merged.zip"),
            new Dl("play.epicube.fr-1.8-1822-2 (2015-10-17)", "halloween/play.epicube.fr-1.8-1822-2.zip"),
            new Dl("play.epicube.fr-1.8-1822-8 (2015-10-17)", "halloween/play.epicube.fr-1.8-1822-8.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1822", "2015-10-17 15:29:20 UTC"),
        ],
        true
    ),
    new EpiMap(
        Game[18], "Halloween (Non fusionné)",
        [
            new Dl("play.epicube.fr-1.8-1822-4 (2015-10-17)", "halloween_unmatched/play.epicube.fr-1.8-1822-4.zip"),
            new Dl("play.epicube.fr-1.8-1822-6 (2015-10-17)", "halloween_unmatched/play.epicube.fr-1.8-1822-6.zip"),
            new Dl("play.epicube.fr-1.8-2006-2 (2015-10-31)", "halloween_unmatched/play.epicube.fr-1.8-2006-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-1822", "2015-10-17 15:29:20 UTC"),
            rs("play.epicube.fr-1.8-2006", "2015-10-31 10:36:01 UTC"),
        ],
        false,
        "À fusionner ultérieurement avec Totem Halloween."
    ),
    new EpiMap(
        Game[18], "Laser",
        [
            new Dl("play.epicube.fr-1.8-139-2 (2015-08-13)", "laser/play.epicube.fr-1.8-139-2.zip"),
            new Dl("play.epicube.fr-1.8-347-2 (2015-08-15)", "laser/play.epicube.fr-1.8-347-2.zip"),
            new Dl("play.epicube.fr-1.8-347-4 (2015-08-15)", "laser/play.epicube.fr-1.8-347-4.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-139", "2015-08-13 16:32:50 UTC"),
            rs("play.epicube.fr-1.8-347", "2015-08-15 14:45:32 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[19], "Overworld avec Spawn UHC",
        [
            new Dl("play.epicube.fr-1.8-2031-2 (2015-11-02)", "overworld_avec_spawn_uhc/play.epicube.fr-1.8-2031-2.zip"),
            new Dl("play.epicube.fr-1.8-2310-2 (2015-11-28)", "overworld_avec_spawn_uhc/play.epicube.fr-1.8-2310-2.zip"),
            new Dl("play.epicube.fr-1.8-2777-4 (2016-01-17)", "overworld_avec_spawn_uhc/play.epicube.fr-1.8-2777-4.zip"),
            new Dl("play.epicube.fr-1.8-2944-2 (2016-02-02)", "overworld_avec_spawn_uhc/play.epicube.fr-1.8-2944-2.zip"),
            new Dl("PLAY.EPICUBE.FR-1.8-6661-2 (2017-09-09)", "overworld_avec_spawn_uhc/play.epicube.fr-1.8-6661-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-2031", "2015-11-02 12:19:33 UTC"),
            rs("play.epicube.fr-1.8-2310", "2015-11-28 20:24:17 UTC"),
            rs("play.epicube.fr-1.8-2777", "2016-01-17 14:03:56 UTC"),
            rs("play.epicube.fr-1.8-2944", "2016-02-02 20:19:18 UTC"),
            rs("PLAY.EPICUBE.FR-1.8-6661", "2017-09-09 16:05:17 UTC"),
        ],
        false
    ),

    new EpiMap(
        Game[20], "Map inconnue (?)",
        [
            new Dl("play.epicube.fr-1.8-670-2 (2015-08-19)", "map_inconnue/play.epicube.fr-1.8-670-2.zip"),
        ],
        [
            rs("play.epicube.fr-1.8-670", "2015-08-19 11:37:28 UTC"),
        ],
        false
    ),
];

export const EPICUBE_TAGS: ITagsMeta = new Map(Object.entries({
    "jeu": Game,
    "fusionne": ["true", "false"],
}));
