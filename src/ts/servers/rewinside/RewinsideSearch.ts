// Could extend SearchEngine instead

import { OptionalTag, TagNode } from "@/ts/data/Tag";
import { textToBool } from "@/ts/utils/TextUtils";
import { RewinsideMap } from "./RewinsideMap";
import { IServerSearch } from "@/ts/server/IServerSearch";
import { ITagsMeta } from "@/ts/server/IServerMeta";
import { REWINSIDE_TAGS } from "./RewinsideData";

export class RewinsideSearch implements IServerSearch<RewinsideMap> {
    public validTags: ITagsMeta = REWINSIDE_TAGS;
    public exampleStrings: string[] = [
        "game:bedwars Platzangst",
        "game:getdown LSD",
        "merged:true game:survivalgames"
    ];

    private gameTag: OptionalTag;
    private mergedTag: OptionalTag;
    private wantsMerged: boolean | undefined;
    private remaining: string = "";

    public grabTags(tagNode: TagNode) {
        this.gameTag = tagNode.getTag("game");
        this.mergedTag = tagNode.getTag("merged");
        this.wantsMerged = this.mergedTag == undefined ? undefined : textToBool(this.mergedTag.value);
        this.remaining = tagNode.getRemaining();
    }

    public isMapGood(map: RewinsideMap) {
        if (this.mergedTag != undefined) {
            if (!((map.isMerged && this.wantsMerged) || (!map.isMerged && !this.wantsMerged))) {
                return false;
            }
        }

        if ((this.gameTag != undefined && !map.sanitizedMinigame.includes(this.gameTag.value)) ||
            (this.remaining != "" && !map.sanitizedMapName.includes(this.remaining))) {
            return false;
        }
        return true;
    }
}
