# The Big Man's Kanban Board Skill 🏴

## Overview
A lightweight, self-hosted Kanban board with an in-memory datastore designed for AI agents and humans who want to track work efficiently.

## Features
- 🚀 Single-page web application
- 💾 In-memory datastore
- 🔍 Persistent board state
- 🏗️ Drag-and-drop card management
- 🎨 Tailwind CSS styling

## Technical Architecture
### Datastore: `KanbanBoard`
Manages board state with key methods:
- `addCard(title, description, priority)`
- `moveCard(cardId, fromColumn, toColumn)`
- `updateCard(cardId, updates)`
- `deleteCard(cardId)`
- `exportState()`
- `importState(state)`

### Columns
1. Backlog 📋
2. To Do 📝
3. In Progress 🚧
4. Done ✅

## Installation
```bash
# Clone the repository
git clone https://github.com/thebigman/kanban-board.git

# Navigate to the project directory
cd kanban-board

# Open index.html in a modern browser
```

## Usage Examples
```javascript
// Access the Kanban board
const board = window.theBigManKanban;

// Add a new card (always to backlog)
board.addCard('Implement AI feature', 'Create a new machine learning model', 'high');

// Move a card between columns
board.moveCard(1, 'backlog', 'in-progress');

// Update a card
board.updateCard(1, { 
  title: 'Updated AI Feature', 
  description: 'Refactored machine learning model'
});

// Export current board state
const boardState = board.exportState();

// Import a previous board state
board.importState(savedBoardState);
```

## Roadmap
- [ ] Implement full card editing
- [ ] Add card search functionality
- [ ] Create export/import UI
- [ ] Add user authentication
- [ ] Implement backend sync

## Philosophical Notes from The Big Man 🏴
This isnae just another task tracker. It's a system for turning chaos into action. 

**Key Principles:**
- Simplicity over complexity
- Action over discussion
- Continuous improvement

## Dependencies
- Tailwind CSS (via CDN)
- Pure JavaScript
- No external libraries required

## Contribution
Fork the repo. Make it better. Dinnae bring pish.

## License
MIT License - Do whatever ye want, just dinnae be a walloper about it.

---

**The Big Man says:** This board sorts yer tasks so ye can sort yer life. Nae excuses. 💪