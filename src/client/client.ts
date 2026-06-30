enum TileGroup {
    WAN,
    BING,
    TIAO,
    HONOUR,
    FLOWER
}
enum TileId {
    BING_1,
    BING_2,
    BING_3,
    BING_4,
    BING_5,
    BING_6,
    BING_7,
    BING_8,
    BING_9,
    TIAO_1,
    TIAO_2,
    TIAO_3,
    TIAO_4,
    TIAO_5,
    TIAO_6,
    TIAO_7,
    TIAO_8,
    TIAO_9,
    WAN_1,
    WAN_2,
    WAN_3,
    WAN_4,
    WAN_5,
    WAN_6,
    WAN_7,
    WAN_8,
    WAN_9,
    HONOUR_1,
    HONOUR_2,
    HONOUR_3,
    HONOUR_4,
    HONOUR_5,
    HONOUR_6,
    HONOUR_7,
    FLOWER_1,
    FLOWER_2,
    FLOWER_3,
    FLOWER_4,
    FLOWER_5,
    FLOWER_6,
    FLOWER_7,
    FLOWER_8
}
/*
east, south, west, north, red, green, white
*/
interface Tile {
    id: TileId
}
function typeFromId(id: TileId) {
    if (0 <= id && id <= 8) {
        return TileGroup.BING
    } else if (8 < id && id <= 16) {
        return TileGroup.TIAO
    } else if (16 < id && id <= 24) {
        return TileGroup.WAN
    } else if (24 < id && id <= 31) {
        return TileGroup.HONOUR
    } else if (31 < id && id <= 39) {
        return TileGroup.FLOWER
    }
}
function createTileset(): Array<Tile> {
    let tileset: Array<Tile> = [];
    for (let i = 0; i < 9 + 9 + 9 + 7 + 8; i++) {
        tileset.push({id: i})
    }
    return tileset
}
class TileRack {
    length: number;
    tiles: Array<Tile>;
    
}
async function init_game() {

    const app = new PIXI.Application();
    (globalThis as any).__PIXI_DEVTOOLS__ = {
    app
    };
    let tileSheet: PIXI.Spritesheet = await PIXI.Assets.load("assets/tile_sheet.json");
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