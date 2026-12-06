// The story: what happens when Wren looks at, talks to, or uses something on
// a hotspot. Puzzles are solved from the story, never by combining everything
// with everything: the fish is for the cat, the key is for the door, the oil
// and the matches are for the lamp. Pip remembers being fed — he never asks
// twice, and he is the one who finds the key.

import { giveItem, takeItem, hasItem, queueDialogue } from './state.js';

export const STORY = {
  intro: [
    { speaker: 'Wren', line: 'The lamp is dark, the wind is rising, and the Merryweather is out there in it. I have until the ship reaches the rocks.' },
    { speaker: 'Wren', line: 'Old Maro always said: a keeper’s light is a promise. Tonight the promise is mine to keep.' },
  ],
  lookLamp: [
    { speaker: 'Wren', line: 'The lantern room, cold and dark. The lamp needs oil first — then a spark. The oil lives in the cottage, and the cottage is locked.' },
  ],
  lookLampOiled: [
    { speaker: 'Wren', line: 'The lamp is primed with oil. One match and Marrow Bay will have its light back.' },
  ],
  lookShip: [
    { speaker: 'Wren', line: 'The Merryweather, sails reefed, running for the bay. If she cannot see our light, she will find the rocks instead.' },
  ],
  lookBarrel: [
    { speaker: 'Wren', line: 'The old oil barrel. Empty as a drum — someone used the last of it. The full can is inside the cottage, on the shelf by the door.' },
  ],
  lookBoat: [
    { speaker: 'Wren', line: 'Father’s rowboat, pulled up for the storm. No rowing out tonight — the light is the only rescue there is.' },
  ],
  pipHungry: [
    { speaker: 'Pip', line: 'Mrrp? …Mrrrrp.' },
    { speaker: 'Wren', line: 'Hungry again, Pip? You have been circling that barrel all evening. What are you after?' },
  ],
  pipFed: [
    { speaker: 'Pip', line: 'Mrrp! Purrrrrr.' },
    { speaker: 'Wren', line: 'There. Now — what is it you keep pawing at? The loose board by the door? …A key! You clever, clever cat.' },
  ],
  pipAfter: [
    { speaker: 'Pip', line: 'Purrrrrr. (Pip has done his good deed for the night, and knows it.)' },
  ],
  doorLocked: [
    { speaker: 'Wren', line: 'Locked. Old Maro never locks it… unless the storm is coming. The key must be somewhere close.' },
  ],
  doorUnlocked: [
    { speaker: 'Wren', line: 'The key turns. Inside, on the shelf by the door — the oil can, just where Maro left it.' },
  ],
  oilTaken: [
    { speaker: 'Wren', line: 'Oil in hand. Now the lamp — up the tower steps, steady does it.' },
  ],
  lampOiled: [
    { speaker: 'Wren', line: 'The lamp drinks the oil. One spark now, and the light lives again.' },
  ],
  lampLit: [
    { speaker: 'Wren', line: 'Light! Oh, look at her burn — steady, gold, and true.' },
    { speaker: 'Pip', line: 'Mrrp! (From the barrel: approval, in cat.)' },
  ],
  wrongItem: [
    { speaker: 'Wren', line: 'That is not how this goes. The story knows what it needs — I should look, and listen, first.' },
  ],
  noNeed: [
    { speaker: 'Wren', line: 'That is already done. The light is what matters now.' },
  ],
};

// Talk to a hotspot with nothing in hand.
export function talkTo(state, hotspot) {
  switch (hotspot.id) {
    case 'pip':
      if (!state.flags.catFed) queueDialogue(state, STORY.pipHungry);
      else if (state.flags.keyTaken) queueDialogue(state, STORY.pipAfter);
      else queueDialogue(state, STORY.pipFed);
      break;
    case 'lamp':
      queueDialogue(state, state.flags.lampOiled ? STORY.lookLampOiled : STORY.lookLamp);
      break;
    case 'ship':
      queueDialogue(state, STORY.lookShip);
      break;
    case 'barrel':
      queueDialogue(state, STORY.lookBarrel);
      break;
    case 'boat':
      queueDialogue(state, STORY.lookBoat);
      break;
    case 'door':
      if (state.flags.doorOpen) {
        if (!state.flags.oilTaken) takeOil(state);
        else queueDialogue(state, STORY.noNeed);
      } else {
        queueDialogue(state, STORY.doorLocked);
      }
      break;
    default:
      break;
  }
}

// Use an inventory item on a hotspot. Returns true when the use made sense.
export function useItemOn(state, itemId, hotspot) {
  const done = (lines) => queueDialogue(state, lines);
  if (hotspot.id === 'pip' && itemId === 'fish' && !state.flags.catFed) {
    takeItem(state, 'fish');
    state.flags.catFed = true;
    state.flags.keyFound = true;
    state.pip.mood = 'fed';
    done(STORY.pipFed);
    return true;
  }
  if (hotspot.id === 'door' && itemId === 'key' && !state.flags.doorOpen) {
    takeItem(state, 'key');
    state.flags.doorOpen = true;
    state.flags.keyTaken = true;
    state.pip.mood = 'asleep';
    done(STORY.doorUnlocked);
    return true;
  }
  if (hotspot.id === 'door' && itemId === 'key' && state.flags.doorOpen) {
    done(STORY.noNeed);
    return true;
  }
  if (hotspot.id === 'lamp' && itemId === 'oil' && !state.flags.lampOiled) {
    takeItem(state, 'oil');
    state.flags.lampOiled = true;
    done(STORY.lampOiled);
    return true;
  }
  if (hotspot.id === 'lamp' && itemId === 'matches' && state.flags.lampOiled && !state.flags.lampLit) {
    lightTheLamp(state);
    return true;
  }
  if (hotspot.id === 'lamp' && itemId === 'matches' && !state.flags.lampOiled) {
    done([{ speaker: 'Wren', line: 'A match alone will not light an empty lamp. She needs her oil first.' }]);
    return true;
  }
  done(STORY.wrongItem);
  return false;
}

export function takeOil(state) {
  state.flags.oilTaken = true;
  giveItem(state, 'oil');
  queueDialogue(state, STORY.oilTaken);
}

// Picking up the key Pip found under the loose board.
export function takeKey(state) {
  if (!state.flags.keyFound || state.flags.keyTaken) return;
  state.flags.keyTaken = true;
  giveItem(state, 'key');
  queueDialogue(state, [{ speaker: 'Wren', line: 'A brass key, warm from Pip’s paws. It fits the cottage door — it has to.' }]);
}

export function lightTheLamp(state) {
  state.flags.lampLit = true;
  state.elapsedMs = performance.now() - state.startedAt;
  queueDialogue(state, STORY.lampLit);
  // The ending overlay takes over once the last line is read.
  state.endingAt = performance.now();
}
