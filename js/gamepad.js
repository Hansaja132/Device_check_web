'use strict';
const BUTTON_LABELS = [
    'A / Cross', 'B / Circle', 'X / Square', 'Y / Triangle',
    'LB / L1', 'RB / R1', 'LT / L2', 'RT / R2',
    'Back / Share', 'Start / Options', 'L3 click', 'R3 click',
    'D-pad up', 'D-pad down', 'D-pad left', 'D-pad right', 'Home / PS'
];
const AXIS_LABELS = ['Left stick X', 'Left stick Y', 'Right stick X', 'Right stick Y'];

const gamepadButtons = $('gamepadButtons');
const gamepadAxes = $('gamepadAxes');
const gamepadEmpty = $('gamepadEmpty');
const gamepadStatus = $('gamepadStatus');
const gamepadMapping = $('gamepadMapping');
let lastPadId = null;
let buttonElements = [];
let axisElements = [];

function buttonLabel(index, total) {
    return BUTTON_LABELS[index] || `Button ${index + 1}`;
}

function axisLabel(index) {
    return AXIS_LABELS[index] || `Axis ${index}`;
}

function buildButtons(pad) {
    gamepadButtons.replaceChildren();
    buttonElements = [];
    const total = pad.buttons.length;
    for (let index = 0; index < total; index++) {
        const item = document.createElement('div');
        item.className = 'gamepad-button';
        const label = document.createElement('span');
        label.className = 'gamepad-label';
        label.textContent = buttonLabel(index, total);
        const value = document.createElement('span');
        value.className = 'gamepad-value';
        value.textContent = '—';
        item.append(label, value);
        gamepadButtons.append(item);
        buttonElements.push({ item, value });
    }
}

function buildAxes(pad) {
    gamepadAxes.replaceChildren();
    axisElements = [];
    pad.axes.forEach((_, index) => {
        const row = document.createElement('div');
        row.className = 'axis-row';
        const label = document.createElement('span');
        label.className = 'axis-label';
        label.textContent = axisLabel(index);
        const track = document.createElement('span');
        track.className = 'axis-track';
        const centre = document.createElement('span');
        centre.className = 'axis-centre';
        const fill = document.createElement('span');
        fill.className = 'axis-fill';
        track.append(centre, fill);
        const output = document.createElement('output');
        output.className = 'axis-value';
        output.textContent = '0.00';
        row.append(label, track, output);
        gamepadAxes.append(row);
        axisElements.push({ fill, output });
    });
}

function clearGamepad() {
    gamepadButtons.replaceChildren();
    gamepadAxes.replaceChildren();
    buttonElements = [];
    axisElements = [];
    gamepadMapping.textContent = '';
    gamepadEmpty.hidden = false;
    gamepadStatus.textContent = 'No controller detected';
    lastPadId = null;
}

function updateGamepad(pad) {
    gamepadEmpty.hidden = true;
    if (pad.id !== lastPadId) {
        lastPadId = pad.id;
        buildButtons(pad);
        buildAxes(pad);
    }
    gamepadStatus.textContent = `Connected: ${pad.id}`;
    gamepadMapping.textContent = pad.mapping === 'standard'
        ? 'Standard mapping detected. Button labels are approximate for some controllers.'
        : `Mapping: ${pad.mapping || 'not reported'} — button positions may not match the labels.`;

    pad.buttons.forEach((button, index) => {
        const element = buttonElements[index];
        if (!element) return;
        const pressed = button.pressed || button.value > 0.1;
        element.item.classList.toggle('active', pressed);
        element.value.textContent = button.value > 0 ? button.value.toFixed(2) : (pressed ? 'on' : '—');
    });

    pad.axes.forEach((value, index) => {
        const element = axisElements[index];
        if (!element) return;
        const clamped = Math.max(-1, Math.min(1, value));
        element.fill.style.left = `${clamped < 0 ? 50 + clamped * 50 : 50}%`;
        element.fill.style.width = `${Math.abs(clamped) * 50}%`;
        element.output.textContent = clamped.toFixed(2);
    });
}

function pollGamepads() {
    if (!navigator.getGamepads) {
        gamepadEmpty.hidden = false;
        gamepadEmpty.textContent = 'This browser does not support the Gamepad API. Try a current desktop browser.';
        gamepadStatus.textContent = 'Gamepad API not supported';
        return;
    }

    const pads = Array.from(navigator.getGamepads()).filter(Boolean);
    if (pads.length === 0) {
        if (lastPadId !== null || buttonElements.length === 0) clearGamepad();
    } else {
        updateGamepad(pads[0]);
    }
    requestAnimationFrame(pollGamepads);
}

pollGamepads();
