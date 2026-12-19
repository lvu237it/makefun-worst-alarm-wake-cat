import fs from 'node:fs';

const text = `World's Worst Alarm Clock: "Wake the Cat"
06:00: plays a can opener sound from across the room.
06:01: whispers, "pspsps," then immediately sneezes.
06:02: projects a laser dot that circles your pillow but never the cat.
06:03: announces, "Your cat is awake in another timezone."
Snooze button: labeled "5 more minutes" but actually opens a treat bag loudly.
Off switch: requires you to politely apologize to the cat.
Result: cat remains asleep, offended, and in charge. Human is fully awake.`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', text, 'utf8');
