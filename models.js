/* Pure, deterministic demonstration models. No DOM or network access. */
(function (root, factory) {
  'use strict';
  const api = Object.freeze(factory());
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SDLC = api;
})(globalThis, function () {
  'use strict';
  const STATES = Object.freeze(['INTAKE', 'SPECIFY', 'PLAN', 'EXECUTE', 'VERIFY', 'ACCEPT', 'RELEASE']);
  function fsmInitial() {
    return { state: 'INTAKE', candidate: 0, retries: 0, interrupted: false, log: ['INTAKE · task received'] };
  }
  function fsmTransition(state, event) {
    if (event === 'reset') return fsmInitial();
    const next = { ...state, log: [...state.log] };
    const record = msg => { next.log.push(msg); return next; };
    if (['BLOCKED','RELEASE'].includes(state.state)) return next;
    if (event === 'interrupt' && !state.interrupted) {
      next.interrupted = true;
      return record('INTERRUPTED · reconcile before resume');
    }
    if (event === 'recover' && state.interrupted) {
      next.interrupted = false;
      return record('RECOVERED · simulated state reconciled');
    }
    if (state.interrupted) return next;
    if (event === 'fail' && state.state === 'VERIFY') {
      if (state.retries >= 2) {
        next.state = 'BLOCKED';
        return record('BLOCKED · correction budget exhausted');
      }
      next.retries++;
      next.state = 'EXECUTE';
      next.candidate++;
      return record('FAIL → targeted correction · candidate C'+next.candidate);
    }
    if (event === 'advance') {
      const index = STATES.indexOf(state.state);
      if (index < 0 || index >= STATES.length-1) return next;
      next.state = STATES[index+1];
      if (next.state === 'EXECUTE') next.candidate = 1;
      return record(next.state + ' · '+ ({
        SPECIFY:'contract prepared',PLAN:'scope authorized',EXECUTE:'bounded execution',
        VERIFY:'candidate ready for checks',ACCEPT:'simulated checks passed',RELEASE:'simulated delivery authorized'
      }[next.state] || ''));
    }
    return next;
  }
  const authorize = action => ['read_repo','edit_import','test_db'].includes(action);
  function throughput(agents, reviewers, autoPercent, admission) {
    if (!Number.isInteger(agents) || agents < 1 || !Number.isInteger(reviewers) || reviewers < 1 || !Number.isFinite(autoPercent) || autoPercent < 0 || autoPercent > 100) throw new RangeError('Invalid model inputs');
    const capacity = reviewers*8;
    const eligible = n => Math.floor(n*autoPercent/100);
    let generated = agents*4;
    if (admission) while (generated-eligible(generated)>capacity) generated--;
    const automated = eligible(generated);
    const accepted = automated+Math.min(generated-automated, capacity);
    return { generated, automated, accepted, backlog: generated-accepted };
  }
  function retryStats(p, n, cost) {
    if (!Number.isFinite(p) || p<=0 || p>1 || !Number.isInteger(n) || n<1 || !Number.isFinite(cost) || cost<0) throw new RangeError('Invalid model inputs');
    const success = 1-Math.pow(1-p,n);
    const attempts = Array.from({length:n},(_,i)=>Math.pow(1-p,i)).reduce((a,b)=>a+b,0);
    return {success, attempts, costPerAccepted:cost*attempts/success};
  }
  // Presentation navigation is pure: a click advances the reveal before the slide.
  // Each slide has either 0 reveal steps or an inclusive range 1..N.
  function movePresentation(position, stepCounts, direction) {
    if (!Array.isArray(stepCounts) || !stepCounts.length ||
        stepCounts.some(n => !Number.isInteger(n) || n < 0) ||
        !Number.isInteger(position.slide) || position.slide < 0 ||
        position.slide >= stepCounts.length || ![1, -1].includes(direction)) {
      throw new RangeError('Invalid presentation position');
    }
    const { slide, step } = position;
    const max = stepCounts[slide];
    const first = max ? 1 : 0;
    if (!Number.isInteger(step) || step < first || step > max) {
      throw new RangeError('Invalid reveal step');
    }
    if (direction === 1 && step < max) return { slide, step: step + 1 };
    if (direction === -1 && step > first) return { slide, step: step - 1 };
    const destination = slide + direction;
    if (destination < 0 || destination >= stepCounts.length) return { slide, step };
    return {
      slide: destination,
      step: direction === -1 ? stepCounts[destination] : (stepCounts[destination] ? 1 : 0)
    };
  }
  return { fsmInitial, fsmTransition, authorize, throughput, retryStats, movePresentation };
});
