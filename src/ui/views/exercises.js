import { attr, html } from '../core/html.js';
import { href } from '../core/router.js';
import { t } from '../../i18n/index.js';
import { EXERCISES, LEVELS } from '../exercises.js';
import { TID } from '../testids.js';
import { options } from './components.js';

export function exercisesView(state) {
  const { level, done } = state.exercises;
  const shown = EXERCISES.filter((exercise) => !level || exercise.level === level);
  return html`<h1>${t('exercises.title')}</h1>
    <p>${t('exercises.intro')}</p>
    <div class="filters">
      <div class="field">
        <label for="exercise-level">${t('exercises.level')}</label
        ><select id="exercise-level" data-level data-testid="${TID.exerciseLevel}">
          ${options([['', t('exercises.all')], ...LEVELS.map((name) => [name, t(`exercises.${name}`)])], level)}
        </select>
      </div>
      <p role="status" data-testid="${TID.exercisesProgress}">
        ${t('exercises.progress', { done: EXERCISES.filter(({ id }) => done.includes(id)).length, total: EXERCISES.length })}
      </p>
    </div>
    <ul class="plain-list">
      ${shown.map(
        ({ id, level: own, account, start }) =>
          html`<li class="card" data-testid="${TID.exerciseItem(id)}">
            <h2 class="card__heading">${id} · ${t(`exercise.${id}.title`)}</h2>
            <p class="muted">
              ${t(`exercises.${own}`)} ·
              ${account ? t('exercises.account', { account }) : t('exercises.noAccount')}
            </p>
            <p>${t(`exercise.${id}.goal`)}</p>
            <p class="actions">
              <a
                class="btn btn--ghost btn--small"
                href="${href(...start)}"
                data-testid="${TID.exerciseStart(id)}"
                aria-label="${t('exercises.startLabel', { id })}"
                >${t('exercises.start')}</a
              >
              <label class="check"
                ><input
                  type="checkbox"
                  data-exercise="${id}"
                  data-testid="${TID.exerciseDone(id)}"
                  ${attr('checked', done.includes(id))}
                />
                ${t('exercises.done', { id })}</label
              >
            </p>
          </li>`,
      )}
    </ul>`;
}
