import { defineAsyncComponent } from "vue";

import { IServerMeta } from "@/ts/server/IServerMeta";
import { RewinsideSearch } from "./RewinsideSearch";
import { REWINSIDE_MAPS } from "./RewinsideData";

export class RewinsideMeta implements IServerMeta {
    public subUrl = "rewinside-temp";
    public serverSearcher = RewinsideSearch;
    public serverMaps = REWINSIDE_MAPS;
    public elementViewerComponent = defineAsyncComponent(() => import('@/ts/servers/rewinside/RewinsideComponent.vue'));
}
