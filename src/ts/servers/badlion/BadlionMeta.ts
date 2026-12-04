import { defineAsyncComponent } from "vue";

import { IServerMeta } from "@/ts/server/IServerMeta";
import { BadlionSearch } from "./BadlionSearch";
import { BADLION_MAPS } from "./BadlionData";

export class BadlionMeta implements IServerMeta {
    public subUrl = "badlion";
    public serverSearcher = BadlionSearch;
    public serverMaps = BADLION_MAPS;
    public elementViewerComponent = defineAsyncComponent(() => import('@/ts/servers/badlion/BadlionComponent.vue'));
}
