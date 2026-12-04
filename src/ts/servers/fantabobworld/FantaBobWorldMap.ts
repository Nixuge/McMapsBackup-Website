import { DownloadInput, FileType, ServerMap } from "@/ts/server/ServerMap";

export interface ReplaySource {
    replay: string;
    date: string;
}

export class FantaBobWorldMap extends ServerMap {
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

    protected override getDefaultDownloadName(): string {
        return "Téléchargement principal";
    }

    getBaseUrl(fileType: FileType): string {
        let base = "/static/fantabobworld-temp/";
        base += fileType + "/";
        base += this.sanitizedMinigame + "/";
        return base;
    }
}
