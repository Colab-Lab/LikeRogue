//monsters.js

import { check_collision } from "./collision.js";
import { has_line_of_sight } from "./LOS.js";

export class Goblin {
    constructor(dungeon, player) {

        this.player = player;

        let possible_positions = [];

        for (let row = 0; row < dungeon.length; row++) {
            for (let column = 0; column < dungeon[row].length; column++) {

                if (dungeon[row][column] === "." &&
                    (row !== player.player_row ||
                    column !== player.player_column)) {

                    possible_positions.push([row, column]);
                }
            }
        }

        let random_position = possible_positions[
            Math.floor(Math.random() * possible_positions.length)
        ];

        this.goblin_row = random_position[0];
        this.goblin_column = random_position[1];

        this.previous_row = this.goblin_row;
        this.previous_column = this.goblin_column;
        this.current_direction = [0, 0];
        this.turns_remaining = 0;
        this.pause_remaining = 0;

    }

    get_visible_tiles(dungeon) {

    let visible_tiles = [];

    for (let row = 0; row < dungeon.length; row++) {
        for (let column = 0; column < dungeon[row].length; column++) {

            if (has_line_of_sight(
                dungeon,
                this.goblin_column,
                this.goblin_row,
                column,
                row
            )) {
                visible_tiles.push([row, column]);
            }

        }
    }

    let visible_tile_set = new Set();

    for (let [row, column] of visible_tiles) {
        visible_tile_set.add(`${row},${column}`);
    }

    return visible_tiles;

    }

    get_visibility_frontier(dungeon) {

    let visible_tiles = this.get_visible_tiles(dungeon);
    let visible_tile_set = new Set();

    for (let [row, column] of visible_tiles) {
        visible_tile_set.add(`${row},${column}`);
    }

    let frontier_tiles = [];

    for (let [row, column] of visible_tiles) {

        let has_unseen_neighbor = false;

        for (let row_offset = -1; row_offset <= 1; row_offset++) {
            for (let column_offset = -1; column_offset <= 1; column_offset++) {

                if (row_offset === 0 && column_offset === 0) {
                    continue;
                }

                let neighboring_row = row + row_offset;
                let neighboring_column = column + column_offset;

                if (
                    neighboring_row < 0 ||
                    neighboring_row >= dungeon.length ||
                    neighboring_column < 0 ||
                    neighboring_column >= dungeon[neighboring_row].length
                ) {
                    continue;
                }

                if (!visible_tile_set.has(`${neighboring_row},${neighboring_column}`)) {
                    has_unseen_neighbor = true;
                    break;
                }

            }

            if (has_unseen_neighbor) {
                break;
            }
        }

        if (has_unseen_neighbor && dungeon[row][column] === ".") {
            frontier_tiles.push([row, column]);
        }

    }

    return frontier_tiles;

}

    get_frontier_directions(dungeon) {

        let frontier_tiles = this.get_visibility_frontier(dungeon);
        let frontier_directions = [];
        let direction_set = new Set();

        for (let [frontier_row, frontier_column] of frontier_tiles) {

            let row_direction = Math.sign(frontier_row - this.goblin_row);
            let column_direction = Math.sign(frontier_column - this.goblin_column);

            if (row_direction === 0 && column_direction === 0) {
                continue;
            }

            let direction_key = `${row_direction},${column_direction}`;

            if (!direction_set.has(direction_key)) {
                direction_set.add(direction_key);
                frontier_directions.push([row_direction, column_direction]);
            }

        }

        return frontier_directions;

    }

    take_turn(dungeon) {

        if (this.pause_remaining > 0) {
            this.pause_remaining--;
            return;
        }

        if (this.turns_remaining <= 0) {

            let frontier_directions = this.get_frontier_directions(dungeon);

            if (frontier_directions.length > 0) {

                let direction_index = Math.floor(Math.random() * frontier_directions.length);
                this.current_direction = frontier_directions[direction_index];

            } else {

                let direction_index = Math.floor(Math.random() * 8);
                this.current_direction = [
                    [-1,  0],
                    [-1,  1],
                    [ 0,  1],
                    [ 1,  1],
                    [ 1,  0],
                    [ 1, -1],
                    [ 0, -1],
                    [-1, -1]
                ][direction_index];

            }

            this.turns_remaining = Math.floor(Math.random() * 6) + 3;
            this.pause_remaining = Math.floor(Math.random() * 3);

            if (this.pause_remaining > 0) {
                this.pause_remaining--;
                return;
            }

        }

        let proposed_row = this.goblin_row + this.current_direction[0];
        let proposed_column = this.goblin_column + this.current_direction[1];

        if (check_collision(dungeon, proposed_row, proposed_column) &&
        (proposed_row !== this.player.player_row ||
        proposed_column !== this.player.player_column)) {
            this.previous_row = this.goblin_row;
            this.previous_column = this.goblin_column;

            this.goblin_row = proposed_row;
            this.goblin_column = proposed_column;
            
            this.turns_remaining--;

        } else if (proposed_row >= 0 &&
            proposed_row < dungeon.length &&
            proposed_column >= 0 &&
            proposed_column < dungeon[proposed_row].length &&
            dungeon[proposed_row][proposed_column] === "+") {

            dungeon[proposed_row][proposed_column] = ",";
        }
        
        else {
            this.turns_remaining = 0;
            }
      
    }
}