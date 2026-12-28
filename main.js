// main.js

import { generate_whole_map } from "./dungeon_gen.js";

import { initialize_player, handle_player_input } from "./player.js";

import { check_adjacency, find_possible_moves } from "./collision.js";

import { has_line_of_sight } from "./LOS.js";

import { Goblin } from "./monsters.js";

import { advance_time, submit_action, get_pending_actions } from "./scheduler.js";

import { display_message } from "./messages.js";

//import { find_possible_moves } from "./collision.js";


//Testing

submit_action("player", "test_action", 2);
submit_action("goblin", "test_action", 3);
submit_action("test_actor", "test_action", 2);

/*
let completed_actions = advance_time();
console.log("Completed:", completed_actions);
console.log("Still pending:", JSON.stringify(get_pending_actions()));
completed_actions = advance_time();
console.log("Completed:", completed_actions);
console.log("Still pending:", JSON.stringify(get_pending_actions()));
completed_actions = advance_time();
console.log("Completed:", completed_actions);
console.log("Still pending:", JSON.stringify(get_pending_actions()));
*/

let map_data = generate_whole_map();

const viewport_columns = 75;
const viewport_rows = 45;

let memory_map = map_data.dungeon.map(row => row.map(() => null));

let player = initialize_player(map_data.up_stair_pos);

let goblin = new Goblin(map_data.dungeon, player);

function advance_turn() {
    goblin.take_turn(map_data.dungeon);
    display_dungeon();
}

function is_goblin_visible() {
    return has_line_of_sight(
        map_data.dungeon,
        player.player_column,
        player.player_row,
        goblin.goblin_column,
        goblin.goblin_row
    );
}

handle_player_input(player, map_data.dungeon, display_dungeon, advance_turn, is_goblin_visible, goblin);

// Display
function display_dungeon() {

    let dungeon_display = "";

    let viewport_top_row = player.player_row - Math.floor(viewport_rows / 2);
    let viewport_left_column = player.player_column - Math.floor(viewport_columns / 2);

    for (let row = viewport_top_row; row < viewport_top_row + viewport_rows; row++) {

        for (let column = viewport_left_column; column < viewport_left_column + viewport_columns; column++) {

            if (row < 0 || row >= map_data.dungeon.length ||
                column < 0 || column >= map_data.dungeon[0].length) {
                dungeon_display += " ";
                continue;
            }
            
            let visible = has_line_of_sight(
                map_data.dungeon,
                player.player_column,
                player.player_row,
                column,
                row
            );

            if (visible) {
                memory_map[row][column] = map_data.dungeon[row][column];
            }

            if (!visible) {

                if (memory_map[row][column] === null ||
                    memory_map[row][column] === ".") {
                    dungeon_display += " ";
                } else if (memory_map[row][column] === "#") {
                    dungeon_display += '<span class="wall remembered">#</span>';

                } else {
                    dungeon_display += '<span class="remembered">' +
                        memory_map[row][column] + '</span>';
                }

            } else if (row === player.player_row && column === player.player_column) {
                dungeon_display += "@";

            } else if (row === goblin.goblin_row &&
                column === goblin.goblin_column) {
                dungeon_display += "g";

            } else if (map_data.dungeon[row][column] === "#") {
                dungeon_display += '<span class="wall">#</span>';

            } else if (map_data.dungeon[row][column] === "+" ||
                map_data.dungeon[row][column] === ",") {
                dungeon_display += '<span class="door">' +
                    map_data.dungeon[row][column] + '</span>';

            } else {
                dungeon_display += map_data.dungeon[row][column];
            }
        }

        dungeon_display += "\n";
    }

    document.getElementById("dungeon").innerHTML = dungeon_display;
}

function is_wall_visible(dungeon, row, column) {
    for (let row_offset = -1; row_offset <= 1; row_offset++) {
        for (let column_offset = -1; column_offset <= 1; column_offset++) {

            if (row_offset === 0 && column_offset === 0) {
                continue;
            }

            // Examine neighboring cell here
            let adjacent_row = row + row_offset;
            let adjacent_column = column + column_offset;
            if (adjacent_row < 0 || adjacent_row >= dungeon.length ||
                adjacent_column < 0 || adjacent_column >= dungeon[adjacent_row].length) {
                continue;
            }

            if (dungeon[adjacent_row][adjacent_column] === "."
                || dungeon[adjacent_row][adjacent_column] === "<"
                || dungeon[adjacent_row][adjacent_column] === ">") {
                return true;
            } 
            
        }

    }
    return false;
}

display_dungeon();
    
console.log("Dungeon dimensions:", map_data.dungeon.length, map_data.dungeon[0].length);

