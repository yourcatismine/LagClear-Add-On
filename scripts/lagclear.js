import { world, system } from "@minecraft/server";

let remainingSeconds = 600;

function clearLag() {
    const dimensions = ["minecraft:overworld", "minecraft:nether", "minecraft:the_end"];
    let allItems = [];
    
    dimensions.forEach(dimId => {
        const dim = world.getDimension(dimId);
        const items = dim.getEntities().filter(entity => entity.typeId === "minecraft:item");
        allItems = allItems.concat(items);
    });
    
    const itemCount = allItems.reduce((total, item) => {
        const itemComp = item.getComponent("minecraft:item");
        return total + (itemComp ? itemComp.itemStack.amount : 1);
    }, 0);
    allItems.forEach(item => item.kill());
    console.log(`Cleared ${itemCount} dropped items to reduce lag.`);
    world.sendMessage(`§2[Lag Clear] Successfully removed ${itemCount} dropped items from all dimensions`);
}

// Countdown and clear every 10 minutes (12000 ticks total, but countdown every 1 second)
system.runInterval(() => {
    if (remainingSeconds > 0) {
        if (remainingSeconds === 300) {
            world.sendMessage("§6[Lag Clear] System will commence item removal in 5 minutes");
        } else if (remainingSeconds === 60) {
            world.sendMessage("§6[Lag Clear] 1 minute remaining");
        } else if (remainingSeconds === 30) {
            world.sendMessage("§6[Lag Clear] 30 seconds remaining");
        } else if (remainingSeconds === 10) {
            world.sendMessage("§6[Lag Clear] 10 seconds remaining");
        } else if (remainingSeconds === 5) {
            world.sendMessage("§6[Lag Clear] 5 seconds remaining");
        } else if (remainingSeconds <= 3 && remainingSeconds > 0) {
            world.sendMessage(`§6[Lag Clear] ${remainingSeconds}`);
        }
        remainingSeconds--;
    } else {
        clearLag();
        remainingSeconds = 600;
    }
}, 20); // Every 1 second (20 ticks)
