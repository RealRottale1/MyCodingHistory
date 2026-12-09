// Runs the compiled C++ (build/makeShortestPath.js) off the main thread so a long
// search never freezes the page.
//
// Messages in:  {id, kind: "init"}                 -> items + transactions
//               {id, kind: "findPath", payload}    -> {found, steps}
// Messages out: {id, result} or {id, error}
//
// Pages opened from disk can't load a worker file, so main.js copies this function's
// source into the worker. It can't use anything from outside itself.
function workerMain() {
    const ready = createPathModule().then((Module) => {
        if (Module.ccall('initData', 'number', [], []) !== 1) {
            throw new Error('Failed to load the embedded recipe data');
        }
        return Module;
    });

    self.onmessage = async (event) => {
        const { id, kind, payload } = event.data;
        try {
            const Module = await ready;
            let json;
            if (kind === 'init') {
                json = Module.ccall('getTransactionsJson', 'string', [], []);
            } else if (kind === 'findPath') {
                json = Module.ccall('findPathJson', 'string', ['string'], [JSON.stringify(payload)]);
            } else {
                throw new Error('Unknown request: ' + kind);
            }
            self.postMessage({ id, result: JSON.parse(json) });
        } catch (err) {
            self.postMessage({ id, error: String(err && err.message ? err.message : err) });
        }
    };
}
