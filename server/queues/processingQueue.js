const Bull = require("bull");

const REDIS_CONFIG = {
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: Number(process.env.REDIS_PORT) || 6379,
};

/**
 * Create a Bull queue for async processing.
 * Falls back gracefully if Redis is unavailable.
 */
function createQueue(name) {
  try {
    const queue = new Bull(name, { redis: REDIS_CONFIG });

    queue.on("error", (err) => {
      console.error(`Queue "${name}" error:`, err.message);
    });

    queue.on("completed", (job) => {
      console.log(`Queue "${name}": Job ${job.id} completed`);
    });

    queue.on("failed", (job, err) => {
      console.error(`Queue "${name}": Job ${job.id} failed:`, err.message);
    });

    return queue;
  } catch (err) {
    console.warn(`Could not create queue "${name}": ${err.message}`);
    return null;
  }
}

// ── Queues ──────────────────────────────────────────────
const imageQueue = createQueue("image-processing");
const pptQueue = createQueue("ppt-processing");

module.exports = { imageQueue, pptQueue, createQueue };
