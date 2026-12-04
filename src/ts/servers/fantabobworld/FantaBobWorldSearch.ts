// Could extend SearchEngine instead

import { OptionalTag, TagNode } from "@/ts/data/Tag";
import { textToBool } from "@/ts/utils/TextUtils";
import { FantaBobWorldMap } from "./FantaBobWorldMap";
import { IServerSearch } from "@/ts/server/IServerSearch";
import { ITagsMeta } from "@/ts/server/IServerMeta";
import { FANTABOBWORLD_TAGS } from "./FantaBobWorldData";

export class FantaBobWorldSearch implements IServerSearch<FantaBobWorldMap> {
    public validTags: ITagsMeta = FANTABOBWORLD_TAGS;
    public exampleStrings: string[] = [
        "jeu:skywars Steampunk",
        "jeu:lobby Hub",
        "fusionne:true jeu:deacoudre"
    ];

    private gameTag: OptionalTag;
    private mergedTag: OptionalTag;
    private wantsMerged: boolean | undefined;
    private remaining: string = "";

    public grabTags(tagNode: TagNode) {
        this.gameTag = tagNode.getTag("jeu");
        this.mergedTag = tagNode.getTag("fusionne");
        this.wantsMerged = this.mergedTag == undefined ? undefined : textToBool(this.mergedTag.value);
        this.remaining = tagNode.getRemaining();
    }

    public isMapGood(map: FantaBobWorldMap) {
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
