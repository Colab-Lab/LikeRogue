let global_time = 0;

const instant = 1;

function advance_time(interval = instant) {
    global_time += interval;
    
    for (const action of pending_actions) {
    action.remaining_duration -= interval;
}
}

let pending_actions = [];

function submit_action(entity_id, action_type, duration) {
    const action = {
        entity_id: entity_id,
        action_type: action_type,
        duration: duration,
        remaining_duration: duration
    };

    pending_actions.push(action);

}