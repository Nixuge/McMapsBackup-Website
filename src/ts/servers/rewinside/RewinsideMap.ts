import { DownloadInput, FileType, ServerMap } from "@/ts/server/ServerMap";

export interface ReplaySource {
    replay: string;
    date: string;
}

export class RewinsideMap extends ServerMap {
    public replaySources: ReplaySource[];
    public isMerged: boolean;

    constructor(
        minigame: string,
        mapName: string,
        downloads?: DownloadInput,
        replaySources: ReplaySource[] = [],
        isMerged: boolean = false,
        commentaries?: string
    ) {
        super(minigame, mapName, downloads, undefined, commentaries);
        this.replaySources = replaySources;
        this.isMerged = isMerged;
    }

    getBaseUrl(fileType: FileType): string {
        let base = "/static/rewinside-temp/";
        base += fileType + "/";
        base += this.sanitizedMinigame + "/";
        return base;
    }
}
