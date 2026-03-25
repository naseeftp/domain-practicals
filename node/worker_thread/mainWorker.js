import { Worker } from "worker_threads";

console.log("Thread working started");

const worker = new Worker("./thread", {
  workerData: 10
});

worker.on("message", (result) => {
  console.log("The calculation result:", result);
});

worker.on("error", (err) => {
  console.error("Error at worker thread:", err);
});

worker.on("exit", (code) => {
  console.log("Thread process finished");
});

console.log("Main thread continues");
