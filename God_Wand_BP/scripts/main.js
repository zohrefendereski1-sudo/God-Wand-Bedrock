import { world, system } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";

const powers = [
  { name: "Block Wings", effects: [["jump_boost", 1, 45], ["speed", 1, 45], ["slow_falling", 0, 45]] },
  { name: "Spatial Path", teleport: true },
  { name: "Sky Pillar", effects: [["levitation", 1, 5], ["slow_falling", 0, 12]] },
  { name: "Time Flow", effects: [["speed", 2, 45], ["haste", 2, 45]] },
  { name: "Guardian Domain", effects: [["resistance", 2, 45], ["absorption", 2, 45], ["regeneration", 1, 45]] },
  { name: "Light Domain", effects: [["night_vision", 0, 120], ["fire_resistance", 0, 120]] },
  { name: "Ocean Domain", effects: [["water_breathing", 0, 120], ["dolphins_grace", 1, 45], ["night_vision", 0, 120]] },
  { name: "Nature Domain", effects: [["regeneration", 1, 45], ["saturation", 1, 8], ["slow_falling", 0, 45]] },
  { name: "Seer's Domain", effects: [["night_vision", 0, 120], ["water_breathing", 0, 120], ["speed", 1, 45]] }
];

world.afterEvents.itemUse.subscribe((event) => {
  if (event.itemStack.typeId !== "godwand:god_wand") return;
  system.run(() => showMenu(event.source));
});

async function showMenu(player) {
  const form = new ActionFormData()
    .title("§l§dGod Wand")
    .body("Choose a magical power:");
  for (const power of powers) form.button(power.name);
  const response = await form.show(player);
  if (response.canceled || response.selection === undefined) return;

  const power = powers[response.selection];
  if (power.teleport) {
    const view = player.getViewDirection();
    const destination = {
      x: player.location.x + Math.round(view.x * 6),
      y: player.location.y + 1,
      z: player.location.z + Math.round(view.z * 6)
    };
    try {
      player.teleport(destination, { dimension: player.dimension, checkForBlocks: true });
      player.sendMessage("§dSpatial Path activated!");
    } catch {
      player.sendMessage("§cThat destination is blocked or unavailable.");
    }
    return;
  }

  for (const [effect, amplifier, duration] of power.effects) {
    try {
      player.addEffect(effect, duration * 20, { amplifier, showParticles: false });
    } catch (error) {
      player.sendMessage("§cCould not apply " + effect + ".");
    }
  }
  player.sendMessage("§d" + power.name + " §factivated!");
}
