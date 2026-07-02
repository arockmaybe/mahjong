import json
dimensions = (44, 60)
offset = (10, 2)
hgap = 20
vgap = 4
def sprite_data(hdx, vdx):
    return {
        "frame": {
            "x": offset[0] + hdx * (dimensions[0] + hgap),
            "y": offset[1] + vdx * (dimensions[1] + vgap),
            "w": dimensions[0],
            "h": dimensions[1]
        },
        "sourceSize": {
            "w": dimensions[0],
            "h": dimensions[1]
        },
        "spriteSourceSize": {
            "x": 0,
            "y": 0,
            "w": dimensions[0],
            "h": dimensions[1]
        }
    }
frames = {}
for i in range(1,10):
    frames[f"BING_{i}"] = sprite_data(i-1, 0) 
for i in range(1,10):
    frames[f"TIAO_{i}"] = sprite_data(i-1, 1)
for i in range(1,10):
    frames[f"WAN_{i}"] = sprite_data(i-1, 2)
for i in range(1,7+1):
    frames[f"HONOUR_{i}"] = sprite_data(i-1, 3)
for i in range(1,8+1):
    frames[f"FLOWER_{i}"] = sprite_data(i-1, 4)
meta = {
    "image": "deck_mahjong_dark_1.png",
    "format": "RGBA8888",
    "size": {
        "w": 640,
        "h": 320
    },
    "scale": 1
}
output = {
    "frames": frames,
    "meta": meta
}
to_write = json.dumps(output, indent=4)

f = open("public/assets/tile_sheet.json", 'w+')
f.write(to_write)
f.close()