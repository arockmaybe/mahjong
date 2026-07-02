
import {TileId, Tile, TileGroup, TileRack} from '../game'
const TILE_DIMENSIONS = [44, 60]
function shuffle<T>(array: Array<T>): Array<T> {
  // Loop from the last element down to the second element
  for (let i = array.length - 1; i > 0; i--) {
    // Pick a random index from 0 to i
    const j = Math.floor(Math.random() * (i + 1));
    
    // Swap elements using array destructuring
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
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
function tileNameFromId(id: TileId): string {
    return TileId[id];
}
function createTileset(): Array<Tile> {
    let tileset: Array<Tile> = [];
    for (let i = 0; i < 9 + 9 + 9 + 7 + 8; i++) {
        for (let j=0;j<4;j++) {
            tileset.push({id: i})    
        }
    }
    return shuffle(tileset)
}

const GAME_WIDTH = 1000;
const GAME_HEIGHT = 600;
async function init_game() {

    const app = new PIXI.Application();
    const ticker = new PIXI.Ticker();
    (globalThis as any).__PIXI_DEVTOOLS__ = {
        app
    };
    let tileSheet: PIXI.Spritesheet = await PIXI.Assets.load("assets/tile_sheet.json");
    // Initialize with options
    await app.init({
        width: GAME_WIDTH,           
        height: GAME_HEIGHT,          
        backgroundColor: 0x1099bb, 
        antialias: false,     
        resolution: 1,       
        preference: 'webgl', 
    });
    app.ticker.autoStart = true; 
  
    // Add the canvas to your webpage
    
    document.body.appendChild(app.canvas);
    let tileset = createTileset();
    let tile_rack = new TileRack();
    let rack_container = new PIXI.Container();
    let rack_sprites = []
    function tile_enter(event: PIXI.FederatedMouseEvent) {
        event.target.scale.set(1.1);
    }
    function tile_leave(event: PIXI.FederatedMouseEvent) {
        event.target.scale.set(1);
    }
    
    for (let i=0;i<13;i++) {
        let sprite = new PIXI.Sprite({
            'x': (TILE_DIMENSIONS[0] + 2) * i
        });
        sprite.anchor.set(0.5, 0.5)
        sprite.eventMode = 'dynamic';
        sprite.onmouseenter = tile_enter;
        sprite.onmouseleave = tile_leave;
        rack_container.addChild(sprite);
        rack_sprites.push(sprite);

        console.log(sprite)
    }
    let draw_sprite = new PIXI.Sprite({
        width: TILE_DIMENSIONS[0],
        height: TILE_DIMENSIONS[1]
    });
    draw_sprite.anchor.set(0.5,0.5)
    draw_sprite.x = (TILE_DIMENSIONS[0] + 2) * 13 + 10;
    draw_sprite.eventMode = 'dynamic';
    draw_sprite.onmouseenter = tile_enter;
    draw_sprite.onmouseleave = tile_leave;
    draw_sprite.texture = tileSheet.textures['FLOWER_1'];
    rack_container.addChild(draw_sprite);
    rack_container.x = (GAME_WIDTH-(rack_container.width - 10))/2;
    rack_container.y = GAME_HEIGHT - 35
    
    
    app.ticker.add(() => {
        // console.log("AA")
        if (tile_rack.dirty) {
            // console.log(tile_rack)
            for (let i = 0; i < tile_rack.max_length; i++) {
                if (i < tile_rack.tiles.length) {
                    // console.log(tileNameFromId(tile_rack.tiles[i].id))
                    rack_sprites[i].texture = tileSheet.textures[
                        tileNameFromId(tile_rack.tiles[i].id)
                        
                    ];
                }
            } 
            tile_rack.dirty = false;
        }
        app.render()
    })
    console.log(app.ticker)
    app.ticker.start()
    for (let i=0;i<13;i++) {
        let tile = tileset.pop() as Tile;
        tile_rack.add_tile(tile);
    }
    console.log(rack_sprites[0].texture.source)
    app.stage.addChild(rack_container);
    // app.stage.addChild(sprite)
}