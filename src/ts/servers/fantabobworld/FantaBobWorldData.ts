import { ITagsMeta } from "@/ts/server/IServerMeta";
import { FantaBobWorldMap as FbwMap, ReplaySource } from "./FantaBobWorldMap";
import { Download as Dl } from "@/ts/server/ServerMap";

const Game: Array<string> = [
    "Lobby",
    "Bropocalypse",
    "Dé à Coudre",
    "Rush",
    "SkyWars",
    "SplatCube",
    "SurvivalGame",
];

function rs(replay: string, date: string): ReplaySource {
    return { replay, date };
}

export const FANTABOBWORLD_MAPS: Array<FbwMap> = [
    new FbwMap(
        Game[0], "Hub (Pré-Rush / SplatCube)",
        [
            new Dl("Téléchargement principal (fusionné)", "hub_pre_rush_splatcube/merged.zip"),
            new Dl("play.fantabobworld.com-1.8-1350-1 (2015-09-13)", "hub_pre_rush_splatcube/play.fantabobworld.com-1.8-1350-1.zip"),
            new Dl("play.fantabobworld.com-1.8-1350-4 (2015-09-13)", "hub_pre_rush_splatcube/play.fantabobworld.com-1.8-1350-4.zip"),
            new Dl("play.fantabobworld.com-1.8-1353-1 (2015-09-13)", "hub_pre_rush_splatcube/play.fantabobworld.com-1.8-1353-1.zip"),
            new Dl("play.fantabobworld.com-1.8-1353-4 (2015-09-13)", "hub_pre_rush_splatcube/play.fantabobworld.com-1.8-1353-4.zip"),
            new Dl("play.fantabobworld.com-1.8-1515-1 (2015-09-26)", "hub_pre_rush_splatcube/play.fantabobworld.com-1.8-1515-1.zip"),
            new Dl("Play.Fantabobworld.com-1.8-1821-1 (2015-10-17)", "hub_pre_rush_splatcube/play.fantabobworld.com-1.8-1821-1.zip"),
            new Dl("play.fantabobworld.com-1.8-1824-1 (2015-10-17)", "hub_pre_rush_splatcube/play.fantabobworld.com-1.8-1824-1.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-1350", "2015-09-13 07:05:43 UTC"),
            rs("play.fantabobworld.com-1.8-1353", "2015-09-13 12:54:14 UTC"),
            rs("play.fantabobworld.com-1.8-1515", "2015-09-26 09:21:34 UTC"),
            rs("Play.Fantabobworld.com-1.8-1821", "2015-10-17 17:30:11 UTC"),
            rs("play.fantabobworld.com-1.8-1824", "2015-10-17 21:36:36 UTC"),
        ],
        true
    ),
    new FbwMap(
        Game[0], "Hub Noël (Pré-Rush / Post-SplatCube)",
        [
            new Dl("Téléchargement principal (fusionné)", "hub_noel_pre_rush_post_splatcube/merged.zip"),
            new Dl("play.fantabobworld.com-1.8-2349-1 (2015-12-02)", "hub_noel_pre_rush_post_splatcube/play.fantabobworld.com-1.8-2349-1.zip"),
            new Dl("play.fantabobworld.com-1.8-2350-1 (2015-12-02)", "hub_noel_pre_rush_post_splatcube/play.fantabobworld.com-1.8-2350-1.zip"),
            new Dl("play.fantabobworld.com-1.8-2488-1 (2015-12-14)", "hub_noel_pre_rush_post_splatcube/play.fantabobworld.com-1.8-2488-1.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2349", "2015-12-02 14:17:26 UTC"),
            rs("play.fantabobworld.com-1.8-2350", "2015-12-02 15:00:31 UTC"),
            rs("play.fantabobworld.com-1.8-2488", "2015-12-14 01:03:21 UTC"),
        ],
        true
    ),
    new FbwMap(
        Game[0], "Hub (Post-Rush / SplatCube)",
        [
            new Dl("Téléchargement principal (fusionné)", "hub_post_rush_splatcube/merged.zip"),
            new Dl("play.fantabobworld.com-1.8-2950-1 (2016-02-03)", "hub_post_rush_splatcube/play.fantabobworld.com-1.8-2950-1.zip"),
            new Dl("PLAY.FANTABOBWORLD.COM-1.8-3109-1 (2016-02-21)", "hub_post_rush_splatcube/play.fantabobworld.com-1.8-3109-1.zip"),
            new Dl("play.fantabobworld.com-1.8-3190-1 (2016-03-03)", "hub_post_rush_splatcube/play.fantabobworld.com-1.8-3190-1.zip"),
            new Dl("play.fantabobworld.com-1.8-3230-1 (2016-03-07)", "hub_post_rush_splatcube/play.fantabobworld.com-1.8-3230-1.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-1 (2016-04-21)", "hub_post_rush_splatcube/play.fantabobworld.com-1.8-3571-1.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-5 (2016-04-21)", "hub_post_rush_splatcube/play.fantabobworld.com-1.8-3571-5.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-10 (2016-04-21)", "hub_post_rush_splatcube/play.fantabobworld.com-1.8-3571-10.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-13 (2016-04-21)", "hub_post_rush_splatcube/play.fantabobworld.com-1.8-3571-13.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2950", "2016-02-03 16:56:24 UTC"),
            rs("PLAY.FANTABOBWORLD.COM-1.8-3109", "2016-02-21 12:04:47 UTC"),
            rs("play.fantabobworld.com-1.8-3190", "2016-03-03 06:32:56 UTC"),
            rs("play.fantabobworld.com-1.8-3230", "2016-03-07 20:18:56 UTC"),
            rs("play.fantabobworld.com-1.8-3571", "2016-04-21 21:32:40 UTC"),
        ],
        true
    ),
    new FbwMap(
        Game[0], "Game Launcher - Islands (SkyWars)",
        [
            new Dl("Téléchargement principal (fusionné)", "game_launcher_islands/merged.zip"),
            new Dl("Play.Fantabobworld.com-1.8-1821-2 (2015-10-17)", "game_launcher_islands/play.fantabobworld.com-1.8-1821-2.zip"),
            new Dl("Play.Fantabobworld.com-1.8-1821-4 (2015-10-17)", "game_launcher_islands/play.fantabobworld.com-1.8-1821-4.zip"),
            new Dl("play.fantabobworld.com-1.8-1824-2 (2015-10-17)", "game_launcher_islands/play.fantabobworld.com-1.8-1824-2.zip"),
            new Dl("play.fantabobworld.com-1.8-1824-4 (2015-10-17)", "game_launcher_islands/play.fantabobworld.com-1.8-1824-4.zip"),
            new Dl("play.fantabobworld.com-1.8-2950-2 (2016-02-03)", "game_launcher_islands/play.fantabobworld.com-1.8-2950-2.zip"),
            new Dl("play.fantabobworld.com-1.8-2950-4 (2016-02-03)", "game_launcher_islands/play.fantabobworld.com-1.8-2950-4.zip"),
            new Dl("play.fantabobworld.com-1.8-2950-6 (2016-02-03)", "game_launcher_islands/play.fantabobworld.com-1.8-2950-6.zip"),
            new Dl("play.fantabobworld.com-1.8-2950-8 (2016-02-03)", "game_launcher_islands/play.fantabobworld.com-1.8-2950-8.zip"),
            new Dl("PLAY.FANTABOBWORLD.COM-1.8-3109-2 (2016-02-21)", "game_launcher_islands/play.fantabobworld.com-1.8-3109-2.zip"),
            new Dl("play.fantabobworld.com-1.8-3190-2 (2016-03-03)", "game_launcher_islands/play.fantabobworld.com-1.8-3190-2.zip"),
            new Dl("play.fantabobworld.com-1.8-3190-4 (2016-03-03)", "game_launcher_islands/play.fantabobworld.com-1.8-3190-4.zip"),
            new Dl("play.fantabobworld.com-1.8-3190-6 (2016-03-03)", "game_launcher_islands/play.fantabobworld.com-1.8-3190-6.zip"),
            new Dl("play.fantabobworld.com-1.8-3230-2 (2016-03-07)", "game_launcher_islands/play.fantabobworld.com-1.8-3230-2.zip"),
            new Dl("play.fantabobworld.com-1.8-3230-3 (2016-03-07)", "game_launcher_islands/play.fantabobworld.com-1.8-3230-3.zip"),
        ],
        [
            rs("Play.Fantabobworld.com-1.8-1821", "2015-10-17 17:30:11 UTC"),
            rs("play.fantabobworld.com-1.8-1824", "2015-10-17 21:36:36 UTC"),
            rs("play.fantabobworld.com-1.8-2950", "2016-02-03 16:56:24 UTC"),
            rs("PLAY.FANTABOBWORLD.COM-1.8-3109", "2016-02-21 12:04:47 UTC"),
            rs("play.fantabobworld.com-1.8-3190", "2016-03-03 06:32:56 UTC"),
            rs("play.fantabobworld.com-1.8-3230", "2016-03-07 20:18:56 UTC"),
        ],
        true
    ),
    new FbwMap(
        Game[0], "Game Launcher - Islands Noël (SkyWars)",
        [
            new Dl("Téléchargement principal (fusionné)", "game_launcher_islands_christmas/merged.zip"),
            new Dl("play.fantabobworld.com-1.8-2349-2 (2015-12-02)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2349-2.zip"),
            new Dl("play.fantabobworld.com-1.8-2349-4 (2015-12-02)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2349-4.zip"),
            new Dl("play.fantabobworld.com-1.8-2349-6 (2015-12-02)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2349-6.zip"),
            new Dl("play.fantabobworld.com-1.8-2350-2 (2015-12-02)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2350-2.zip"),
            new Dl("play.fantabobworld.com-1.8-2350-4 (2015-12-02)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2350-4.zip"),
            new Dl("play.fantabobworld.com-1.8-2350-6 (2015-12-02)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2350-6.zip"),
            new Dl("play.fantabobworld.com-1.8-2350-8 (2015-12-02)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2350-8.zip"),
            new Dl("play.fantabobworld.com-1.8-2350-10 (2015-12-02)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2350-10.zip"),
            new Dl("play.fantabobworld.com-1.8-2350-12 (2015-12-02)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2350-12.zip"),
            new Dl("play.fantabobworld.com-1.8-2350-14 (2015-12-02)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2350-14.zip"),
            new Dl("play.fantabobworld.com-1.8-2488-2 (2015-12-14)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2488-2.zip"),
            new Dl("play.fantabobworld.com-1.8-2488-4 (2015-12-14)", "game_launcher_islands_christmas/play.fantabobworld.com-1.8-2488-4.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2349", "2015-12-02 14:17:26 UTC"),
            rs("play.fantabobworld.com-1.8-2350", "2015-12-02 15:00:31 UTC"),
            rs("play.fantabobworld.com-1.8-2488", "2015-12-14 01:03:21 UTC"),
        ],
        true
    ),
    new FbwMap(
        Game[0], "Game Launcher - Green Ball",
        [
            new Dl("Téléchargement principal (fusionné)", "game_launcher_green_ball/merged.zip"),
            new Dl("play.fantabobworld.com-1.8-1515-2 (2015-09-26)", "game_launcher_green_ball/play.fantabobworld.com-1.8-1515-2.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-16 (2016-04-21)", "game_launcher_green_ball/play.fantabobworld.com-1.8-3571-16.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-18 (2016-04-21)", "game_launcher_green_ball/play.fantabobworld.com-1.8-3571-18.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-20 (2016-04-21)", "game_launcher_green_ball/play.fantabobworld.com-1.8-3571-20.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-1515", "2015-09-26 09:21:34 UTC"),
            rs("play.fantabobworld.com-1.8-3571", "2016-04-21 21:32:40 UTC"),
        ],
        true
    ),
    new FbwMap(
        Game[0], "Game Launcher - Rush",
        [
            new Dl("Téléchargement principal (fusionné)", "game_launcher_rush/merged.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-3 (2016-04-21)", "game_launcher_rush/play.fantabobworld.com-1.8-3571-3.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-7 (2016-04-21)", "game_launcher_rush/play.fantabobworld.com-1.8-3571-7.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-8 (2016-04-21)", "game_launcher_rush/play.fantabobworld.com-1.8-3571-8.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-11 (2016-04-21)", "game_launcher_rush/play.fantabobworld.com-1.8-3571-11.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-3571", "2016-04-21 21:32:40 UTC"),
        ],
        true
    ),
    new FbwMap(
        Game[0], "Game Launcher - Ville SplatCube",
        [
            new Dl("Téléchargement principal (fusionné)", "game_launcher_ville_splatcube/merged.zip"),
            new Dl("play.fantabobworld.com-1.8-1350-2 (2015-09-13)", "game_launcher_ville_splatcube/play.fantabobworld.com-1.8-1350-2.zip"),
            new Dl("play.fantabobworld.com-1.8-1353-2 (2015-09-13)", "game_launcher_ville_splatcube/play.fantabobworld.com-1.8-1353-2.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-1350", "2015-09-13 07:05:43 UTC"),
            rs("play.fantabobworld.com-1.8-1353", "2015-09-13 12:54:14 UTC"),
        ],
        true
    ),
    new FbwMap(
        Game[0], "Game Launcher - Aigle Américain Noël (Bropocalypse)",
        [
            new Dl("Téléchargement principal (fusionné)", "game_launcher_aigle_americain_noel/merged.zip"),
            new Dl("play.fantabobworld.com-1.8-2563-1 (2015-12-22)", "game_launcher_aigle_americain_noel/play.fantabobworld.com-1.8-2563-1.zip"),
            new Dl("play.fantabobworld.com-1.8-2563-3 (2015-12-22)", "game_launcher_aigle_americain_noel/play.fantabobworld.com-1.8-2563-3.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2563", "2015-12-22 13:32:41 UTC"),
        ],
        true
    ),

    new FbwMap(
        Game[1], "Jungle",
        [
            new Dl("play.fantabobworld.com-1.8-2563-2 (2015-12-22)", "jungle/play.fantabobworld.com-1.8-2563-2.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2563", "2015-12-22 13:32:41 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[1], "Mesa",
        [
            new Dl("play.fantabobworld.com-1.8-2563-4 (2015-12-22)", "mesa/play.fantabobworld.com-1.8-2563-4.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2563", "2015-12-22 13:32:41 UTC"),
        ],
        false
    ),

    new FbwMap(
        Game[2], "Jungle Bateau",
        [
            new Dl("Téléchargement principal (fusionné)", "jungle_bateau/merged.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-17 (2016-04-21)", "jungle_bateau/play.fantabobworld.com-1.8-3571-17.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-21 (2016-04-21)", "jungle_bateau/play.fantabobworld.com-1.8-3571-21.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-3571", "2016-04-21 21:32:40 UTC"),
        ],
        true
    ),

    new FbwMap(
        Game[3], "Rush",
        [
            new Dl("play.fantabobworld.com-1.8-3230-5 (2016-03-07)", "rush/play.fantabobworld.com-1.8-3230-5.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-3230", "2016-03-07 20:18:56 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[3], "Mega-Rush",
        [
            new Dl("play.fantabobworld.com-1.8-3571-6 (2016-04-21)", "mega_rush/play.fantabobworld.com-1.8-3571-6.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-3571", "2016-04-21 21:32:40 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[3], "Old Mega-Rush",
        [
            new Dl("play.fantabobworld.com-1.8-3571-2 (2016-04-21)", "old_mega_rush/play.fantabobworld.com-1.8-3571-2.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-3571", "2016-04-21 21:32:40 UTC"),
        ],
        false
    ),

    new FbwMap(
        Game[4], "Steampunk",
        [
            new Dl("Téléchargement principal (fusionné)", "steampunk/merged.zip"),
            new Dl("play.fantabobworld.com-1.8-2349-3 (2015-12-02)", "steampunk/play.fantabobworld.com-1.8-2349-3.zip"),
            new Dl("play.fantabobworld.com-1.8-2350-5 (2015-12-02)", "steampunk/play.fantabobworld.com-1.8-2350-5.zip"),
            new Dl("play.fantabobworld.com-1.8-3190-7 (2016-03-03)", "steampunk/play.fantabobworld.com-1.8-3190-7.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2349", "2015-12-02 14:17:26 UTC"),
            rs("play.fantabobworld.com-1.8-2350", "2015-12-02 15:00:31 UTC"),
            rs("play.fantabobworld.com-1.8-3190", "2016-03-03 06:32:56 UTC"),
        ],
        true
    ),
    new FbwMap(
        Game[4], "Steampunk (Non fusionné)",
        [
            new Dl("play.fantabobworld.com-1.8-2349-5 (2015-12-02)", "steampunk_unmatched/play.fantabobworld.com-1.8-2349-5.zip"),
            new Dl("play.fantabobworld.com-1.8-2350-9 (2015-12-02)", "steampunk_unmatched/play.fantabobworld.com-1.8-2350-9.zip"),
            new Dl("play.fantabobworld.com-1.8-2350-11 (2015-12-02)", "steampunk_unmatched/play.fantabobworld.com-1.8-2350-11.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2349", "2015-12-02 14:17:26 UTC"),
            rs("play.fantabobworld.com-1.8-2350", "2015-12-02 15:00:31 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[4], "Dirt",
        [
            new Dl("Play.Fantabobworld.com-1.8-1821-3 (2015-10-17)", "dirt/play.fantabobworld.com-1.8-1821-3.zip"),
            new Dl("play.fantabobworld.com-1.8-2950-7 (2016-02-03)", "dirt/play.fantabobworld.com-1.8-2950-7.zip"),
        ],
        [
            rs("Play.Fantabobworld.com-1.8-1821", "2015-10-17 17:30:11 UTC"),
            rs("play.fantabobworld.com-1.8-2950", "2016-02-03 16:56:24 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[4], "Ice",
        [
            new Dl("play.fantabobworld.com-1.8-2350-3 (2015-12-02)", "ice/play.fantabobworld.com-1.8-2350-3.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2350", "2015-12-02 15:00:31 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[4], "Ice 2",
        [
            new Dl("play.fantabobworld.com-1.8-2350-13 (2015-12-02)", "ice_2/play.fantabobworld.com-1.8-2350-13.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2350", "2015-12-02 15:00:31 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[4], "Nether",
        [
            new Dl("PLAY.FANTABOBWORLD.COM-1.8-3109-3 (2016-02-21)", "nether/play.fantabobworld.com-1.8-3109-3.zip"),
            new Dl("play.fantabobworld.com-1.8-3190-3 (2016-03-03)", "nether/play.fantabobworld.com-1.8-3190-3.zip"),
        ],
        [
            rs("PLAY.FANTABOBWORLD.COM-1.8-3109", "2016-02-21 12:04:47 UTC"),
            rs("play.fantabobworld.com-1.8-3190", "2016-03-03 06:32:56 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[4], "Nuage",
        [
            new Dl("play.fantabobworld.com-1.8-2488-3 (2015-12-14)", "nuage/play.fantabobworld.com-1.8-2488-3.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2488", "2015-12-14 01:03:21 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[4], "Pélicans",
        [
            new Dl("play.fantabobworld.com-1.8-1824-3 (2015-10-17)", "pelicans/play.fantabobworld.com-1.8-1824-3.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-1824", "2015-10-17 21:36:36 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[4], "Poulet",
        [
            new Dl("play.fantabobworld.com-1.8-2350-7 (2015-12-02)", "poulet/play.fantabobworld.com-1.8-2350-7.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2350", "2015-12-02 15:00:31 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[4], "SK_Noel_1",
        [
            new Dl("play.fantabobworld.com-1.8-3190-5 (2016-03-03)", "sk_noel_1/play.fantabobworld.com-1.8-3190-5.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-3190", "2016-03-03 06:32:56 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[4], "Towers",
        [
            new Dl("play.fantabobworld.com-1.8-3230-4 (2016-03-07)", "towers/play.fantabobworld.com-1.8-3230-4.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-3230", "2016-03-07 20:18:56 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[4], "Robot (Inconnue?)",
        [
            new Dl("play.fantabobworld.com-1.8-2950-5 (2016-02-03)", "robot/play.fantabobworld.com-1.8-2950-5.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2950", "2016-02-03 16:56:24 UTC"),
        ],
        false
    ),
    new FbwMap(
        Game[4], "Vanilla",
        [
            new Dl("play.fantabobworld.com-1.8-2950-3 (2016-02-03)", "vanilla/play.fantabobworld.com-1.8-2950-3.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-2950", "2016-02-03 16:56:24 UTC"),
        ],
        false
    ),

    new FbwMap(
        Game[5], "Oak Planks / Orange Sandstone",
        [
            new Dl("play.fantabobworld.com-1.8-1350-3 (2015-09-13)", "oak_planks_orange_sandstone/play.fantabobworld.com-1.8-1350-3.zip"),
            new Dl("play.fantabobworld.com-1.8-1353-3 (2015-09-13)", "oak_planks_orange_sandstone/play.fantabobworld.com-1.8-1353-3.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-1350", "2015-09-13 07:05:43 UTC"),
            rs("play.fantabobworld.com-1.8-1353", "2015-09-13 12:54:14 UTC"),
        ],
        false
    ),

    new FbwMap(
        Game[6], "Colisée Sable (lsu1)",
        [
            new Dl("Téléchargement principal (fusionné)", "colisee_sable_lsu1/merged.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-15 (2016-04-21)", "colisee_sable_lsu1/play.fantabobworld.com-1.8-3571-15.zip"),
            new Dl("play.fantabobworld.com-1.8-3571-19 (2016-04-21)", "colisee_sable_lsu1/play.fantabobworld.com-1.8-3571-19.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-3571", "2016-04-21 21:32:40 UTC"),
        ],
        true
    ),
    new FbwMap(
        Game[6], "SurvivalGame",
        [
            new Dl("play.fantabobworld.com-1.8-3571-14 (2016-04-21)", "survivalgame/play.fantabobworld.com-1.8-3571-14.zip"),
        ],
        [
            rs("play.fantabobworld.com-1.8-3571", "2016-04-21 21:32:40 UTC"),
        ],
        false
    ),
];

export const FANTABOBWORLD_TAGS: ITagsMeta = new Map(Object.entries({
    "jeu": Game,
    "fusionne": ["true", "false"],
}));
