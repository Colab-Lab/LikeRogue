export function get_line_coordinates(start_column, start_row, end_column, end_row) {
    let dx = Math.abs(end_column - start_column);
    let dy = Math.abs(end_row - start_row);

    let step_column = start_column < end_column ? 1 : -1;
    let step_row = start_row < end_row ? 1 : -1;

    let error = dx - dy;

    let current_column = start_column;
    let current_row = start_row;

    let line_coordinates = [];

    line_coordinates.push({
        column: current_column,
        row: current_row
    });

    while (current_column !== end_column || current_row !== end_row) {
        let doubled_error = 2 * error;

        if (doubled_error > -dy) {
            error -= dy;
            current_column += step_column;
        }

        if (doubled_error < dx) {
            error += dx;
            current_row += step_row;
        }

        line_coordinates.push({
            column: current_column,
            row: current_row
        });
    }

    return line_coordinates;

}

export function has_line_of_sight(dungeon, start_column, start_row, end_column, end_row) {
   
    let line_coordinates = get_line_coordinates(
    start_column,
    start_row,
    end_column,
    end_row
    );

    for (let index = 1; index < line_coordinates.length - 1; index++) {
        let current_column = line_coordinates[index].column;
        let current_row = line_coordinates[index].row;

        if (dungeon[current_row][current_column] === "#" ||
            dungeon[current_row][current_column] === "+"
        ){
            return false;

        }

    }

    return true;

}