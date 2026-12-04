import { defineAsyncComponent } from "vue";

import { IServerMeta } from "@/ts/server/IServerMeta";
import { FantaBobWorldSearch } from "./FantaBobWorldSearch";
import { FANTABOBWORLD_MAPS } from "./FantaBobWorldData";

export class FantaBobWorldMeta implements IServerMeta {
    public subUrl = "fantabobworld-temp";
    public serverSearcher = FantaBobWorldSearch;
    public serverMaps = FANTABOBWORLD_MAPS;
    public elementViewerComponent = defineAsyncComponent(() => import('@/ts/servers/fantabobworld/FantaBobWorldComponent.vue'));
}
