import router from "@/router";
import { currentMap, searchForMap } from "@/ts/manager/CurrentMap";
import { PageManager } from "@/ts/manager/PageManager";
import { serverSubUrl, setServer } from "@/ts/server/CurrentServer";
import { EmptyServerMap } from "@/ts/server/ServerMap";

export function updateUrl() {
    const server = serverSubUrl.value;
    if (!server)
        return;

    const page = String(PageManager.getPage());
    const minigame = currentMap.value.minigame;
    const mapname = currentMap.value.mapName;

    if (minigame && mapname) {
        router.push({ name: "ServerFull", params: { server, page, minigame, mapname } });
    } else if (minigame) {
        router.push({ name: "ServerMinigame", params: { server, page, minigame } });
    } else {
        router.push({ name: "ServerPage", params: { server, page } });
    }
}

export async function parseUrlArgs() {
    const params = router.currentRoute.value.params;
    const server = params.server;
    const page = params.page;
    const minigame = params.minigame;
    const mapname = params.mapname;
    
    // Same as SearchInput.vue's inputelement, may be adapted to be cached between servers
    let num = Number.parseInt(page as string);
    PageManager.page.value = (num < 1 || Number.isNaN(num))? 1 : num;        

    // Note: server !== serverSubUrl.value required otherwise fucks up when
    // clicking on a map while searching for smth
    if (server != null && server !== serverSubUrl.value) {
        await setServer(server as string);
    }

    if (mapname != null) {
        searchForMap(minigame.toString(), mapname.toString());
    } else {
        currentMap.value = new EmptyServerMap();
    }
}
