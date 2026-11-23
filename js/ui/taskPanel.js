export function renderTaskPanel(tracker) {
  const { done, total, fraction } = tracker.getProgress();
  const nextTask = tracker.listTasks().find((t) => !t.done);
  const message = nextTask
    ? nextTask.text
    : "You did it! Cookie is so proud of you!";

  return `
    <section class="task-panel">
      <div class="cookie-speech">${message}</div>
      <div class="task-progress" role="progressbar"
           aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}">
        <div class="task-progress-fill" style="width:${Math.round(fraction * 100)}%"></div>
        <span class="task-progress-label">${done} / ${total} snapshots</span>
      </div>
    </section>`;
}
