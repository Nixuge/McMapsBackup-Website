<script setup lang="ts">
import TST from '@/components/server/transitions/TextSlideTransitionElementViewer.vue'
import { currentMap as CM } from '@/ts/manager/CurrentMap';
import { FantaBobWorldMap } from './FantaBobWorldMap';
import { computed } from 'vue';

const currentMap = computed(() => {
    return CM.value as FantaBobWorldMap;
});

const mainDownload = computed(() => {
    return currentMap.value.isMerged && currentMap.value.downloads.length > 0
        ? currentMap.value.downloads[0]
        : undefined;
});

const individualDownloads = computed(() => {
    if (currentMap.value.isMerged) {
        return currentMap.value.downloads.slice(1);
    }
    return currentMap.value.downloads;
});
</script>

<template>
    <div class="text" v-if="currentMap.minigame != ''">
        <TST><h1 :key="currentMap.minigame">{{ currentMap.minigame }}</h1></TST>
        <hr>
        <TST><h1 :key="currentMap.mapName">{{ currentMap.mapName }}</h1></TST>
        <hr>
        <TST><div :key="'dl-' + currentMap.id" v-if="currentMap.downloads.length != 0">
            <h1>Téléchargements:</h1>
            <ul v-if="mainDownload != undefined">
                <a :href="currentMap.getDownloadUrl(mainDownload.url)">
                    <li>{{ mainDownload.name }}</li>
                </a>
            </ul>

            <template v-if="individualDownloads.length > 0">
                <ul v-if="!currentMap.isMerged && individualDownloads.length <= 4">
                    <a v-for="download in individualDownloads" :key="download.url" :href="currentMap.getDownloadUrl(download.url)">
                        <li>{{ download.name }}</li>
                    </a>
                </ul>
                <details v-else class="collapsible">
                    <summary>Maps individuelles des replays ({{ individualDownloads.length }})</summary>
                    <ul class="compact-list">
                        <a v-for="download in individualDownloads" :key="download.url" :href="currentMap.getDownloadUrl(download.url)">
                            <li>{{ download.name }}</li>
                        </a>
                    </ul>
                </details>
            </template>
        </div></TST>

        <TST><div :key="'replays-' + currentMap.id" v-if="currentMap.replaySources.length > 0">
            <hr>
            <h1>Sources des replays ({{ currentMap.replaySources.length }}):</h1>
            <ul v-if="currentMap.replaySources.length <= 6" class="replay-list">
                <li v-for="source in currentMap.replaySources" :key="source.replay">
                    <span class="replay-name">{{ source.replay }}</span>
                    <span class="replay-date"> — {{ source.date }}</span>
                </li>
            </ul>
            <details v-else class="collapsible">
                <summary>Voir les {{ currentMap.replaySources.length }} replays</summary>
                <ul class="replay-list">
                    <li v-for="source in currentMap.replaySources" :key="source.replay">
                        <span class="replay-name">{{ source.replay }}</span>
                        <span class="replay-date"> — {{ source.date }}</span>
                    </li>
                </ul>
            </details>
        </div></TST>

        <TST><div :key="currentMap.commentaries" v-if="currentMap.commentaries != undefined">
            <hr>
            <h1>Infos additionnelles</h1>
            <h2>{{ currentMap.commentaries }}</h2>
        </div></TST>
    </div>
    <div class="text" v-else>
        <TST><h1>Aucune map sélectionnée</h1></TST>
    </div>
</template>

<style scoped>
.text {
    padding: 10px;
}

h1 {
    margin: 0;
}

li {
    font-size: 150%;
}

a {
    color: rgb(255, 168, 212);
}

a:visited {
    color: hotpink;
}

.collapsible {
    margin-top: 8px;
}

.collapsible > summary {
    cursor: pointer;
    font-size: 120%;
    font-weight: bold;
    user-select: none;
    padding: 4px 0;
}

.compact-list li {
    font-size: 110%;
    word-break: break-word;
}

.replay-list {
    margin: 6px 0 0 0;
    padding-left: 20px;
}

.replay-list li {
    font-size: 105%;
    word-break: break-word;
}

.replay-date {
    opacity: 0.85;
}
</style>
