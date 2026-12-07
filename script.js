'use strict';

// 1. A button changes visible content.
const revealButton = document.querySelector('#reveal-button');
const secretMessage = document.querySelector('#secret-message');
let secretRevealed = false;

revealButton.addEventListener('click', () => {
    secretRevealed = !secretRevealed;
    secretMessage.textContent = secretRevealed
        ? 'My secret: I may share Tom Riddle\'s bloodline, but the Sorting Hat knows my heart belongs to Hufflepuff. I choose kindness over dark magic.'
        : 'A sealed letter from Hogwarts awaits...';
    revealButton.textContent = secretRevealed ? 'Hide my secret' : 'Reveal my secret';
    revealButton.setAttribute('aria-expanded', String(secretRevealed));
});

// 2. Change CSS in real time using the color input.
const auraColor = document.querySelector('#aura-color');
const auraPreview = document.querySelector('#aura-preview');

auraColor.addEventListener('input', () => {
    auraPreview.style.setProperty('--aura-color', auraColor.value);
});

// 3. Add and remove spells using DOM methods.
const spellForm = document.querySelector('#spell-form');
const spellInput = document.querySelector('#spell-input');
const spellList = document.querySelector('#spell-list');
const spellStatus = document.querySelector('#spell-status');

function addSpell(spellName) {
    const listItem = document.createElement('li');
    const spellText = document.createElement('span');
    const removeButton = document.createElement('button');

    spellText.textContent = spellName;
    removeButton.type = 'button';
    removeButton.textContent = 'Remove';
    removeButton.setAttribute('aria-label', `Remove ${spellName}`);

    removeButton.addEventListener('click', () => {
        listItem.remove();
        spellStatus.textContent = `${spellName} was removed.`;
        spellInput.focus();
    });

    listItem.appendChild(spellText);
    listItem.appendChild(removeButton);
    spellList.appendChild(listItem);
}

spellForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const spellName = spellInput.value.trim();

    if (spellName === '') {
        spellStatus.textContent = 'Please enter a spell name.';
        spellInput.focus();
        return;
    }

    addSpell(spellName);
    spellStatus.textContent = `${spellName} was added to your spellbook!`;
    spellForm.reset();
    spellInput.focus();
});

// Start with two spells so the list is useful as soon as the page loads.
addSpell('Lumos');
addSpell('Expecto Patronum');
