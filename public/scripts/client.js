"use strict";
var TileGroup;
(function (TileGroup) {
    TileGroup[TileGroup["WAN"] = 0] = "WAN";
    TileGroup[TileGroup["BING"] = 1] = "BING";
    TileGroup[TileGroup["TIAO"] = 2] = "TIAO";
    TileGroup[TileGroup["HONOUR"] = 3] = "HONOUR";
    TileGroup[TileGroup["FLOWER"] = 4] = "FLOWER";
})(TileGroup || (TileGroup = {}));
var TileId;
(function (TileId) {
    TileId[TileId["BING_1"] = 0] = "BING_1";
    TileId[TileId["BING_2"] = 1] = "BING_2";
    TileId[TileId["BING_3"] = 2] = "BING_3";
    TileId[TileId["BING_4"] = 3] = "BING_4";
    TileId[TileId["BING_5"] = 4] = "BING_5";
    TileId[TileId["BING_6"] = 5] = "BING_6";
    TileId[TileId["BING_7"] = 6] = "BING_7";
    TileId[TileId["BING_8"] = 7] = "BING_8";
    TileId[TileId["BING_9"] = 8] = "BING_9";
    TileId[TileId["TIAO_1"] = 9] = "TIAO_1";
    TileId[TileId["TIAO_2"] = 10] = "TIAO_2";
    TileId[TileId["TIAO_3"] = 11] = "TIAO_3";
    TileId[TileId["TIAO_4"] = 12] = "TIAO_4";
    TileId[TileId["TIAO_5"] = 13] = "TIAO_5";
    TileId[TileId["TIAO_6"] = 14] = "TIAO_6";
    TileId[TileId["TIAO_7"] = 15] = "TIAO_7";
    TileId[TileId["TIAO_8"] = 16] = "TIAO_8";
    TileId[TileId["TIAO_9"] = 17] = "TIAO_9";
    TileId[TileId["WAN_1"] = 18] = "WAN_1";
    TileId[TileId["WAN_2"] = 19] = "WAN_2";
    TileId[TileId["WAN_3"] = 20] = "WAN_3";
    TileId[TileId["WAN_4"] = 21] = "WAN_4";
    TileId[TileId["WAN_5"] = 22] = "WAN_5";
    TileId[TileId["WAN_6"] = 23] = "WAN_6";
    TileId[TileId["WAN_7"] = 24] = "WAN_7";
    TileId[TileId["WAN_8"] = 25] = "WAN_8";
    TileId[TileId["WAN_9"] = 26] = "WAN_9";
    TileId[TileId["HONOUR_1"] = 27] = "HONOUR_1";
    TileId[TileId["HONOUR_2"] = 28] = "HONOUR_2";
    TileId[TileId["HONOUR_3"] = 29] = "HONOUR_3";
    TileId[TileId["HONOUR_4"] = 30] = "HONOUR_4";
    TileId[TileId["HONOUR_5"] = 31] = "HONOUR_5";
    TileId[TileId["HONOUR_6"] = 32] = "HONOUR_6";
    TileId[TileId["HONOUR_7"] = 33] = "HONOUR_7";
    TileId[TileId["FLOWER_1"] = 34] = "FLOWER_1";
    TileId[TileId["FLOWER_2"] = 35] = "FLOWER_2";
    TileId[TileId["FLOWER_3"] = 36] = "FLOWER_3";
    TileId[TileId["FLOWER_4"] = 37] = "FLOWER_4";
    TileId[TileId["FLOWER_5"] = 38] = "FLOWER_5";
    TileId[TileId["FLOWER_6"] = 39] = "FLOWER_6";
    TileId[TileId["FLOWER_7"] = 40] = "FLOWER_7";
    TileId[TileId["FLOWER_8"] = 41] = "FLOWER_8";
})(TileId || (TileId = {}));
function typeFromId(id) {
    if (0 <= id && id <= 8) {
        return TileGroup.BING;
    }
    else if (8 < id && id <= 16) {
        return TileGroup.TIAO;
    }
    else if (16 < id && id <= 24) {
        return TileGroup.WAN;
    }
    else if (24 < id && id <= 31) {
        return TileGroup.HONOUR;
    }
    else if (31 < id && id <= 39) {
        return TileGroup.FLOWER;
    }
}
function createTileset() {
    let tileset = [];
    for (let i = 0; i < 9 + 9 + 9 + 7 + 8; i++) {
        tileset.push({ id: i });
    }
    return tileset;
}
class TileRack {
    length;
    tiles;
}
async function init_game() {
    const app = new PIXI.Application();
    globalThis.__PIXI_DEVTOOLS__ = {
        app
    };
    let tileSheet = await PIXI.Assets.load("assets/tile_sheet.json");
    // Initialize with options
    await app.init({
        width: 1200,
        height: 800,
        backgroundColor: 0x1099bb,
        antialias: true,
        resolution: 1,
        preference: 'webgl',
    });
    // Add the canvas to your webpage
    document.body.appendChild(app.canvas);
    const sprite = new PIXI.Sprite(tileSheet.textures["BING_1"]);
    app.stage.addChild(sprite);
}
