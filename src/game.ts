export interface MahjongAction {
    
}
export enum TileGroup {
    WAN,
    BING,
    TIAO,
    HONOUR,
    FLOWER
}
export enum TileId {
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
export interface Tile {
    id: TileId
}
export enum ActionType {
    DRAW,
    DISCARD,
    CHOW,
    PUNG,
    KONG,
    HU,
    FLOWER
}
export enum WindEnum {
    EAST,
    SOUTH,
    WEST,
    NORTH
}
export enum MeldType {
    FLOWER,
    CHOW,
    PUNG,
    KONG
}
export interface Meld {
    type: MeldType,
    tiles: Array<Tile>
}
export class TileRack {
    private _tiles: Array<Tile>;
    private _current_length: number;

    dirty: boolean
    max_length: number;
    constructor(max_length: number = 13 + 1) {
        this.max_length = max_length;
        this._tiles = [];
        this.dirty = true;
        this._current_length = 0;
    }
    public get tiles(): Array<Tile> {
        return this._tiles;
    }
    public get current_length(): number {
        return this._current_length;
    }
    sort() {
        this._tiles.sort();
        this.dirty = true;
    }
    add_tile(tile: Tile) {
        this._tiles.push(tile);
        this._current_length += 1;
        this.dirty = true;
    }
    pop_tile(idx: number) {
        if (idx >= this.current_length) {
            return undefined;
        } else {
            this.dirty = true;
            this._current_length -= 1;
            return this._tiles.slice(idx, idx + 1);
        }
    }
    find_first_tile(tile: Tile): number {
        for (let i=0;i<this.current_length;i++) {
            if (this._tiles[i].id == tile.id) {
                return i;
            }
        }
        return -1;
    }
    remove_tiles(tiles: Array<Tile>) {
        for (let tile of tiles) {
            let idx = this.find_first_tile(tile);
            if (idx >= 0) {
                this.pop_tile(idx);
            } else {
                throw new Error("Tried removing non existent tile from rack");
            } 
        }
    }
    
}
export interface Action {
    player: WindEnum;
    tiles: Array<Tile>;
    type: ActionType
}
export class MahjongRound {
    private _action_history: Array<Action>;
    private _player_racks: Array<TileRack>;
    private _melds: Array<Meld>;
    private _wall: Array<Tile>;
    private _current_turn: WindEnum;
    constructor() {
        this._action_history = [];
        this._player_racks = [new TileRack()];
        this._melds = [];
        this._wall = [];
        this._current_turn = WindEnum.EAST;
    }
    
    public get action_history(): Array<Action> {
        return this._action_history;
    }
    
    public get player_racks() : Array<TileRack> {
        return this._player_racks;
    }
    public get melds() : Array<Meld> {
        return this._melds;
    }
    public get wall(): Array<Tile> {
        return this._wall;
    }
    public get current_turn(): WindEnum {
        return this._current_turn;
    }
    public act(action: Action) {
        switch (action.type) {
            case ActionType.DRAW:
                this._player_racks[action.player].draw_tile = this._wall.pop();
            case ActionType.DISCARD:
                this._player_racks[action.player].remove_tiles(action.tiles);

                this._current_turn = (action.player + 1) % 4;
            case ActionType.CHOW:
                let draw = 
                this._player_racks[action.player].remove_tiles(action.tiles) 
            case ActionType.PUNG:
            case ActionType.KONG:
            case ActionType.HU:
            case ActionType.FLOWER:   
        }
    } 
    
}