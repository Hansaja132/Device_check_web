'use strict';
const touchCanvas = $('touchCanvas');
const touchCtx = touchCanvas.getContext('2d');
const touchStatus = $('touchStatus');
const touchReset = $('touchReset');
const activePointers = new Map();
const lastPoint = new Map();
let totalPoints = 0;
let maxTouches = 0;

function canvasPoint(event) {
    const rect = touchCanvas.getBoundingClientRect();
    return {
        x: (event.clientX - rect.left) * (touchCanvas.width / rect.width),
        y: (event.clientY - rect.top) * (touchCanvas.height / rect.height)
    };
}

function strokeColor() {
    return getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#4f9cff';
}

function drawDot(point) {
    touchCtx.beginPath();
    touchCtx.arc(point.x, point.y, 7, 0, Math.PI * 2);
    touchCtx.fillStyle = strokeColor();
    touchCtx.globalAlpha = 0.95;
    touchCtx.fill();
    touchCtx.globalAlpha = 1;
}

function drawSegment(from, to) {
    touchCtx.beginPath();
    touchCtx.moveTo(from.x, from.y);
    touchCtx.lineTo(to.x, to.y);
    touchCtx.strokeStyle = strokeColor();
    touchCtx.lineWidth = 12;
    touchCtx.lineCap = 'round';
    touchCtx.lineJoin = 'round';
    touchCtx.globalAlpha = 0.8;
    touchCtx.stroke();
    touchCtx.globalAlpha = 1;
}

function updateStats() {
    setText('touchActive', activePointers.size);
    setText('touchTotal', totalPoints);
    setText('touchMax', maxTouches);
}

function updateStatus() {
    if (activePointers.size > 0) {
        touchStatus.textContent = `${activePointers.size} active touch${activePointers.size === 1 ? '' : 'es'}`;
    } else {
        touchStatus.textContent = 'Draw inside the box';
    }
}

touchCanvas.addEventListener('pointerdown', event => {
    event.preventDefault();
    touchCanvas.setPointerCapture(event.pointerId);
    const point = canvasPoint(event);
    activePointers.set(event.pointerId, point);
    lastPoint.set(event.pointerId, point);
    totalPoints += 1;
    maxTouches = Math.max(maxTouches, activePointers.size);
    drawDot(point);
    updateStats();
    updateStatus();
});

touchCanvas.addEventListener('pointermove', event => {
    if (!activePointers.has(event.pointerId)) return;
    event.preventDefault();
    const point = canvasPoint(event);
    const previous = lastPoint.get(event.pointerId);
    if (previous) drawSegment(previous, point);
    drawDot(point);
    activePointers.set(event.pointerId, point);
    lastPoint.set(event.pointerId, point);
    totalPoints += 1;
    updateStats();
});

function endPointer(event) {
    if (!activePointers.has(event.pointerId)) return;
    activePointers.delete(event.pointerId);
    lastPoint.delete(event.pointerId);
    updateStats();
    updateStatus();
}

touchCanvas.addEventListener('pointerup', endPointer);
touchCanvas.addEventListener('pointercancel', endPointer);
touchCanvas.addEventListener('contextmenu', event => event.preventDefault());

touchReset.addEventListener('click', () => {
    activePointers.clear();
    lastPoint.clear();
    totalPoints = 0;
    maxTouches = 0;
    touchCtx.clearRect(0, 0, touchCanvas.width, touchCanvas.height);
    updateStats();
    touchStatus.textContent = 'Test area cleared';
});

updateStats();
