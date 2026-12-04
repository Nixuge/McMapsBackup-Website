import { defineAsyncComponent } from "vue";

import { IServerMeta } from "@/ts/server/IServerMeta";
import { EpicubeSearch } from "./EpicubeSearch";
import { EPICUBE_MAPS } from "./EpicubeData";

// TEMPORARY DATA/FORMAT. WILL BE REWORKED ONCE I HAVE FREE TIME.

export class EpicubeMeta implements IServerMeta {
    public subUrl = "epicube-temp";
    public serverSearcher = EpicubeSearch;
    public serverMaps = EPICUBE_MAPS;
    public elementViewerComponent = defineAsyncComponent(() => import('@/ts/servers/epicube/EpicubeComponent.vue'));
}
