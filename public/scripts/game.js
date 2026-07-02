export var TileGroup;
(function (TileGroup) {
    TileGroup[TileGroup["WAN"] = 0] = "WAN";
    TileGroup[TileGroup["BING"] = 1] = "BING";
    TileGroup[TileGroup["TIAO"] = 2] = "TIAO";
    TileGroup[TileGroup["HONOUR"] = 3] = "HONOUR";
    TileGroup[TileGroup["FLOWER"] = 4] = "FLOWER";
})(TileGroup || (TileGroup = {}));
export var TileId;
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
export var ActionType;
(function (ActionType) {
    ActionType[ActionType["DRAW"] = 0] = "DRAW";
    ActionType[ActionType["DISCARD"] = 1] = "DISCARD";
    ActionType[ActionType["CHOW"] = 2] = "CHOW";
    ActionType[ActionType["PUNG"] = 3] = "PUNG";
    ActionType[ActionType["KONG"] = 4] = "KONG";
    ActionType[ActionType["HU"] = 5] = "HU";
    ActionType[ActionType["FLOWER"] = 6] = "FLOWER";
})(ActionType || (ActionType = {}));
export var WindEnum;
(function (WindEnum) {
    WindEnum[WindEnum["EAST"] = 0] = "EAST";
    WindEnum[WindEnum["SOUTH"] = 1] = "SOUTH";
    WindEnum[WindEnum["WEST"] = 2] = "WEST";
    WindEnum[WindEnum["NORTH"] = 3] = "NORTH";
})(WindEnum || (WindEnum = {}));
export var MeldType;
(function (MeldType) {
    MeldType[MeldType["FLOWER"] = 0] = "FLOWER";
    MeldType[MeldType["CHOW"] = 1] = "CHOW";
    MeldType[MeldType["PUNG"] = 2] = "PUNG";
    MeldType[MeldType["KONG"] = 3] = "KONG";
})(MeldType || (MeldType = {}));
export class TileRack {
    _tiles;
    draw_tile;
    dirty;
    max_length;
    constructor(max_length = 13) {
        this.max_length = max_length;
        this._tiles = [];
        this.dirty = true;
    }
    get tiles() {
        return this._tiles;
    }
    sort() {
        this._tiles.sort();
        this.dirty = true;
    }
    add_tile(tile) {
        this._tiles.push(tile);
        this.dirty = true;
    }
    pop_tile(idx) {
        if (idx >= this._tiles.length) {
            return undefined;
        }
        else {
            this.dirty = true;
            return this._tiles.slice(idx, idx + 1);
        }
    }
    find_first_tile(tile) {
        for (let i = 0; i < this._tiles.length; i++) {
            if (this._tiles[i].id == tile.id) {
                return i;
            }
        }
        return -1;
    }
    remove_tiles(tiles) {
        for (let tile of tiles) {
            let idx = this.find_first_tile(tile);
            if (idx >= 0) {
                this.pop_tile(idx);
            }
            else {
                throw new Error("Tried removing non existent tile from rack");
            }
        }
    }
}
export class MahjongRound {
    _action_history;
    _player_racks;
    _melds;
    _wall;
    _current_turn;
    constructor() {
        this._action_history = [];
        this._player_racks = [new TileRack()];
        this._melds = [];
        this._wall = [];
        this._current_turn = WindEnum.EAST;
    }
    get action_history() {
        return this._action_history;
    }
    get player_racks() {
        return this._player_racks;
    }
    get melds() {
        return this._melds;
    }
    get wall() {
        return this._wall;
    }
    get current_turn() {
        return this._current_turn;
    }
    act(action) {
        switch (action.type) {
            case ActionType.DRAW:
                this._player_racks[action.player].draw_tile = this._wall.pop();
            case ActionType.DISCARD:
                this._player_racks[action.player].remove_tiles(action.tiles);
            case ActionType.CHOW:
            case ActionType.PUNG:
            case ActionType.KONG:
            case ActionType.HU:
            case ActionType.FLOWER:
        }
    }
}
