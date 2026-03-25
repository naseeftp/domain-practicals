import { parentPort,workerData } from "worker_threads";


function factoarial(n){
    let factoarial=1
    for(let i=1;i<=n;i++)
    {
      factoarial*=i
    }
    return factoarial
}

const result=factoarial(workerData)
parentPort.postMessage(result)