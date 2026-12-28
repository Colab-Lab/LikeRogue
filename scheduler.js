let global_time = 0;

const instant = 1;

export function get_pending_actions() {
    return pending_actions;
}

export function advance_time() {
    global_time += instant;

    let completed_actions = [];

    for (let i = 0; i < pending_actions.length;) {
        const action = pending_actions[i];

        action.remaining_duration -= instant;

        if (action.remaining_duration <= 0) {
            completed_actions.push(action);
            pending_actions.splice(i, 1);
        } else {
            i++;
        }
    }

    return completed_actions;
}

let pending_actions = [];

export function submit_action(entity_id, action_type, duration, action_data) {
    const action = {
        entity_id: entity_id,
        action_type: action_type,
        action_data: action_data,
        duration: duration,
        remaining_duration: duration
    };

    pending_actions.push(action);

}