import { migrate, seed } from "#postgres/knex.js";
import { startWbJob } from "#jobs/wb.job.js";
import { startGoogleJob } from "#jobs/google.job.js";

await migrate.latest();
await seed.run();

startWbJob();
startGoogleJob();

console.log("App started");

try {
    await migrate.latest();
    await seed.run();
    
    startWbJob();
    startGoogleJob();
    
    console.log("App started successfully");
} catch (error) {
    console.error("Failed to start app:", error);
    process.exit(1);
}